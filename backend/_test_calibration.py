"""Quick test to verify the hybrid scorer produces varied scores after calibration."""
import os, sys
os.environ["PYTHONIOENCODING"] = "utf-8"

from ml.hybrid_scorer import score_review

test_cases = [
    # (text, stars, verified, desc)
    ("This product is amazing and I love it!", 5.0, True, "Genuine 5-star verified"),
    ("Great product, highly recommended, must buy, best ever", 5.0, False, "Generic 5-star unverified"),
    ("ok", 5.0, False, "Super short 5-star"),
    ("I bought this product and it works well. The quality is decent for the price.", 4.0, True, "Detailed genuine review"),
    ("worst product ever", 1.0, False, "Short negative unverified"),
    ("This product is really great and excellent and amazing and wonderful", 5.0, False, "Overly positive keywords"),
]

print("=" * 80)
print("HYBRID SCORER CALIBRATION TEST")
print("=" * 80)

for text, stars, verified, desc in test_cases:
    r = score_review(
        review_text=text,
        star_rating=stars,
        is_verified=verified,
        account_age_days=365,
        post_velocity=1.0,
        avg_review_length=len(text),
        rating_variance=1.0,
        strictness="normal",
    )
    status = "SUSPICIOUS" if r.is_suspicious else "Genuine"
    print(f"\n[{desc}]")
    print(f"  Score: {r.trust_score:.3f} | {status} | Conf: {r.model_confidence:.3f}")
    print(f"  Meta: {r.metadata_score:.3f} | NLP: {r.nlp_score:.3f} | Reason: {r.flag_reason}")

print("\n" + "=" * 80)
print("TESTING STRICTNESS LEVELS")
print("=" * 80)

test_text = "Good product works fine"
for strictness in ["lenient", "normal", "strict"]:
    r = score_review(
        review_text=test_text,
        star_rating=4.0,
        is_verified=False,
        strictness=strictness,
    )
    status = "SUSPICIOUS" if r.is_suspicious else "Genuine"
    print(f"  [{strictness:8s}] Score: {r.trust_score:.3f} | {status}")
