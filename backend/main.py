"""
The Trust Engine — FastAPI Backend
Real-time hybrid AI system for fake review & bot network detection.
"""

import os
import asyncio
import json
from typing import Set, Optional
from contextlib import asynccontextmanager

import numpy as np
import pandas as pd
import joblib
import shap
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import db

# ─── Paths ───────────────────────────────────────────────────────────────────
MODEL_PATH = os.path.join(os.path.dirname(__file__), "models", "xgb_model.pkl")
FEATURES = ["account_age_days", "daily_post_velocity"]

# ─── Global state (loaded at startup) ────────────────────────────────────────
xgb_model = None
shap_explainer = None
nlp_pipeline = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load ML models on startup."""
    global xgb_model, shap_explainer, nlp_pipeline

    print("🔄 Loading XGBoost model...")
    xgb_model = joblib.load(MODEL_PATH)

    print("🔄 Initializing SHAP explainer...")
    shap_explainer = shap.TreeExplainer(xgb_model)

    print("🔄 Loading Hugging Face sentiment pipeline...")
    from transformers import pipeline as hf_pipeline
    nlp_pipeline = hf_pipeline(
        "sentiment-analysis",
        model="distilbert-base-uncased-finetuned-sst-2-english",
    )

    print("✅ All models loaded successfully!")
    yield
    print("🛑 Shutting down...")


# ─── App ─────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="The Trust Engine",
    description="Real-time fake review & bot network detection",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── WebSocket Manager ──────────────────────────────────────────────────────
connected_clients: Set[WebSocket] = set()


async def broadcast(data: dict):
    """Broadcast JSON to all connected WebSocket clients."""
    message = json.dumps(data, default=str)
    disconnected = set()
    for ws in connected_clients:
        try:
            await ws.send_text(message)
        except Exception:
            disconnected.add(ws)
    connected_clients.difference_update(disconnected)


# ─── Pydantic Models ────────────────────────────────────────────────────────
class ScanReviewRequest(BaseModel):
    product_id: str
    review_text: str
    author_id: str
    account_age_days: int = Field(ge=0)
    daily_post_velocity: float = Field(ge=0)


class ScanReviewResponse(BaseModel):
    id: int
    product_id: str
    review_text: str
    author_id: str
    account_age_days: int
    daily_post_velocity: float
    ai_trust_score: float
    flag_reason: Optional[str]
    is_human_reviewed: bool
    timestamp: str
    sentiment: dict


class ReportRequest(BaseModel):
    review_id: int


# ─── Scoring Logic ──────────────────────────────────────────────────────────
def compute_trust_score(request: ScanReviewRequest) -> dict:
    """
    Combine Hugging Face sentiment + XGBoost bot probability into a trust score.
    Returns dict with trust_score, flag_reason, and sentiment details.
    """
    # 1. NLP Sentiment Analysis
    sentiment_result = nlp_pipeline(request.review_text[:512])[0]
    sentiment_label = sentiment_result["label"]       # POSITIVE or NEGATIVE
    sentiment_conf = sentiment_result["score"]        # 0.0 - 1.0

    # 2. XGBoost Bot Probability
    features_df = pd.DataFrame([{
        "account_age_days": request.account_age_days,
        "daily_post_velocity": request.daily_post_velocity,
    }])
    bot_prob = float(xgb_model.predict_proba(features_df)[0][1])  # P(bot)

    # 3. SHAP Explanation
    shap_values = shap_explainer.shap_values(features_df)
    feature_contributions = dict(zip(FEATURES, shap_values[0]))
    top_feature = max(feature_contributions, key=lambda k: abs(feature_contributions[k]))
    top_value = feature_contributions[top_feature]

    flag_reasons = []
    if request.account_age_days < 30:
        flag_reasons.append(f"Very new account ({request.account_age_days} days)")
    if request.daily_post_velocity > 10:
        flag_reasons.append(f"Anomalous post velocity ({request.daily_post_velocity}/day)")
    if bot_prob > 0.7:
        flag_reasons.append(f"High bot probability ({bot_prob:.0%})")
    
    # We no longer flag negative sentiment as a reason to lower trust. 
    # Instead, we might flag suspiciously extreme positive sentiment from risky accounts
    if sentiment_label == "POSITIVE" and sentiment_conf > 0.95 and bot_prob > 0.5:
        flag_reasons.append("Suspiciously extreme positive sentiment")

    if not flag_reasons:
        if top_value > 0 and bot_prob > 0.5:
            flag_reasons.append(f"SHAP: {top_feature} is anomalous")
        else:
            flag_reasons.append("None")

    flag_reason = "; ".join(flag_reasons)

    # 4. Combined Trust Score (0-100, higher = more trustworthy)
    #    Trust score is primarily based on the model's confidence it is NOT a bot.
    #    We do not penalize negative sentiment.
    trust_score = round((1.0 - bot_prob) * 100, 1)
    trust_score = max(0.0, min(100.0, trust_score))

    return {
        "trust_score": trust_score,
        "flag_reason": flag_reason,
        "sentiment": {
            "label": sentiment_label,
            "confidence": round(sentiment_conf, 4),
        },
        "bot_probability": round(bot_prob, 4),
    }


# ─── API Endpoints ──────────────────────────────────────────────────────────
@app.post("/api/scan-review", response_model=ScanReviewResponse)
async def scan_review(request: ScanReviewRequest):
    """Analyze a review using NLP + ML and return trust assessment."""
    # Compute scores
    result = compute_trust_score(request)

    # Save to database
    record = db.insert_review(
        product_id=request.product_id,
        review_text=request.review_text,
        author_id=request.author_id,
        account_age_days=request.account_age_days,
        daily_post_velocity=request.daily_post_velocity,
        ai_trust_score=result["trust_score"],
        flag_reason=result["flag_reason"],
    )

    # Prepare response
    response_data = {**record, "sentiment": result["sentiment"]}

    # Broadcast to WebSocket clients
    await broadcast({"type": "new_scan", "data": response_data})

    return response_data


@app.post("/api/report-inaccuracy")
async def report_inaccuracy(request: ReportRequest):
    """Mark a review as human-reviewed (flagged as inaccurate by user)."""
    success = db.mark_reviewed(request.review_id)
    if not success:
        raise HTTPException(status_code=404, detail="Review not found")
    return {"status": "ok", "review_id": request.review_id, "is_human_reviewed": True}


@app.get("/api/stats")
async def get_stats():
    """Return aggregate KPI stats for the dashboard."""
    return db.get_stats()


@app.get("/api/reviews")
async def get_reviews(limit: int = 50, offset: int = 0):
    """Return recent review scan results."""
    return db.get_all_reviews(limit=limit, offset=offset)


@app.get("/api/scan-velocity")
async def get_scan_velocity(hours: int = 24):
    """Return scan volume bucketed by hour for the velocity chart."""
    return db.get_scan_velocity(hours=hours)


# ─── WebSocket ───────────────────────────────────────────────────────────────
@app.websocket("/ws/dashboard-feed")
async def dashboard_feed(websocket: WebSocket):
    """WebSocket endpoint for real-time dashboard updates."""
    await websocket.accept()
    connected_clients.add(websocket)
    print(f"📡 Dashboard client connected ({len(connected_clients)} total)")
    try:
        while True:
            # Keep connection alive; client can send pings
            await websocket.receive_text()
    except WebSocketDisconnect:
        connected_clients.discard(websocket)
        print(f"📡 Dashboard client disconnected ({len(connected_clients)} total)")


# ─── Health Check ────────────────────────────────────────────────────────────
@app.get("/health")
async def health():
    return {"status": "healthy", "models_loaded": xgb_model is not None}
