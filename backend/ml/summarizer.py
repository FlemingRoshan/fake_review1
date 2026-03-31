"""
LLM Truth Summary Generator — Summarizes genuine reviews using
HuggingFace's BART summarization pipeline.
Filters to trusted reviews (score >= 0.5) and generates a concise
summary for injection into the extension UI.
"""

import os
from typing import Optional

_summarizer = None
_summary_cache: dict[str, str] = {}


def load_summarizer():
    """Load the HuggingFace summarization pipeline."""
    global _summarizer
    if _summarizer is None:
        try:
            from transformers import pipeline
            print("🔄 Loading summarization model (first time may download ~1.6GB)...")
            _summarizer = pipeline(
                "summarization",
                model="facebook/bart-large-cnn",
                truncation=True,
                max_length=150,
                min_length=40,
            )
            print("✅ Summarization model loaded")
        except Exception as e:
            print(f"⚠️ Summarization model failed to load: {e}")
            _summarizer = "fallback"
    return _summarizer


def generate_truth_summary(
    reviews: list[dict],
    product_name: str = "this product",
    cache_key: Optional[str] = None,
) -> str:
    """
    Generate a concise summary of genuine reviews.
    
    Args:
        reviews: List of review dicts with 'text', 'ai_trust_score', 'star_rating'
        product_name: Name of the product for context
        cache_key: Optional key (e.g., product_id) for caching summaries
        
    Returns:
        A 2-3 sentence summary of genuine buyer opinions
    """
    # Check cache
    if cache_key and cache_key in _summary_cache:
        return _summary_cache[cache_key]
    
    # Filter to genuine reviews only
    genuine_reviews = [r for r in reviews if r.get("ai_trust_score", 0) >= 0.5]
    
    if not genuine_reviews:
        return f"No verified genuine reviews available for {product_name}."
    
    total = len(reviews)
    genuine_count = len(genuine_reviews)
    filtered_pct = round((1 - genuine_count / total) * 100) if total > 0 else 0
    
    # Build combined text from genuine reviews (limit to ~2000 chars for model)
    combined_text = " ".join([
        r.get("text", "")[:200] for r in genuine_reviews[:15]
    ])
    combined_text = combined_text[:2000]
    
    if len(combined_text.strip()) < 50:
        return f"The AI filtered {filtered_pct}% of reviews. Insufficient genuine review text for summarization."
    
    # Try LLM summarization
    summarizer = load_summarizer()
    
    if summarizer != "fallback" and summarizer is not None:
        try:
            result = summarizer(combined_text, max_length=120, min_length=30, do_sample=False)
            summary_text = result[0]["summary_text"]
            
            # Prepend filter stats
            full_summary = f"The AI filtered {filtered_pct}% of reviews as suspicious. {summary_text}"
            
            if cache_key:
                _summary_cache[cache_key] = full_summary
            
            return full_summary
        except Exception as e:
            print(f"⚠️ Summarization failed: {e}")
    
    # Fallback: extractive summary (no model needed)
    return _extractive_fallback(genuine_reviews, product_name, filtered_pct)


def _extractive_fallback(
    genuine_reviews: list[dict],
    product_name: str,
    filtered_pct: int,
) -> str:
    """Simple extractive summary when LLM is unavailable."""
    # Collect positive and negative themes
    positives = []
    negatives = []
    
    positive_keywords = {
        "battery": "battery life", "camera": "camera quality", "display": "display",
        "build": "build quality", "sound": "sound quality", "comfort": "comfort",
        "design": "design", "performance": "performance", "fit": "fit",
        "material": "material quality", "fast": "speed", "smooth": "smooth performance",
    }
    negative_keywords = {
        "break": "durability issues", "heavy": "weight", "slow": "speed",
        "heat": "overheating", "battery": "battery drain", "crack": "build quality",
        "poor": "poor quality", "noise": "noise issues", "size": "sizing",
    }
    
    for review in genuine_reviews[:20]:
        text = review.get("text", "").lower()
        star = review.get("star_rating", 3)
        
        for keyword, theme in positive_keywords.items():
            if keyword in text and star >= 4 and theme not in positives:
                positives.append(theme)
        
        for keyword, theme in negative_keywords.items():
            if keyword in text and star <= 3 and theme not in negatives:
                negatives.append(theme)
    
    parts = [f"The AI filtered {filtered_pct}% of reviews as suspicious."]
    
    if positives:
        parts.append(f"Genuine buyers praise the {', '.join(positives[:3])}.")
    else:
        avg_star = sum(r.get("star_rating", 3) for r in genuine_reviews) / len(genuine_reviews)
        parts.append(f"Genuine buyers give an average of {avg_star:.1f} stars.")
    
    if negatives:
        parts.append(f"Common concerns include {', '.join(negatives[:3])}.")
    
    summary = " ".join(parts)
    return summary


def clear_cache():
    """Clear the summary cache."""
    global _summary_cache
    _summary_cache = {}
