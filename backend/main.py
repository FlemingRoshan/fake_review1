"""
The Trust Engine v3.0 — FastAPI Backend
Real-time review analysis with ensemble ML scoring, similarity detection,
burst detection, image hashing, strictness mode, WebSocket broadcast,
and LLM truth summaries.
"""

import json
import asyncio
from contextlib import asynccontextmanager
from typing import Optional, Literal
from datetime import datetime
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

from database import (
    init_db, upsert_product, insert_review, get_reviews_by_product,
    get_all_products, get_product_metrics, update_human_review,
    get_model_metrics, get_reviewer_graph, insert_model_metrics,
)
from ml.hybrid_scorer import score_review
from ml.similarity import compute_similarity_scores, load_model as load_similarity
from ml.burst_detector import detect_burst_for_product
from ml.summarizer import generate_truth_summary
from ml.image_hasher import compute_image_hashes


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
    review_timestamp: Optional[str] = None
    # v3.0: image URLs for duplicate detection
    image_urls: Optional[list[str]] = []

class ScanRequest(BaseModel):
    product_name: str
    platform: str  # amazon | flipkart | myntra | meesho
    product_url: str = ""
    reviews: list[ReviewInput]
    # v3.0: strictness mode
    strictness: Literal["lenient", "normal", "strict"] = "normal"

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
        
        # Try loading similarity model (optional, may not be available)
        try:
            load_similarity()
        except Exception as e:
            print(f"⚠️ Similarity model not loaded (will use fallback): {e}")
        
        app.state.models_loaded = True
        print("✅ All models loaded successfully!")
    except Exception as e:
        print(f"⚠️ Model loading error (will retry on first request): {e}")
        app.state.models_loaded = False
    
    yield


# ─── FastAPI App ───────────────────────────────────────────────────────────────

app = FastAPI(
    title="The Trust Engine",
    description="Real-time hybrid AI fake review detection v3.0",
    version="3.0.0",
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
        "version": "3.0.0",
        "models_loaded": getattr(app.state, "models_loaded", False),
        "websocket_clients": len(manager.active_connections),
    }


@app.post("/api/scan-review")
async def scan_review_endpoint(request: ScanRequest):
    """
    Main endpoint v3.0: accepts a batch of reviews with strictness mode,
    scores each with the ensemble ML pipeline including similarity,
    burst detection, and image hashing. Stores results in DB,
    broadcasts to dashboard via WebSocket.
    """
    if not request.reviews:
        raise HTTPException(status_code=400, detail="No reviews provided")

    strictness = request.strictness
    print(f"🔍 Scan request: {len(request.reviews)} reviews from {request.platform} (strictness: {strictness})")

    # Upsert product
    product_id = await upsert_product(
        name=request.product_name,
        platform=request.platform,
        url=request.product_url,
    )
    
    # ── Step 1: Compute batch-level similarity ──
    review_texts = [r.text for r in request.reviews]
    try:
        similarity_results = compute_similarity_scores(review_texts)
    except Exception as e:
        print(f"⚠️ Similarity computation failed: {e}")
        similarity_results = [
            {"max_similarity": 0.0, "is_template_bot": False, "most_similar_index": -1}
        ] * len(review_texts)
    
    # ── Step 2: Compute batch-level burst detection ──
    timestamps = [
        r.review_timestamp or datetime.now().isoformat()
        for r in request.reviews
    ]
    try:
        burst_info = detect_burst_for_product(timestamps)
        has_burst = burst_info["has_burst"]
        burst_score = min(1.0, burst_info["max_burst_count"] / 50) if has_burst else 0.0
    except Exception as e:
        print(f"⚠️ Burst detection failed: {e}")
        has_burst = False
        burst_score = 0.0
    
    # ── Step 3: v3.0 — Compute image hashing for duplicate detection ──
    image_urls_per_review = [r.image_urls or [] for r in request.reviews]
    has_any_images = any(len(urls) > 0 for urls in image_urls_per_review)
    
    image_hash_results = []
    if has_any_images:
        try:
            image_hash_results = await compute_image_hashes(image_urls_per_review)
        except Exception as e:
            print(f"⚠️ Image hashing failed: {e}")
            image_hash_results = []
    
    # ── Step 4: Score each review with ensemble ──
    results = []
    
    for i, review in enumerate(request.reviews):
        try:
            sim_data = similarity_results[i] if i < len(similarity_results) else \
                {"max_similarity": 0.0, "is_template_bot": False}
            
            # v3.0: get image duplicate flag
            img_dup_flag = False
            if i < len(image_hash_results):
                img_dup_flag = image_hash_results[i].is_duplicate
            
            trust_result = score_review(
                review_text=review.text,
                star_rating=review.star_rating,
                is_verified=review.is_verified,
                account_age_days=review.account_age_days or 365,
                post_velocity=review.post_velocity or 1.0,
                avg_review_length=review.avg_review_length or len(review.text),
                rating_variance=review.rating_variance or 1.0,
                # v2.0 features
                similarity_score=sim_data["max_similarity"],
                is_template_bot=sim_data["is_template_bot"],
                burst_score=burst_score if has_burst else 0.0,
                is_burst_flagged=has_burst,
                # v3.0 features
                strictness=strictness,
                image_duplicate_flag=img_dup_flag,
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
                similarity_score=trust_result.similarity_score,
                cluster_id=trust_result.cluster_id,
                model_confidence=trust_result.model_confidence,
                is_burst_flagged=trust_result.is_burst_flagged,
                is_template_bot=trust_result.is_template_bot,
                detailed_reason=trust_result.detailed_reason,
            )
            
            result = {
                "review_id": review_id,
                "author": review.author,
                "star_rating": review.star_rating,
                "trust_score": trust_result.trust_score,
                "flag_reason": trust_result.flag_reason,
                "detailed_reason": trust_result.detailed_reason,
                "is_suspicious": trust_result.is_suspicious,
                "metadata_score": trust_result.metadata_score,
                "nlp_score": trust_result.nlp_score,
                "similarity_score": trust_result.similarity_score,
                "model_confidence": trust_result.model_confidence,
                "is_burst_flagged": trust_result.is_burst_flagged,
                "is_template_bot": trust_result.is_template_bot,
                "image_duplicate_flag": trust_result.image_duplicate_flag,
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
            results.append({
                "review_id": None,
                "author": review.author,
                "star_rating": review.star_rating,
                "trust_score": 0.5,
                "flag_reason": "Scoring error — manual review recommended",
                "detailed_reason": "This review could not be automatically scored due to a processing error. Manual review is recommended to determine authenticity.",
                "is_suspicious": False,
                "metadata_score": 0.5,
                "nlp_score": 0.5,
                "similarity_score": 0.0,
                "model_confidence": 0.0,
                "is_burst_flagged": False,
                "is_template_bot": False,
                "image_duplicate_flag": False,
                "text_preview": review.text[:100] + "..." if len(review.text) > 100 else review.text,
            })
    
    suspicious_count = sum(1 for r in results if r["is_suspicious"])
    img_dupe_count = sum(1 for r in results if r.get("image_duplicate_flag"))
    
    print(f"✅ Scan complete: {len(results)} reviews, {suspicious_count} suspicious, {img_dupe_count} image dupes")
    
    return {
        "product_id": product_id,
        "product_name": request.product_name,
        "platform": request.platform,
        "reviews_scanned": len(results),
        "suspicious_count": suspicious_count,
        "burst_detected": has_burst,
        "template_bots_found": sum(1 for r in results if r["is_template_bot"]),
        "image_duplicates_found": img_dupe_count,
        "strictness": strictness,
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


# ─── v2.0+ Endpoints ──────────────────────────────────────────────────────────

@app.get("/api/model-metrics")
async def get_model_metrics_endpoint():
    """Get model performance metrics (accuracy, precision, recall, F1, confusion matrix)."""
    try:
        metrics = await get_model_metrics()
        if not metrics:
            # Try loading from file
            import os
            metrics_path = os.path.join(
                os.path.dirname(__file__), "models", "training_metrics.json"
            )
            if os.path.exists(metrics_path):
                with open(metrics_path, "r") as f:
                    file_metrics = json.load(f)
                return {"metrics": [file_metrics]}
            return {"metrics": []}
        return {"metrics": metrics}
    except Exception as e:
        print(f"⚠️ Error fetching model metrics: {e}")
        return {"metrics": []}


@app.get("/api/reviewer-graph/{product_id}")
async def get_reviewer_graph_endpoint(product_id: str):
    """Get reviewer network graph data for network analysis visualization."""
    try:
        graph = await get_reviewer_graph(product_id)
        return graph
    except Exception as e:
        print(f"⚠️ Error fetching reviewer graph: {e}")
        return {"nodes": [], "links": []}


@app.get("/api/truth-summary/{product_id}")
async def get_truth_summary(product_id: str):
    """Generate LLM truth summary of genuine reviews for a product."""
    try:
        reviews = await get_reviews_by_product(product_id)
        
        if not reviews:
            return {"summary": "No reviews available for this product."}
        
        summary = generate_truth_summary(
            reviews=reviews,
            product_name="this product",
            cache_key=product_id,
        )
        
        return {
            "product_id": product_id,
            "summary": summary,
            "total_reviews": len(reviews),
            "genuine_count": sum(1 for r in reviews if r.get("ai_trust_score", 0) >= 0.5),
            "suspicious_count": sum(1 for r in reviews if r.get("ai_trust_score", 0) < 0.5),
        }
    except Exception as e:
        print(f"⚠️ Truth summary error: {e}")
        return {"summary": "Summary generation failed. Please try again."}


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
