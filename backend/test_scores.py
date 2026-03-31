"""Test script to verify v3.0 score spread across different review types."""
from ml.hybrid_scorer import score_review

tests = [
    ("Genuine(normal)", dict(
        review_text="I have been using this for 3 weeks. The battery life works as advertised, though I wish the camera was better. Overall, 4 stars seems fair.",
        star_rating=4.0, is_verified=True, account_age_days=365, post_velocity=1.0,
        avg_review_length=180, rating_variance=1.2, strictness="normal"
    )),
    ("Genuine(strict)", dict(
        review_text="I have been using this for 3 weeks. The battery life works as advertised, though I wish the camera was better. Overall, 4 stars seems fair.",
        star_rating=4.0, is_verified=True, account_age_days=365, post_velocity=1.0,
        avg_review_length=180, rating_variance=1.2, strictness="strict"
    )),
    ("BotTemplate", dict(
        review_text="Best product ever!!! Amazing quality must buy!!!",
        star_rating=5.0, is_verified=False, account_age_days=10, post_velocity=20.0,
        avg_review_length=40, rating_variance=0.1, strictness="normal"
    )),
    ("SophFake", dict(
        review_text="Works great! The battery exceeded expectations. Good quality product. Happy with purchase. Definitely recommend!",
        star_rating=5.0, is_verified=False, account_age_days=120, post_velocity=3.0,
        avg_review_length=110, rating_variance=0.3, strictness="normal"
    )),
    ("ShortGeneric", dict(
        review_text="Good product. Nice.",
        star_rating=5.0, is_verified=False, account_age_days=30, post_velocity=5.0,
        avg_review_length=15, rating_variance=0.2, strictness="normal"
    )),
    ("ShortLenient", dict(
        review_text="Good product. Nice.",
        star_rating=5.0, is_verified=False, account_age_days=30, post_velocity=5.0,
        avg_review_length=15, rating_variance=0.2, strictness="lenient"
    )),
    ("Genuine(lenient)", dict(
        review_text="Bought this for my wife and she loved it. Build quality is solid and packaging was excellent. Would recommend.",
        star_rating=5.0, is_verified=True, account_age_days=500, post_velocity=0.5,
        avg_review_length=120, rating_variance=1.5, strictness="lenient"
    )),
    ("NegBotBurst", dict(
        review_text="Worst product ever. Don't buy. Complete waste of money.",
        star_rating=1.0, is_verified=False, account_age_days=5, post_velocity=15.0,
        avg_review_length=45, rating_variance=0.1, strictness="normal",
        burst_score=0.8, is_burst_flagged=True,
    )),
]

print("=" * 90)
print(f"{'Test':18s} {'Trust':>6s} {'Susp':>5s} {'Conf':>6s} {'Meta':>6s} {'NLP':>6s} Reason")
print("=" * 90)
for name, kw in tests:
    r = score_review(**kw)
    sus = "YES" if r.is_suspicious else "no"
    reason = r.flag_reason[:50]
    print(f"{name:18s} {r.trust_score:6.3f} {sus:>5s} {r.model_confidence:6.3f} {r.metadata_score:6.3f} {r.nlp_score:6.3f} {reason}")
print("=" * 90)
