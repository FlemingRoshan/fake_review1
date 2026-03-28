"""
Hybrid Scorer — Combines XGBoost metadata model + DistilBERT NLP model
into a unified trust score with explanations.
"""

from dataclasses import dataclass
from .metadata_model import predict as metadata_predict
from .nlp_model import get_nlp_trust_score
from .explainer import combine_reasons


@dataclass
class TrustResult:
    trust_score: float       # 0.0 (fake) to 1.0 (genuine)
    flag_reason: str         # Human-readable explanation
    metadata_score: float    # XGBoost component score
    nlp_score: float         # NLP component score
    is_suspicious: bool      # trust_score < 0.5


# Weights for combining models
METADATA_WEIGHT = 0.4
NLP_WEIGHT = 0.6
SUSPICIOUS_THRESHOLD = 0.5


def score_review(
    review_text: str,
    star_rating: float,
    is_verified: bool,
    account_age_days: int = 365,
    post_velocity: float = 1.0,
    avg_review_length: int = 100,
    rating_variance: float = 1.0,
) -> TrustResult:
    """
    Score a single review using both metadata and NLP models.
    
    The metadata model detects bot-like behavioral patterns.
    The NLP model detects sentiment anomalies and text patterns.
    
    Returns a TrustResult with combined score and explanations.
    """
    # --- Metadata Model (XGBoost + SHAP) ---
    metadata_features = {
        "account_age_days": account_age_days,
        "post_velocity": post_velocity,
        "is_verified": is_verified,
        "avg_review_length": avg_review_length or len(review_text),
        "rating_variance": rating_variance,
    }
    
    bot_probability, metadata_reasons = metadata_predict(metadata_features)
    metadata_trust = 1.0 - bot_probability  # Convert bot prob to trust score
    
    # --- NLP Model (DistilBERT + rules) ---
    nlp_trust, nlp_reasons = get_nlp_trust_score(review_text, star_rating)
    
    # --- Combine Scores ---
    final_score = (METADATA_WEIGHT * metadata_trust) + (NLP_WEIGHT * nlp_trust)
    final_score = round(max(0.0, min(1.0, final_score)), 3)
    
    is_suspicious = final_score < SUSPICIOUS_THRESHOLD
    
    # --- Generate Explanation ---
    flag_reason = combine_reasons(
        metadata_reasons, nlp_reasons, metadata_trust, nlp_trust
    )
    
    if not is_suspicious:
        flag_reason = "No anomalies detected"
    
    return TrustResult(
        trust_score=final_score,
        flag_reason=flag_reason,
        metadata_score=round(metadata_trust, 3),
        nlp_score=round(nlp_trust, 3),
        is_suspicious=is_suspicious,
    )
