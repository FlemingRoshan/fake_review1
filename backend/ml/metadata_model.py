"""
Metadata Model v2.0 — XGBoost inference wrapper with SHAP explanations.
Predicts bot probability from user behavioral metadata.
Updated to support both v1 (5 features) and v2 (12 features) models.
"""

import pickle
import os
import numpy as np
import pandas as pd

MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")
MODEL_PATH = os.path.join(MODEL_DIR, "xgboost_metadata.pkl")
SHAP_PATH = os.path.join(MODEL_DIR, "shap_explainer.pkl")

# v1 features (backward compat)
FEATURE_COLS_V1 = [
    "account_age_days",
    "post_velocity",
    "is_verified",
    "avg_review_length",
    "rating_variance",
]

# v2 features (full ensemble)
FEATURE_COLS_V2 = [
    "account_age_days", "post_velocity", "is_verified",
    "avg_review_length", "rating_variance",
    "nlp_sentiment_score", "nlp_sentiment_match", "nlp_anomaly_count",
    "max_similarity", "is_template_flag",
    "burst_score", "is_burst_flag",
]

# Human-readable feature descriptions
FEATURE_DESCRIPTIONS = {
    "account_age_days": "Account age",
    "post_velocity": "Review posting rate",
    "is_verified": "Verification status",
    "avg_review_length": "Average review length",
    "rating_variance": "Rating consistency",
    "nlp_sentiment_score": "Sentiment score",
    "nlp_sentiment_match": "Sentiment-rating alignment",
    "nlp_anomaly_count": "NLP anomaly count",
    "max_similarity": "Text similarity score",
    "is_template_flag": "Template bot flag",
    "burst_score": "Burst score",
    "is_burst_flag": "Burst detection flag",
}

_model = None
_explainer = None
_model_version = "v1"


def load_model():
    """Load the trained XGBoost model and SHAP explainer."""
    global _model, _explainer, _model_version
    if _model is None:
        with open(MODEL_PATH, "rb") as f:
            _model = pickle.load(f)
        with open(SHAP_PATH, "rb") as f:
            _explainer = pickle.load(f)
        
        # Detect model version by number of features
        n_features = _model.n_features_in_ if hasattr(_model, "n_features_in_") else 5
        _model_version = "v2" if n_features > 5 else "v1"
        print(f"✅ XGBoost metadata model loaded ({_model_version}, {n_features} features)")
    return _model, _explainer


def predict(features: dict) -> tuple[float, list[str]]:
    """
    Predict bot probability and generate SHAP-based explanations.
    
    Args:
        features: dict with keys matching FEATURE_COLS (v1 or v2)
        
    Returns:
        (bot_probability, list of human-readable reasons)
    """
    model, explainer = load_model()
    
    # Use the appropriate feature set based on model version
    feature_cols = FEATURE_COLS_V2 if _model_version == "v2" else FEATURE_COLS_V1
    
    # Build feature vector with defaults
    feature_values = {
        "account_age_days": features.get("account_age_days", 365),
        "post_velocity": features.get("post_velocity", 1.0),
        "is_verified": 1 if features.get("is_verified", False) else 0,
        "avg_review_length": features.get("avg_review_length", 100),
        "rating_variance": features.get("rating_variance", 1.0),
    }
    
    if _model_version == "v2":
        feature_values.update({
            "nlp_sentiment_score": features.get("nlp_sentiment_score", 0.5),
            "nlp_sentiment_match": features.get("nlp_sentiment_match", 1),
            "nlp_anomaly_count": features.get("nlp_anomaly_count", 0),
            "max_similarity": features.get("max_similarity", 0.0),
            "is_template_flag": features.get("is_template_flag", 0),
            "burst_score": features.get("burst_score", 0.0),
            "is_burst_flag": features.get("is_burst_flag", 0),
        })
    
    df = pd.DataFrame([feature_values])[feature_cols]
    
    # Get prediction probability
    bot_prob = float(model.predict_proba(df)[0][1])
    
    # Get SHAP values for explanation
    try:
        shap_values = explainer.shap_values(df)
        if isinstance(shap_values, list):
            shap_vals = shap_values[1][0]  # Bot class
        else:
            shap_vals = shap_values[0]
    except Exception:
        # Fallback if SHAP fails
        shap_vals = [0.0] * len(feature_cols)
    
    # Generate human-readable reasons from top SHAP contributors
    reasons = []
    feature_impacts = list(zip(feature_cols, shap_vals, [feature_values[f] for f in feature_cols]))
    feature_impacts.sort(key=lambda x: abs(x[1]), reverse=True)
    
    for feat_name, shap_val, feat_val in feature_impacts[:3]:
        if abs(shap_val) < 0.01:
            continue
            
        if feat_name == "account_age_days" and feat_val < 30:
            reasons.append(f"Account is only {int(feat_val)} days old")
        elif feat_name == "account_age_days" and shap_val > 0:
            reasons.append(f"Young account ({int(feat_val)} days)")
        elif feat_name == "post_velocity" and feat_val > 5:
            reasons.append(f"Posting {feat_val:.1f} reviews/day (abnormally high)")
        elif feat_name == "post_velocity" and shap_val > 0:
            reasons.append(f"High review velocity ({feat_val:.1f}/day)")
        elif feat_name == "is_verified" and feat_val == 0:
            reasons.append("Unverified buyer")
        elif feat_name == "avg_review_length" and feat_val < 50:
            reasons.append(f"Very short reviews (avg {int(feat_val)} chars)")
        elif feat_name == "rating_variance" and feat_val < 0.3:
            reasons.append("Suspiciously consistent ratings")
        elif feat_name == "nlp_anomaly_count" and feat_val >= 2:
            reasons.append(f"Multiple NLP anomalies detected ({int(feat_val)})")
        elif feat_name == "nlp_sentiment_match" and feat_val == 0:
            reasons.append("Sentiment contradicts star rating")
        elif shap_val > 0.05:
            desc = FEATURE_DESCRIPTIONS.get(feat_name, feat_name)
            reasons.append(f"{desc}: suspicious pattern")
    
    return bot_prob, reasons
