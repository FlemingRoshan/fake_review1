"""
NLP Model — HuggingFace DistilBERT sentiment pipeline with anomaly detection.
Detects sentiment-rating mismatches and suspicious text patterns.
"""

import re
from transformers import pipeline

_sentiment_pipeline = None


def load_model():
    """Load the HuggingFace sentiment analysis pipeline."""
    global _sentiment_pipeline
    if _sentiment_pipeline is None:
        print("🔄 Loading DistilBERT sentiment model (first time may download ~260MB)...")
        _sentiment_pipeline = pipeline(
            "sentiment-analysis",
            model="distilbert-base-uncased-finetuned-sst-2-english",
            truncation=True,
            max_length=512,
        )
        print("✅ NLP sentiment model loaded")
    return _sentiment_pipeline


def analyze(text: str, star_rating: float = 3.0) -> tuple[str, float, list[str]]:
    """
    Analyze review text for sentiment and anomalies.
    
    Args:
        text: Review text content
        star_rating: The star rating given (1-5)
        
    Returns:
        (sentiment_label, sentiment_score, list of anomaly flags)
    """
    model = load_model()
    
    # Get sentiment prediction
    if not text or len(text.strip()) < 3:
        return "NEUTRAL", 0.5, ["Empty or near-empty review text"]
    
    result = model(text[:512])[0]
    sentiment_label = result["label"]  # POSITIVE or NEGATIVE
    sentiment_score = result["score"]  # confidence 0-1
    
    # Convert to trust-relevant score (0 = suspicious, 1 = trustworthy)
    # High confidence matching rating = good. Mismatch = bad.
    anomaly_flags = []
    
    # --- Anomaly Detection Rules ---
    
    # 1. Sentiment contradicts star rating
    is_positive_sentiment = sentiment_label == "POSITIVE" and sentiment_score > 0.75
    is_negative_sentiment = sentiment_label == "NEGATIVE" and sentiment_score > 0.75
    
    if is_negative_sentiment and star_rating >= 4:
        anomaly_flags.append("Sentiment contradicts high star rating")
    elif is_positive_sentiment and star_rating <= 2:
        anomaly_flags.append("Sentiment contradicts low star rating")
    
    # 2. Suspiciously short review with extreme rating
    if len(text.strip()) < 20 and star_rating == 5:
        anomaly_flags.append("Suspiciously short 5-star review")
    elif len(text.strip()) < 20 and star_rating == 1:
        anomaly_flags.append("Suspiciously short 1-star review")
    
    # 3. Repetitive patterns (e.g., "good good good")
    words = text.lower().split()
    if len(words) > 3:
        unique_ratio = len(set(words)) / len(words)
        if unique_ratio < 0.3:
            anomaly_flags.append("Repetitive language pattern detected")
    
    # 4. Excessive capitalization (spam indicator)
    if len(text) > 10:
        upper_ratio = sum(1 for c in text if c.isupper()) / len(text)
        if upper_ratio > 0.6:
            anomaly_flags.append("Excessive capitalization (spam-like)")
    
    # 5. Suspicious patterns: URLs, email addresses, phone numbers
    if re.search(r'http[s]?://|www\.', text):
        anomaly_flags.append("Contains external URL")
    if re.search(r'\b[\w.+-]+@[\w-]+\.[\w.-]+\b', text):
        anomaly_flags.append("Contains email address")
    
    # 6. Generic/template review detection
    generic_patterns = [
        r'^(good|nice|bad|worst|best|ok|okay|fine)\s*[.!]*$',
        r'^(highly recommended|must buy|don\'t buy|waste of money)\s*[.!]*$',
    ]
    for pattern in generic_patterns:
        if re.match(pattern, text.strip().lower()):
            anomaly_flags.append("Generic/template review")
            break
    
    return sentiment_label, sentiment_score, anomaly_flags


def get_nlp_trust_score(text: str, star_rating: float = 3.0) -> tuple[float, list[str]]:
    """
    Get a trust score (0-1) based on NLP analysis.
    Higher = more trustworthy.
    """
    sentiment_label, sentiment_score, anomaly_flags = analyze(text, star_rating)
    
    # Start with a base trust score
    trust_score = 0.8  # Default: somewhat trustworthy
    
    # Penalize for each anomaly
    penalty_per_anomaly = 0.2
    trust_score -= len(anomaly_flags) * penalty_per_anomaly
    
    # Bonus for sentiment-rating alignment
    is_positive = sentiment_label == "POSITIVE"
    if (is_positive and star_rating >= 4) or (not is_positive and star_rating <= 2):
        trust_score += 0.1  # Alignment bonus
    
    # Bonus for longer, detailed reviews
    if len(text) > 100:
        trust_score += 0.05
    if len(text) > 300:
        trust_score += 0.05
    
    trust_score = max(0.0, min(1.0, trust_score))
    
    return trust_score, anomaly_flags
