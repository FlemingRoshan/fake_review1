"""
Explainer — Combines SHAP metadata reasons + NLP anomaly flags
into a single, prioritized explanation string.
"""


def combine_reasons(
    metadata_reasons: list[str],
    nlp_reasons: list[str],
    metadata_score: float,
    nlp_score: float,
) -> str:
    """
    Combine and prioritize flag reasons from both models.
    
    Returns a human-readable explanation string like:
    "Unverified buyer + anomalous sentiment + account age 2 days"
    """
    all_reasons = []
    
    # Add metadata reasons (tag with source for dedup)
    for reason in metadata_reasons:
        all_reasons.append(("metadata", reason))
    
    # Add NLP reasons
    for reason in nlp_reasons:
        all_reasons.append(("nlp", reason))
    
    if not all_reasons:
        return "No anomalies detected"
    
    # Deduplicate similar reasons
    seen_themes = set()
    unique_reasons = []
    for source, reason in all_reasons:
        # Simple dedup by checking key words
        theme = reason.lower().split()[0] if reason else ""
        if theme not in seen_themes:
            seen_themes.add(theme)
            unique_reasons.append(reason)
    
    # Limit to top 3 reasons
    top_reasons = unique_reasons[:3]
    
    return " + ".join(top_reasons)


def generate_flag_summary(
    is_suspicious: bool,
    trust_score: float,
    reasons: str,
) -> str:
    """Generate a one-line summary for the dashboard."""
    if not is_suspicious:
        return f"Genuine (trust: {trust_score:.0%})"
    return f"Suspicious: {reasons}"
