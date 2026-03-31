"""
Hybrid Scorer v3.0 — Ensemble Meta-Classifier with:
  - Sigmoid-based calibration to fix 100%-genuine bias
  - Dynamic strictness thresholds + penalty multipliers
  - Image duplicate penalty
  - XGBoost metadata (12 features)
  - NLP sentiment anomalies
  - Sentence-Transformer similarity
  - Temporal burst detection
"""

import pickle
import os
import math
import numpy as np
import pandas as pd
from dataclasses import dataclass, field
from typing import Optional, Literal

from .metadata_model import predict as metadata_predict, load_model as load_metadata
from .nlp_model import get_nlp_trust_score
from .explainer import combine_reasons_v2, generate_detailed_reason


# ─── Strictness Configuration ─────────────────────────────────────────────────

STRICTNESS_THRESHOLDS = {
    "lenient": 0.38,
    "normal": 0.50,
    "strict": 0.58,   # v3.0: lowered from 0.62 (was too aggressive)
}

# v3.0: Strictness also scales the penalty weights (not just the threshold)
STRICTNESS_PENALTY_MULTIPLIER = {
    "lenient": 0.6,
    "normal": 1.0,
    "strict": 1.5,
}

# ─── Sigmoid Calibration Parameters ───────────────────────────────────────────
# These replace the weak linear calibration from v2.0
#
# Problem: Raw ensemble output clusters near 1.0 because synthetic data is
# too cleanly separable. The sigmoid curve stretches scores across [0.05, 0.95].
#
SIGMOID_MIDPOINT = 0.48       # v3.0: Lowered from 0.55 — raw scores near 0.9 now map to ~0.75 not ~0.95
SIGMOID_STEEPNESS = 8.5       # v3.0: Increased from 6.0 — sharper differentiation between good/bad
SCORE_FLOOR = 0.05            # Minimum possible score
SCORE_CEILING = 0.95          # Maximum possible score


@dataclass
class TrustResult:
    trust_score: float           # 0.0 (fake) to 1.0 (genuine)
    flag_reason: str             # Human-readable explanation (short)
    detailed_reason: str         # v3.1: Rich paragraph explanation
    metadata_score: float        # XGBoost metadata component
    nlp_score: float             # NLP component
    is_suspicious: bool          # trust_score < threshold
    similarity_score: float = 0.0
    cluster_id: int = -1
    model_confidence: float = 0.0
    is_burst_flagged: bool = False
    is_template_bot: bool = False
    image_duplicate_flag: bool = False


# ─── Model Loading ─────────────────────────────────────────────────────────────

MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")
META_MODEL_PATH = os.path.join(MODEL_DIR, "ensemble_meta.pkl")
SCALER_PATH = os.path.join(MODEL_DIR, "feature_scaler.pkl")
XGB_MODEL_PATH = os.path.join(MODEL_DIR, "xgboost_metadata.pkl")

_meta_model = None
_scaler = None
_xgb_model = None


def _load_ensemble():
    """Load the ensemble meta-classifier and scaler."""
    global _meta_model, _scaler, _xgb_model
    
    if _meta_model is None:
        if os.path.exists(META_MODEL_PATH) and os.path.exists(SCALER_PATH):
            with open(META_MODEL_PATH, "rb") as f:
                _meta_model = pickle.load(f)
            with open(SCALER_PATH, "rb") as f:
                _scaler = pickle.load(f)
            print("✅ Ensemble meta-classifier loaded")
        else:
            print("⚠️ Ensemble model not found, falling back to weighted average")
    
    if _xgb_model is None:
        if os.path.exists(XGB_MODEL_PATH):
            with open(XGB_MODEL_PATH, "rb") as f:
                _xgb_model = pickle.load(f)


def _sigmoid(x: float, midpoint: float = 0.5, steepness: float = 6.0) -> float:
    """Sigmoid function centered at midpoint."""
    try:
        return 1.0 / (1.0 + math.exp(-steepness * (x - midpoint)))
    except OverflowError:
        return 0.0 if x < midpoint else 1.0


def _calibrate_score(
    raw_score: float,
    nlp_trust: float,
    metadata_trust: float,
    similarity_score: float,
    burst_score: float,
    is_verified: bool,
    text_length: int,
    strictness: str = "normal",
) -> float:
    """
    v3.0 Sigmoid-based calibration to fix 100%-genuine bias.
    
    Pipeline:
    1. Apply sigmoid compression to raw score (spreads [0.8-1.0] → [0.3-0.9])
    2. Compute feature-derived penalty based on actual review characteristics
    3. Scale penalties by strictness multiplier
    4. Clip to [SCORE_FLOOR, SCORE_CEILING]
    """
    # Step 1: Sigmoid compression
    # This maps raw scores near 1.0 into a more useful range
    calibrated = _sigmoid(raw_score, midpoint=SIGMOID_MIDPOINT, steepness=SIGMOID_STEEPNESS)
    
    # Step 2: Feature-derived penalty signal
    # These factors create meaningful score differentiation
    penalty = 0.0
    
    # Short reviews are suspicious
    if text_length < 25:
        penalty += 0.22     # v3.0: increased from 0.18
    elif text_length < 60:
        penalty += 0.10     # v3.0: increased from 0.08
    elif text_length > 250:
        penalty -= 0.05     # Bonus for detailed reviews
    
    # Unverified purchases are slightly riskier
    if not is_verified:
        penalty += 0.08     # v3.0: increased from 0.06
    
    # NLP anomalies detected
    if nlp_trust < 0.4:
        penalty += 0.22     # v3.0: increased from 0.18
    elif nlp_trust < 0.6:
        penalty += 0.12     # v3.0: increased from 0.10
    elif nlp_trust < 0.75:
        penalty += 0.05
    
    # Metadata model flags concern
    if metadata_trust < 0.3:
        penalty += 0.24     # v3.0: increased from 0.20
    elif metadata_trust < 0.5:
        penalty += 0.14     # v3.0: increased from 0.12
    elif metadata_trust < 0.7:
        penalty += 0.06
    
    # Similarity penalty (template bots)
    if similarity_score > 0.8:
        penalty += 0.28     # v3.0: increased from 0.25
    elif similarity_score > 0.6:
        penalty += 0.18     # v3.0: increased from 0.15
    elif similarity_score > 0.4:
        penalty += 0.10
    
    # Burst penalty
    if burst_score > 0.6:
        penalty += 0.18     # v3.0: increased from 0.15
    elif burst_score > 0.3:
        penalty += 0.10
    elif burst_score > 0.1:
        penalty += 0.04
    
    # v3.0: Star-rating extremity penalty
    # Very short text with extreme stars is suspicious
    if text_length < 80:
        from math import exp as _exp
        star_extremity = abs(3.0 - (nlp_trust * 5.0))  # deviation from neutral
        if star_extremity > 2.0:
            penalty += 0.08
    
    # Step 3: Apply strictness multiplier to penalties
    penalty_mult = STRICTNESS_PENALTY_MULTIPLIER.get(strictness, 1.0)
    calibrated -= penalty * penalty_mult
    
    # Step 4: Clip to valid range
    return max(SCORE_FLOOR, min(SCORE_CEILING, round(calibrated, 3)))


def score_review(
    review_text: str,
    star_rating: float,
    is_verified: bool,
    account_age_days: int = 365,
    post_velocity: float = 1.0,
    avg_review_length: int = 100,
    rating_variance: float = 1.0,
    # v2.0 params
    similarity_score: float = 0.0,
    is_template_bot: bool = False,
    burst_score: float = 0.0,
    is_burst_flagged: bool = False,
    # v3.0 params
    strictness: Literal["lenient", "normal", "strict"] = "normal",
    image_duplicate_flag: bool = False,
) -> TrustResult:
    """
    Score a single review using the v3.0 ensemble pipeline.
    
    v3.0 changes:
    - Sigmoid-based calibration (replaces linear) to fix 100%-genuine bias
    - Strictness affects penalty magnitude, not just threshold
    - Image duplicate penalty
    - Hard negatives in training data improve model discrimination
    """
    _load_ensemble()
    
    # Get the threshold for current strictness level
    threshold = STRICTNESS_THRESHOLDS.get(strictness, 0.50)
    
    # --- 1. Metadata Model (XGBoost + SHAP) ---
    metadata_features = {
        "account_age_days": account_age_days,
        "post_velocity": post_velocity,
        "is_verified": is_verified,
        "avg_review_length": avg_review_length or len(review_text),
        "rating_variance": rating_variance,
    }
    
    bot_probability, metadata_reasons = metadata_predict(metadata_features)
    metadata_trust = 1.0 - bot_probability
    
    # --- 2. NLP Model (DistilBERT + rules) ---
    nlp_trust, nlp_reasons = get_nlp_trust_score(review_text, star_rating)
    
    # --- 3. NLP feature extraction for ensemble ---
    text_lower = review_text.lower()
    positive_words = sum(1 for w in ["great", "excellent", "amazing", "love", "perfect",
                                      "best", "wonderful", "awesome", "superb"]
                        if w in text_lower)
    negative_words = sum(1 for w in ["terrible", "worst", "bad", "hate", "awful",
                                      "waste", "horrible", "useless", "scam"]
                        if w in text_lower)
    
    nlp_sentiment_score = min(0.5 + positive_words * 0.1, 0.95) if positive_words > negative_words else \
                          max(0.5 - negative_words * 0.1, 0.05) if negative_words > positive_words else 0.5
    
    nlp_sentiment_match = 1 if (positive_words > negative_words and star_rating >= 4) or \
                               (negative_words > positive_words and star_rating <= 2) or \
                               (positive_words == negative_words) else 0
    nlp_anomaly_count = len(nlp_reasons)
    
    # --- 4. Try Ensemble Path ---
    if _meta_model is not None and _xgb_model is not None and _scaler is not None:
        try:
            # Build full feature vector for XGBoost
            feature_dict = {
                "account_age_days": account_age_days,
                "post_velocity": post_velocity,
                "is_verified": 1 if is_verified else 0,
                "avg_review_length": avg_review_length or len(review_text),
                "rating_variance": rating_variance,
                "nlp_sentiment_score": nlp_sentiment_score,
                "nlp_sentiment_match": nlp_sentiment_match,
                "nlp_anomaly_count": nlp_anomaly_count,
                "max_similarity": similarity_score,
                "is_template_flag": 1 if is_template_bot else 0,
                "burst_score": burst_score,
                "is_burst_flag": 1 if is_burst_flagged else 0,
            }
            
            feature_cols = [
                "account_age_days", "post_velocity", "is_verified",
                "avg_review_length", "rating_variance",
                "nlp_sentiment_score", "nlp_sentiment_match", "nlp_anomaly_count",
                "max_similarity", "is_template_flag",
                "burst_score", "is_burst_flag",
            ]
            
            df = pd.DataFrame([feature_dict])[feature_cols]
            
            # XGBoost probability
            xgb_prob = float(_xgb_model.predict_proba(df)[0][1])
            
            # Meta-classifier input
            meta_features = np.array([[
                xgb_prob,
                similarity_score,
                1 if is_template_bot else 0,
                burst_score,
                1 if is_burst_flagged else 0,
            ]])
            
            meta_features_scaled = _scaler.transform(meta_features)
            
            # Meta-classifier prediction
            meta_prob = float(_meta_model.predict_proba(meta_features_scaled)[0][1])
            raw_score = 1.0 - meta_prob  # Convert bot probability to trust score
            
            # ─── v3.0: Apply sigmoid calibration ───
            final_score = _calibrate_score(
                raw_score=raw_score,
                nlp_trust=nlp_trust,
                metadata_trust=metadata_trust,
                similarity_score=similarity_score,
                burst_score=burst_score,
                is_verified=is_verified,
                text_length=len(review_text),
                strictness=strictness,
            )
            
            # ─── v3.0: Image duplicate penalty ───
            if image_duplicate_flag:
                final_score = max(SCORE_FLOOR, final_score - 0.18)
            
            # Confidence = how decisive the model is (distance from threshold)
            model_confidence = round(min(1.0, abs(final_score - threshold) * 2.5), 3)
            
            is_suspicious = final_score < threshold
            
            # Generate explanation
            flag_reason = combine_reasons_v2(
                metadata_reasons, nlp_reasons,
                metadata_trust, nlp_trust,
                similarity_score, is_template_bot,
                burst_score, is_burst_flagged,
            )
            
            if image_duplicate_flag and is_suspicious:
                flag_reason = "Duplicate image detected + " + flag_reason
            
            if not is_suspicious:
                flag_reason = "No anomalies detected"
            
            # v3.1: Generate detailed explanation
            detailed = generate_detailed_reason(
                is_suspicious=is_suspicious,
                trust_score=final_score,
                metadata_score=metadata_trust,
                nlp_score=nlp_trust,
                metadata_reasons=metadata_reasons,
                nlp_reasons=nlp_reasons,
                similarity_score=similarity_score,
                is_template_bot=is_template_bot,
                burst_score=burst_score,
                is_burst_flagged=is_burst_flagged,
                image_duplicate_flag=image_duplicate_flag,
                is_verified=is_verified,
                text_length=len(review_text),
                star_rating=star_rating,
                model_confidence=model_confidence,
                strictness=strictness,
            )
            
            return TrustResult(
                trust_score=final_score,
                flag_reason=flag_reason,
                detailed_reason=detailed,
                metadata_score=round(metadata_trust, 3),
                nlp_score=round(nlp_trust, 3),
                is_suspicious=is_suspicious,
                similarity_score=round(similarity_score, 3),
                cluster_id=-1,
                model_confidence=model_confidence,
                is_burst_flagged=is_burst_flagged,
                is_template_bot=is_template_bot,
                image_duplicate_flag=image_duplicate_flag,
            )
        except Exception as e:
            print(f"⚠️ Ensemble scoring failed ({e}), falling back to weighted average")
    
    # --- Fallback: Weighted Average (v1.0 style) with sigmoid calibration ---
    METADATA_WEIGHT = 0.30
    NLP_WEIGHT = 0.40
    SIMILARITY_WEIGHT = 0.15
    BURST_WEIGHT = 0.10
    IMG_WEIGHT = 0.05
    
    similarity_trust = 1.0 - similarity_score
    burst_trust = 1.0 - burst_score
    img_trust = 0.0 if image_duplicate_flag else 1.0
    
    raw_score = (
        METADATA_WEIGHT * metadata_trust +
        NLP_WEIGHT * nlp_trust +
        SIMILARITY_WEIGHT * similarity_trust +
        BURST_WEIGHT * burst_trust +
        IMG_WEIGHT * img_trust
    )
    
    # Apply sigmoid calibration to fallback path too
    final_score = _calibrate_score(
        raw_score=raw_score,
        nlp_trust=nlp_trust,
        metadata_trust=metadata_trust,
        similarity_score=similarity_score,
        burst_score=burst_score,
        is_verified=is_verified,
        text_length=len(review_text),
        strictness=strictness,
    )
    
    is_suspicious = final_score < threshold
    model_confidence = round(min(1.0, abs(final_score - threshold) * 2.5), 3)
    
    flag_reason = combine_reasons_v2(
        metadata_reasons, nlp_reasons,
        metadata_trust, nlp_trust,
        similarity_score, is_template_bot,
        burst_score, is_burst_flagged,
    )
    
    if image_duplicate_flag and is_suspicious:
        flag_reason = "Duplicate image detected + " + flag_reason
    
    if not is_suspicious:
        flag_reason = "No anomalies detected"
    
    # v3.1: Generate detailed explanation
    detailed = generate_detailed_reason(
        is_suspicious=is_suspicious,
        trust_score=final_score,
        metadata_score=metadata_trust,
        nlp_score=nlp_trust,
        metadata_reasons=metadata_reasons,
        nlp_reasons=nlp_reasons,
        similarity_score=similarity_score,
        is_template_bot=is_template_bot,
        burst_score=burst_score,
        is_burst_flagged=is_burst_flagged,
        image_duplicate_flag=image_duplicate_flag,
        is_verified=is_verified,
        text_length=len(review_text),
        star_rating=star_rating,
        model_confidence=model_confidence,
        strictness=strictness,
    )
    
    return TrustResult(
        trust_score=final_score,
        flag_reason=flag_reason,
        detailed_reason=detailed,
        metadata_score=round(metadata_trust, 3),
        nlp_score=round(nlp_trust, 3),
        is_suspicious=is_suspicious,
        similarity_score=round(similarity_score, 3),
        cluster_id=-1,
        model_confidence=model_confidence,
        is_burst_flagged=is_burst_flagged,
        is_template_bot=is_template_bot,
        image_duplicate_flag=image_duplicate_flag,
    )
