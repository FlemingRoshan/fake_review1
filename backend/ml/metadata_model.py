"""
Metadata Model — XGBoost inference wrapper with SHAP explanations.
Predicts bot probability from user behavioral metadata.
"""

import pickle
import os
import numpy as np
import pandas as pd

MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")
MODEL_PATH = os.path.join(MODEL_DIR, "xgboost_metadata.pkl")
SHAP_PATH = os.path.join(MODEL_DIR, "shap_explainer.pkl")

FEATURE_COLS = [
    "account_age_days",
    "post_velocity",
    "is_verified",
    "avg_review_length",
    "rating_variance",
]

# Human-readable feature descriptions
FEATURE_DESCRIPTIONS = {
    "account_age_days": "Account age",
    "post_velocity": "Review posting rate",
    "is_verified": "Verification status",
    "avg_review_length": "Average review length",
    "rating_variance": "Rating consistency",
}

_model = None
_explainer = None


def load_model():
    """Load the trained XGBoost model and SHAP explainer."""
    global _model, _explainer
    if _model is None:
        with open(MODEL_PATH, "rb") as f:
            _model = pickle.load(f)
        with open(SHAP_PATH, "rb") as f:
            _explainer = pickle.load(f)
        print("✅ XGBoost metadata model loaded")
    return _model, _explainer


def predict(features: dict) -> tuple[float, list[str]]:
    """
    Predict bot probability and generate SHAP-based explanations.
    
    Args:
        features: dict with keys matching FEATURE_COLS
        
    Returns:
        (bot_probability, list of human-readable reasons)
    """
    model, explainer = load_model()
    
    # Build feature vector with defaults for missing values
    feature_values = {
        "account_age_days": features.get("account_age_days", 365),
        "post_velocity": features.get("post_velocity", 1.0),
        "is_verified": 1 if features.get("is_verified", False) else 0,
        "avg_review_length": features.get("avg_review_length", 100),
        "rating_variance": features.get("rating_variance", 1.0),
    }
    
    df = pd.DataFrame([feature_values])[FEATURE_COLS]
    
    # Get prediction probability
    bot_prob = float(model.predict_proba(df)[0][1])
    
    # Get SHAP values for explanation
    shap_values = explainer.shap_values(df)
    if isinstance(shap_values, list):
        shap_vals = shap_values[1][0]  # Bot class
    else:
        shap_vals = shap_values[0]
    
    # Generate human-readable reasons from top SHAP contributors
    reasons = []
    feature_impacts = list(zip(FEATURE_COLS, shap_vals, [feature_values[f] for f in FEATURE_COLS]))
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
        elif shap_val > 0.05:
            reasons.append(f"{FEATURE_DESCRIPTIONS[feat_name]}: suspicious pattern")
    
    return bot_prob, reasons
