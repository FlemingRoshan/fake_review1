"""
The Trust Engine — FastAPI Backend
Real-time review analysis with hybrid ML scoring and WebSocket broadcast.
"""

import json
import asyncio
from contextlib import asynccontextmanager
from typing import Optional
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

from database import init_db, upsert_product, insert_review, get_reviews_by_product
from database import get_all_products, get_product_metrics, update_human_review
from ml.hybrid_scorer import score_review


# ─── WebSocket Connection Manager ──────────────────────────────────────────────

class ConnectionManager:
    """Manages WebSocket connections for real-time dashboard updates."""
    
    def __init__(self):
        self.active_connections: list[WebSocket] = []
    
    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        print(f"📡 Dashboard connected ({len(self.active_connections)} active)")
    
    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)
        print(f"📡 Dashboard disconnected ({len(self.active_connections)} active)")
    
    async def broadcast(self, data: dict):
        """Fan-out broadcast to all connected dashboards."""
        disconnected = []
        for connection in self.active_connections:
            try:
                await connection.send_json(data)
            except Exception:
                disconnected.append(connection)
        for conn in disconnected:
            self.active_connections.remove(conn)


manager = ConnectionManager()


# ─── Pydantic Models ───────────────────────────────────────────────────────────

class ReviewInput(BaseModel):
    text: str
    author: str = "Anonymous"
    star_rating: float = 3.0
    is_verified: bool = False
    # Optional metadata (extension may not always have these)
    account_age_days: Optional[int] = 365
    post_velocity: Optional[float] = 1.0
    avg_review_length: Optional[int] = None
    rating_variance: Optional[float] = 1.0

class ScanRequest(BaseModel):
    product_name: str
    platform: str  # amazon | flipkart | myntra
    product_url: str = ""
    reviews: list[ReviewInput]

class ReportRequest(BaseModel):
    reason: str = "User reported inaccuracy"


# ─── App Lifecycle ─────────────────────────────────────────────────────────────

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize DB and load ML models on startup."""
    await init_db()
    
    # Pre-load ML models
    print("🔄 Loading ML models...")
    try:
        from ml.metadata_model import load_model as load_metadata
        from ml.nlp_model import load_model as load_nlp
        load_metadata()
        load_nlp()
        app.state.models_loaded = True
        print("✅ All models loaded successfully!")
    except Exception as e:
        print(f"⚠️ Model loading error (will retry on first request): {e}")
        app.state.models_loaded = False
    
    yield


# ─── FastAPI App ───────────────────────────────────────────────────────────────

app = FastAPI(
    title="The Trust Engine",
    description="Real-time hybrid AI fake review detection",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Routes ────────────────────────────────────────────────────────────────────

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "models_loaded": getattr(app.state, "models_loaded", False),
        "websocket_clients": len(manager.active_connections),
    }


@app.post("/api/scan-review")
async def scan_review(request: ScanRequest):
    """
    Main endpoint: accepts a batch of reviews, scores each with the hybrid ML
    pipeline, stores results in DB, broadcasts to dashboard via WebSocket.
    """
    if not request.reviews:
        raise HTTPException(status_code=400, detail="No reviews provided")

    # Upsert product
    product_id = await upsert_product(
        name=request.product_name,
        platform=request.platform,
        url=request.product_url,
    )
    
    results = []
    
    for review in request.reviews:
        try:
            # Score with hybrid model
            trust_result = score_review(
                review_text=review.text,
                star_rating=review.star_rating,
                is_verified=review.is_verified,
                account_age_days=review.account_age_days or 365,
                post_velocity=review.post_velocity or 1.0,
                avg_review_length=review.avg_review_length or len(review.text),
                rating_variance=review.rating_variance or 1.0,
            )
            
            # Store in database
            review_id = await insert_review(
                product_id=product_id,
                text=review.text,
                author=review.author,
                star_rating=review.star_rating,
                is_verified=review.is_verified,
                ai_trust_score=trust_result.trust_score,
                flag_reason=trust_result.flag_reason,
                metadata_score=trust_result.metadata_score,
                nlp_score=trust_result.nlp_score,
            )
            
            result = {
                "review_id": review_id,
                "author": review.author,
                "star_rating": review.star_rating,
                "trust_score": trust_result.trust_score,
                "flag_reason": trust_result.flag_reason,
                "is_suspicious": trust_result.is_suspicious,
                "metadata_score": trust_result.metadata_score,
                "nlp_score": trust_result.nlp_score,
                "text_preview": review.text[:100] + "..." if len(review.text) > 100 else review.text,
            }
            results.append(result)
            
            # Broadcast to dashboard in real-time
            await manager.broadcast({
                "type": "new_review",
                "product_id": product_id,
                "product_name": request.product_name,
                "platform": request.platform,
                **result,
            })
        except Exception as e:
            print(f"⚠️ Error scoring review by {review.author}: {e}")
            # Return a fallback result so the batch doesn't fail
            results.append({
                "review_id": None,
                "author": review.author,
                "star_rating": review.star_rating,
                "trust_score": 0.5,
                "flag_reason": "Scoring error — manual review recommended",
                "is_suspicious": False,
                "metadata_score": 0.5,
                "nlp_score": 0.5,
                "text_preview": review.text[:100] + "..." if len(review.text) > 100 else review.text,
            })
    
    return {
        "product_id": product_id,
        "product_name": request.product_name,
        "platform": request.platform,
        "reviews_scanned": len(results),
        "suspicious_count": sum(1 for r in results if r["is_suspicious"]),
        "results": results,
    }


@app.get("/api/products")
async def list_products():
    """Get all scanned products with summary metrics."""
    products = await get_all_products()
    return {"products": products}


@app.get("/api/products/{product_id}/reviews")
async def get_product_reviews(product_id: str):
    """Get all reviews and metrics for a specific product."""
    reviews = await get_reviews_by_product(product_id)
    metrics = await get_product_metrics(product_id)
    return {
        "product_id": product_id,
        "metrics": metrics,
        "reviews": reviews,
    }


@app.patch("/api/reviews/{review_id}/report")
async def report_review(review_id: str, request: ReportRequest = None):
    """Mark a review as human-reviewed (report inaccuracy)."""
    success = await update_human_review(review_id)
    if not success:
        raise HTTPException(status_code=404, detail="Review not found")
    
    # Broadcast the update
    await manager.broadcast({
        "type": "human_review",
        "review_id": review_id,
    })
    
    return {"status": "updated", "review_id": review_id}


# ─── WebSocket Endpoint ───────────────────────────────────────────────────────

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket for real-time dashboard updates."""
    await manager.connect(websocket)
    try:
        while True:
            # Keep connection alive, listen for pings
            data = await websocket.receive_text()
            if data == "ping":
                await websocket.send_text("pong")
    except WebSocketDisconnect:
        manager.disconnect(websocket)


# ─── Entry Point ───────────────────────────────────────────────────────────────

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
