"""
Explainer v3.1 — Combines SHAP metadata reasons + NLP anomaly flags
+ similarity/burst explanations into a single, prioritized explanation string.

v3.1: Added generate_detailed_reason() for rich, human-readable paragraph
explanations injected directly into e-commerce pages and the B2B dashboard.
"""


def combine_reasons(
    metadata_reasons: list[str],
    nlp_reasons: list[str],
    metadata_score: float,
    nlp_score: float,
) -> str:
    """
    v1.0 backward-compatible: Combine and prioritize flag reasons from both models.
    """
    return combine_reasons_v2(
        metadata_reasons, nlp_reasons,
        metadata_score, nlp_score,
        0.0, False, 0.0, False,
    )


def combine_reasons_v2(
    metadata_reasons: list[str],
    nlp_reasons: list[str],
    metadata_score: float,
    nlp_score: float,
    similarity_score: float = 0.0,
    is_template_bot: bool = False,
    burst_score: float = 0.0,
    is_burst_flagged: bool = False,
) -> str:
    """
    v2.0: Combine and prioritize flag reasons from all model components.
    
    Returns a human-readable explanation string like:
    "88% Bot Similarity + Burst: 24 reviews in 48h + Unverified buyer"
    """
    all_reasons = []
    
    # Priority 1: Template bot (most severe)
    if is_template_bot and similarity_score > 0:
        sim_pct = int(similarity_score * 100)
        all_reasons.append(f"{sim_pct}% Bot Similarity (Template detected)")
    elif similarity_score > 0.7:
        sim_pct = int(similarity_score * 100)
        all_reasons.append(f"{sim_pct}% structural similarity")
    
    # Priority 2: Burst detection
    if is_burst_flagged:
        all_reasons.append("Review burst detected (suspicious volume)")
    elif burst_score > 0.3:
        all_reasons.append(f"Elevated review velocity (burst score: {burst_score:.0%})")
    
    # Priority 3: Metadata reasons
    for reason in metadata_reasons:
        all_reasons.append(reason)
    
    # Priority 4: NLP reasons
    for reason in nlp_reasons:
        all_reasons.append(reason)
    
    if not all_reasons:
        return "No anomalies detected"
    
    # Deduplicate similar reasons
    seen_themes = set()
    unique_reasons = []
    for reason in all_reasons:
        theme = reason.lower().split()[0] if reason else ""
        if theme not in seen_themes:
            seen_themes.add(theme)
            unique_reasons.append(reason)
    
    # Limit to top 3 reasons
    top_reasons = unique_reasons[:3]
    
    return " + ".join(top_reasons)


def generate_detailed_reason(
    is_suspicious: bool,
    trust_score: float,
    metadata_score: float,
    nlp_score: float,
    metadata_reasons: list[str],
    nlp_reasons: list[str],
    similarity_score: float = 0.0,
    is_template_bot: bool = False,
    burst_score: float = 0.0,
    is_burst_flagged: bool = False,
    image_duplicate_flag: bool = False,
    is_verified: bool = False,
    text_length: int = 0,
    star_rating: float = 3.0,
    model_confidence: float = 0.0,
    strictness: str = "normal",
) -> str:
    """
    v3.1: Generate a rich, human-readable paragraph explaining the AI's verdict.
    
    For genuine reviews, returns a brief positive confirmation.
    For suspicious reviews, constructs a detailed multi-sentence explanation
    covering every signal that contributed to the flag.
    
    Example output:
    "This review was flagged as suspicious (Trust Score: 23%, Confidence: 87%).
     The reviewer's account shows abnormally high posting velocity, and the
     purchase is unverified. Additionally, the text structure matches known
     bot templates with 88% similarity. The NLP model detected a sentiment
     contradiction — the review text is negative but paired with a 5-star rating.
     A review burst was also detected, suggesting coordinated activity."
    """
    score_pct = round(trust_score * 100)
    confidence_pct = round(model_confidence * 100)
    
    # ── Genuine reviews: brief positive explanation ──
    if not is_suspicious:
        parts = [f"This review appears genuine (Trust Score: {score_pct}%)."]
        positives = []
        if is_verified:
            positives.append("the purchase is verified")
        if text_length > 100:
            positives.append("the review is detailed and substantive")
        if nlp_score > 0.7:
            positives.append("the sentiment aligns naturally with the rating")
        if metadata_score > 0.7:
            positives.append("the reviewer's account profile is consistent with organic behavior")
        if similarity_score < 0.3:
            positives.append("the text shows original language patterns")
        
        if positives:
            parts.append("Our AI models found that " + ", ".join(positives) + ".")
        else:
            parts.append("No anomalies were detected across metadata, NLP, or similarity checks.")
        
        return " ".join(parts)
    
    # ── Suspicious reviews: rich multi-signal explanation ──
    sentences = [
        f"This review was flagged as suspicious (Trust Score: {score_pct}%, "
        f"Confidence: {confidence_pct}%)."
    ]
    
    # 1. Metadata signals
    meta_signals = []
    if metadata_score < 0.5:
        meta_pct = round((1.0 - metadata_score) * 100)
        meta_signals.append(
            f"the metadata model flagged a {meta_pct}% anomaly probability"
        )
    if not is_verified:
        meta_signals.append("the purchase is unverified")
    for reason in metadata_reasons:
        r_lower = reason.lower()
        if "velocity" in r_lower or "post_velocity" in r_lower:
            meta_signals.append("the account shows abnormally high posting velocity")
        elif "age" in r_lower or "account_age" in r_lower:
            meta_signals.append("the reviewer's account age is unusually low")
        elif "variance" in r_lower or "rating_variance" in r_lower:
            meta_signals.append("the reviewer's rating pattern shows very low variance (single-score behavior)")
        elif "length" in r_lower or "review_length" in r_lower:
            meta_signals.append("the average review length is atypical")
        else:
            meta_signals.append(reason.lower())
    
    # Deduplicate
    seen = set()
    unique_meta = []
    for s in meta_signals:
        key = s.split()[0]
        if key not in seen:
            seen.add(key)
            unique_meta.append(s)
    
    if unique_meta:
        sentences.append(
            "The reviewer's account profile raises concerns: "
            + ", ".join(unique_meta[:3]) + "."
        )
    
    # 2. NLP signals
    nlp_signals = []
    if nlp_score < 0.5:
        nlp_signals.append(
            f"the NLP model detected significant anomalies (NLP trust: {round(nlp_score * 100)}%)"
        )
    for reason in nlp_reasons:
        r_lower = reason.lower()
        if "sentiment" in r_lower and "contradict" in r_lower:
            if star_rating >= 4:
                nlp_signals.append(
                    f"the review text has negative sentiment but is paired with a {star_rating:.0f}-star rating"
                )
            elif star_rating <= 2:
                nlp_signals.append(
                    f"the review text has positive sentiment but is paired with a {star_rating:.0f}-star rating"
                )
            else:
                nlp_signals.append("the sentiment contradicts the star rating")
        elif "short" in r_lower:
            nlp_signals.append(
                f"the review is suspiciously short ({text_length} characters) for a {star_rating:.0f}-star rating"
            )
        elif "repetitive" in r_lower:
            nlp_signals.append("the text contains repetitive language patterns")
        elif "capitalization" in r_lower or "spam" in r_lower:
            nlp_signals.append("excessive capitalization was detected (spam-like pattern)")
        elif "generic" in r_lower or "template" in r_lower:
            nlp_signals.append("the text matches a generic/template review pattern")
        elif "url" in r_lower or "email" in r_lower:
            nlp_signals.append("the review contains external links or contact information")
        else:
            nlp_signals.append(reason.lower())
    
    if nlp_signals:
        sentences.append(
            "The NLP analysis found that "
            + ", and ".join(nlp_signals[:3]) + "."
        )
    
    # 3. Text length signal (if not already covered by NLP)
    if text_length < 25 and not any("short" in s for s in nlp_signals):
        sentences.append(
            f"The review is extremely brief ({text_length} characters), "
            f"which is a common characteristic of bot-generated or incentivized reviews."
        )
    
    # 4. Similarity signals
    if is_template_bot and similarity_score > 0:
        sim_pct = round(similarity_score * 100)
        sentences.append(
            f"The text structure strongly matches known bot templates "
            f"({sim_pct}% similarity). This indicates coordinated or automated posting."
        )
    elif similarity_score > 0.6:
        sim_pct = round(similarity_score * 100)
        sentences.append(
            f"The review text shows {sim_pct}% structural similarity to other reviews "
            f"in this batch, suggesting possible copy-paste or templated content."
        )
    elif similarity_score > 0.4:
        sim_pct = round(similarity_score * 100)
        sentences.append(
            f"Moderate text similarity ({sim_pct}%) was detected with other reviews."
        )
    
    # 5. Burst detection
    if is_burst_flagged:
        sentences.append(
            "A review burst was detected — an unusually high volume of reviews "
            "appeared in a short time window, suggesting coordinated activity."
        )
    elif burst_score > 0.3:
        sentences.append(
            f"Elevated review velocity was detected (burst score: {round(burst_score * 100)}%), "
            f"indicating a potential coordinated campaign."
        )
    
    # 6. Image duplicates
    if image_duplicate_flag:
        sentences.append(
            "Duplicate images were detected — the same product photos appear across "
            "multiple reviews from different users, a strong indicator of fake reviewing."
        )
    
    # 7. Strictness context
    if strictness == "strict":
        sentences.append(
            "Note: This analysis was performed in Strict mode, which applies "
            "heightened scrutiny to all signals."
        )
    
    return " ".join(sentences)


def generate_flag_summary(
    is_suspicious: bool,
    trust_score: float,
    reasons: str,
) -> str:
    """Generate a one-line summary for the dashboard."""
    if not is_suspicious:
        return f"Genuine (trust: {trust_score:.0%})"
    return f"Suspicious: {reasons}"
