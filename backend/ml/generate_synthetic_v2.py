"""
Synthetic Data Generator v3.0 — 6,000+ full review records for ensemble training.
Includes review text, temporal bursts, template bots, sophisticated bots,
hard negatives (realistic metadata), and class imbalance.
70% genuine / 30% fake (realistic imbalance handled downstream by SMOTE).

v3.0 changes:
- Added 'hard_negative' bot type with realistic metadata (catches NLP-only fakes)
- Added noise/overlap to genuine user metadata (some new accounts are real)
- Added 'negative_burst' bots for fake negative campaigns
- Wider feature overlap to prevent trivial 2-feature separation
"""

import pandas as pd
import numpy as np
import os
from datetime import datetime, timedelta

OUTPUT_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")
OUTPUT_PATH = os.path.join(OUTPUT_DIR, "synthetic_v2.csv")

# ─── Review Text Templates ────────────────────────────────────────────────────

GENUINE_REVIEWS = [
    "I've been using this product for about {weeks} weeks now and I'm quite {sentiment}. The {feature} works as advertised, though I wish the {weak} was a bit better. Overall, {stars} stars seems fair.",
    "Bought this for my {person} and they absolutely {reaction}. The build quality is {quality} and the packaging was {packaging}. Would recommend to anyone looking for a {category} in this price range.",
    "After comparing several {category} options, I settled on this one. The {feature} exceeded my expectations but the {weak} leaves something to be desired. For the price point, this is {value}.",
    "This {category} arrived on time and was exactly as described. The {feature} is smooth and responsive. I did notice the {weak} could improve but nothing deal-breaking. My {person} also tried it and agrees it's {quality}.",
    "Have had this for {months} months. Initial impressions were {sentiment} and it has held up well. The {feature} still performs great. One minor gripe: the {weak} has gotten slightly worse over time. Still worth the money.",
    "Solid {category}. Not the best on the market but definitely good for the price. The {feature} is the standout aspect. Dock one star because the {weak} wasn't as good as I hoped.",
    "Third time buying this brand and they never disappoint. The {feature} quality is consistently top-notch. Packaging was {packaging}. Delivery took {days} days which was {speed}.",
    "I was skeptical based on some reviews but decided to try it anyway. Glad I did — the {feature} works perfectly for my needs. The {weak} is the only thing preventing a full {stars}-star rating from me.",
    "Great {category} for everyday use. My {person} has been using it daily for {weeks} weeks with no issues. The {feature} is sturdy and well-designed. As expected in this price range, the {weak} is average.",
    "Returning customer here. Upgraded from the older model and the improvements in {feature} are noticeable. The {weak} seems about the same. Shipping was {speed} and arrived in {days} days.",
    "I really like how the {feature} performs in low light conditions. The {weak} could use some improvement but I understand at this price point. My {person} and I both use it regularly and are satisfied.",
    "Purchased during the sale and got a great deal. The {category} does what it says. Build quality feels {quality} and the {feature} surprised me in a good way. Minor quibble about the {weak}.",
    "Not perfect but pretty close for what you pay. The {feature} is the main selling point and it delivers. Just be aware that the {weak} isn't as polished. Took {days} days to arrive which was {speed}.",
    "I've tested many {category} products and this ranks in the upper tier. The {feature} alone makes it worth considering. The {weak} is below average though. My {person} prefers a different brand but I'm sticking with this.",
    "Functionally excellent {category}. After {months} months of use I can confidently say the {feature} holds up. The {weak} has been my only consistent complaint. Overall satisfied with my purchase.",
]

BOT_TEMPLATE_REVIEWS = [
    "Best product ever!!! Amazing quality must buy!!!",
    "Excellent product. Very good. Highly recommended. Five stars.",
    "This is the best {category} I have ever purchased. Absolutely perfect in every way.",
    "Amazing!! Superb quality, fast delivery, excellent product, must buy!!!",
    "Very good product. Nice quality. Fast shipping. Recommended.",
    "Awesome product! Love it! Best purchase! 5 stars!!!",
    "Wonderful product. Exceeded all expectations. Perfect!",
    "Great product great quality great price great delivery great everything",
]

NEGATIVE_BOT_TEMPLATES = [
    "Worst product ever. Don't buy. Complete waste of money.",
    "Terrible quality. Broke immediately. Total scam. Avoid!!!",
    "DO NOT BUY THIS. It is fake and useless. Waste of money.",
    "Very bad product. Poor quality. Not as advertised. 1 star.",
    "Horrible experience. Product is cheap garbage. Never buying again.",
    "SCAM!! This is not original. Fake product fake seller!!!",
]

SOPHISTICATED_FAKE_REVIEWS = [
    "I purchased this {category} last month and it works well enough. The {feature} is decent. I give it {stars} stars.",
    "Received this item and it's okay for the price. Nothing spectacular about the {feature} but it gets the job done.",
    "This {category} is functional. The {feature} works as expected. No complaints per se. Giving it {stars} stars.",
]

# v3.0: Hard negatives — fake reviews written to look genuine but with subtle tells
HARD_NEGATIVE_REVIEWS = [
    "Been using for {weeks} weeks. The {feature} is pretty good! Would definitely recommend this {category} to anyone. Five stars from me!",
    "My {person} got me this as a gift. The {feature} is exactly what I needed. Great {category} at a fair price. Very happy with my purchase.",
    "Works great! The {feature} exceeded expectations. Good quality {category}. Happy with the purchase. Definitely recommend!",
    "Very satisfied with this {category}. The {feature} works perfectly. No issues so far. Would buy again without hesitation.",
    "Impressed with the quality of this {category}. The {feature} is top notch. Delivery was also very smooth. Highly recommend to everyone!",
    "Got this {category} for my {person} and they love it. The {feature} is very reliable. Great product overall. Will purchase more from this brand.",
    "This {category} is fantastic value. The {feature} performs well. I compared several options and this was the best choice. Five stars deserved!",
    "Perfect {category} for daily use. The {feature} is excellent. Very well built and durable. Completely satisfied with my decision.",
]

# Fill-in options
FEATURES = ["display", "battery life", "camera", "performance", "design", "comfort", "material", "build quality", "sound quality", "fit"]
WEAKNESSES = ["battery", "camera", "weight", "software", "instruction manual", "customer support", "color accuracy", "durability", "noise level", "size"]
CATEGORIES = ["product", "gadget", "item", "device", "accessory", "appliance"]
PERSONS = ["wife", "husband", "friend", "colleague", "daughter", "son", "partner"]
QUALITIES = ["premium", "solid", "decent", "impressive", "acceptable", "surprisingly good"]
PACKAGINGS = ["excellent", "secure", "adequate", "neat", "professional"]
SENTIMENTS = ["happy", "satisfied", "pleased", "impressed", "content"]
REACTIONS = ["loved it", "love it", "appreciate it", "enjoy using it"]
VALUES = ["decent value", "great value", "acceptable", "good for the money", "a solid deal"]
SPEEDS = ["fast", "reasonable", "acceptable", "quick", "standard"]

NUM_PRODUCTS = 60
NUM_GENUINE = 4200
NUM_TEMPLATE_BOTS = 400
NUM_BURST_BOTS = 350
NUM_METADATA_BOTS = 250
NUM_SOPHISTICATED_BOTS = 250
NUM_HARD_NEGATIVES = 350    # v3.0: Realistic-looking fakes
NUM_NEGATIVE_BURST = 200    # v3.0: Fake negative campaign bots


def fill_template(template: str, rng: np.random.Generator, star_rating: int = 5) -> str:
    """Fill a review template with random choices."""
    replacements = {
        "{feature}": rng.choice(FEATURES),
        "{weak}": rng.choice(WEAKNESSES),
        "{category}": rng.choice(CATEGORIES),
        "{person}": rng.choice(PERSONS),
        "{quality}": rng.choice(QUALITIES),
        "{packaging}": rng.choice(PACKAGINGS),
        "{sentiment}": rng.choice(SENTIMENTS),
        "{reaction}": rng.choice(REACTIONS),
        "{value}": rng.choice(VALUES),
        "{speed}": rng.choice(SPEEDS),
        "{weeks}": str(rng.integers(2, 12)),
        "{months}": str(rng.integers(1, 8)),
        "{days}": str(rng.integers(2, 10)),
        "{stars}": str(star_rating),
    }
    result = template
    for key, val in replacements.items():
        result = result.replace(key, val)
    return result


def generate_product_ids(n: int, rng: np.random.Generator) -> list[str]:
    """Generate N product IDs."""
    return [f"prod_{i:04d}" for i in range(n)]


def main():
    rng = np.random.default_rng(seed=42)
    product_ids = generate_product_ids(NUM_PRODUCTS, rng)
    
    all_records = []
    base_date = datetime(2025, 1, 1)
    
    # ─── 1. GENUINE REVIEWS (70%) ──────────────────────────────────────────────
    print(f"📝 Generating {NUM_GENUINE} genuine reviews...")
    for i in range(NUM_GENUINE):
        pid = rng.choice(product_ids)
        star = int(rng.choice([3, 4, 4, 4, 5, 5, 5, 5, 2, 3]))
        template = rng.choice(GENUINE_REVIEWS)
        text = fill_template(template, rng, star)
        
        days_offset = int(rng.integers(0, 365))
        hours_offset = int(rng.integers(0, 24))
        timestamp = base_date + timedelta(days=days_offset, hours=hours_offset)
        
        # v3.0: Add noise — some genuine users have young accounts or higher velocity
        # This prevents the model from using account_age alone
        if rng.random() < 0.12:
            # Young genuine account (new but real user)
            account_age = int(rng.integers(5, 60))
        elif rng.random() < 0.08:
            # Genuine power reviewer
            account_age = int(rng.integers(200, 3650))
        else:
            account_age = int(rng.integers(60, 3650))
        
        if rng.random() < 0.08:
            # Genuine but posts frequently (power reviewer)
            velocity = round(float(rng.uniform(3.0, 8.0)), 2)
        else:
            velocity = round(float(rng.uniform(0.05, 3.0)), 2)
        
        all_records.append({
            "product_id": pid,
            "reviewer_id": f"genuine_{rng.integers(1000, 50000)}",
            "review_text": text,
            "star_rating": star,
            "is_verified": int(rng.random() < 0.65),
            "account_age_days": account_age,
            "post_velocity": velocity,
            "avg_review_length": int(rng.integers(50, 500)),
            "rating_variance": round(float(rng.uniform(0.4, 2.0)), 2),
            "review_timestamp": timestamp.isoformat(),
            "label": 0,
            "bot_type": "genuine",
        })
    
    # ─── 2. TEMPLATE BOTS (6.7%) ─────────────────────────────────────────────
    print(f"🤖 Generating {NUM_TEMPLATE_BOTS} template bot reviews...")
    template_groups = rng.integers(5, 15)
    reviews_per_group = NUM_TEMPLATE_BOTS // template_groups
    
    for g in range(template_groups):
        bot_template = rng.choice(BOT_TEMPLATE_REVIEWS)
        bot_text = fill_template(bot_template, rng, 5)
        target_products = rng.choice(product_ids, size=min(8, len(product_ids)), replace=False)
        group_reviewer_id = f"botring_{g}_{rng.integers(100, 999)}"
        
        for j in range(reviews_per_group):
            pid = rng.choice(target_products)
            variation = bot_text
            if rng.random() < 0.3:
                variation = variation + " " + rng.choice(["!!!", ".", "!!", " Highly recommended."])
            
            days_offset = int(rng.integers(0, 365))
            timestamp = base_date + timedelta(days=days_offset, hours=int(rng.integers(0, 24)))
            
            all_records.append({
                "product_id": pid,
                "reviewer_id": f"{group_reviewer_id}_acc{j}",
                "review_text": variation,
                "star_rating": 5,
                "is_verified": int(rng.random() < 0.1),
                "account_age_days": int(rng.integers(1, 30)),
                "post_velocity": round(float(rng.uniform(8.0, 50.0)), 2),
                "avg_review_length": int(rng.integers(10, 60)),
                "rating_variance": round(float(rng.uniform(0.0, 0.2)), 2),
                "review_timestamp": timestamp.isoformat(),
                "label": 1,
                "bot_type": "template",
            })
    
    # ─── 3. BURST BOTS (5.8%) ─────────────────────────────────────────────────
    print(f"⚡ Generating {NUM_BURST_BOTS} burst bot reviews...")
    burst_products = rng.choice(product_ids, size=7, replace=False)
    reviews_per_burst = NUM_BURST_BOTS // len(burst_products)
    
    for pid in burst_products:
        burst_start = base_date + timedelta(days=int(rng.integers(30, 300)))
        for j in range(reviews_per_burst):
            hours = float(rng.uniform(0, 48))
            timestamp = burst_start + timedelta(hours=hours)
            
            template = rng.choice(BOT_TEMPLATE_REVIEWS + GENUINE_REVIEWS[:3])
            text = fill_template(template, rng, 5)
            
            all_records.append({
                "product_id": pid,
                "reviewer_id": f"burst_{rng.integers(10000, 99999)}",
                "review_text": text,
                "star_rating": int(rng.choice([4, 5, 5, 5])),
                "is_verified": int(rng.random() < 0.15),
                "account_age_days": int(rng.integers(1, 60)),
                "post_velocity": round(float(rng.uniform(3.0, 30.0)), 2),
                "avg_review_length": int(rng.integers(20, 150)),
                "rating_variance": round(float(rng.uniform(0.0, 0.5)), 2),
                "review_timestamp": timestamp.isoformat(),
                "label": 1,
                "bot_type": "burst",
            })
    
    # ─── 4. METADATA BOTS (4.2%) ──────────────────────────────────────────────
    print(f"📊 Generating {NUM_METADATA_BOTS} metadata bot reviews...")
    for i in range(NUM_METADATA_BOTS):
        pid = rng.choice(product_ids)
        template = rng.choice(SOPHISTICATED_FAKE_REVIEWS + BOT_TEMPLATE_REVIEWS)
        star = int(rng.choice([1, 1, 5, 5, 5]))
        text = fill_template(template, rng, star)
        
        days_offset = int(rng.integers(0, 365))
        timestamp = base_date + timedelta(days=days_offset)
        
        all_records.append({
            "product_id": pid,
            "reviewer_id": f"metabot_{rng.integers(10000, 99999)}",
            "review_text": text,
            "star_rating": star,
            "is_verified": 0,
            "account_age_days": int(rng.integers(1, 15)),
            "post_velocity": round(float(rng.uniform(10.0, 50.0)), 2),
            "avg_review_length": int(rng.integers(5, 40)),
            "rating_variance": round(float(rng.uniform(0.0, 0.15)), 2),
            "review_timestamp": timestamp.isoformat(),
            "label": 1,
            "bot_type": "metadata",
        })
    
    # ─── 5. SOPHISTICATED BOTS (4.2%) ──────────────────────────────────────────
    print(f"🧠 Generating {NUM_SOPHISTICATED_BOTS} sophisticated bot reviews...")
    for i in range(NUM_SOPHISTICATED_BOTS):
        pid = rng.choice(product_ids)
        template = rng.choice(SOPHISTICATED_FAKE_REVIEWS)
        star = int(rng.choice([3, 4, 4, 5]))
        text = fill_template(template, rng, star)
        
        days_offset = int(rng.integers(0, 365))
        timestamp = base_date + timedelta(days=days_offset)
        
        all_records.append({
            "product_id": pid,
            "reviewer_id": f"sophbot_{rng.integers(10000, 99999)}",
            "review_text": text,
            "star_rating": star,
            "is_verified": int(rng.random() < 0.3),
            "account_age_days": int(rng.integers(30, 200)),
            "post_velocity": round(float(rng.uniform(2.0, 8.0)), 2),
            "avg_review_length": int(rng.integers(40, 200)),
            "rating_variance": round(float(rng.uniform(0.2, 0.8)), 2),
            "review_timestamp": timestamp.isoformat(),
            "label": 1,
            "bot_type": "sophisticated",
        })
    
    # ─── 6. HARD NEGATIVES (5.8%) — v3.0 ──────────────────────────────────────
    # These are fake reviews with REALISTIC metadata — can only be caught by
    # NLP patterns (too positive, generic, no specific complaints)
    print(f"🎭 Generating {NUM_HARD_NEGATIVES} hard negative reviews (realistic metadata)...")
    for i in range(NUM_HARD_NEGATIVES):
        pid = rng.choice(product_ids)
        template = rng.choice(HARD_NEGATIVE_REVIEWS)
        star = int(rng.choice([4, 5, 5, 5, 5]))
        text = fill_template(template, rng, star)
        
        days_offset = int(rng.integers(0, 365))
        timestamp = base_date + timedelta(days=days_offset)
        
        # KEY: These bots have realistic metadata that looks like a genuine user
        all_records.append({
            "product_id": pid,
            "reviewer_id": f"hardneg_{rng.integers(10000, 99999)}",
            "review_text": text,
            "star_rating": star,
            "is_verified": int(rng.random() < 0.5),  # Mixed verified
            "account_age_days": int(rng.integers(60, 1500)),  # Realistic account ages
            "post_velocity": round(float(rng.uniform(0.5, 4.0)), 2),  # Moderate velocity
            "avg_review_length": int(rng.integers(60, 250)),  # Reasonable lengths
            "rating_variance": round(float(rng.uniform(0.1, 0.6)), 2),  # Low variance (tells!)
            "review_timestamp": timestamp.isoformat(),
            "label": 1,
            "bot_type": "hard_negative",
        })
    
    # ─── 7. NEGATIVE BURST BOTS (3.3%) — v3.0 ────────────────────────────────
    # Fake negative campaign: competitors posting fake 1-star reviews in bursts
    print(f"💣 Generating {NUM_NEGATIVE_BURST} negative burst bot reviews...")
    neg_burst_products = rng.choice(product_ids, size=5, replace=False)
    reviews_per_neg = NUM_NEGATIVE_BURST // len(neg_burst_products)
    
    for pid in neg_burst_products:
        burst_start = base_date + timedelta(days=int(rng.integers(30, 300)))
        for j in range(reviews_per_neg):
            hours = float(rng.uniform(0, 72))
            timestamp = burst_start + timedelta(hours=hours)
            
            template = rng.choice(NEGATIVE_BOT_TEMPLATES)
            text = fill_template(template, rng, 1)
            
            all_records.append({
                "product_id": pid,
                "reviewer_id": f"negburst_{rng.integers(10000, 99999)}",
                "review_text": text,
                "star_rating": int(rng.choice([1, 1, 1, 2])),
                "is_verified": 0,
                "account_age_days": int(rng.integers(1, 45)),
                "post_velocity": round(float(rng.uniform(5.0, 25.0)), 2),
                "avg_review_length": int(rng.integers(15, 80)),
                "rating_variance": round(float(rng.uniform(0.0, 0.3)), 2),
                "review_timestamp": timestamp.isoformat(),
                "label": 1,
                "bot_type": "negative_burst",
            })
    
    # ─── Build DataFrame ───────────────────────────────────────────────────────
    df = pd.DataFrame(all_records)
    df = df.sample(frac=1, random_state=42).reset_index(drop=True)
    
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    df.to_csv(OUTPUT_PATH, index=False)
    
    total = len(df)
    genuine = (df["label"] == 0).sum()
    fake = (df["label"] == 1).sum()
    
    print(f"\n✅ Generated {total} synthetic reviews")
    print(f"   Genuine: {genuine} ({genuine/total*100:.1f}%)")
    print(f"   Fake:    {fake} ({fake/total*100:.1f}%)")
    print(f"   Bot types: {df['bot_type'].value_counts().to_dict()}")
    print(f"   Products: {df['product_id'].nunique()}")
    print(f"   Saved to: {OUTPUT_PATH}")
    
    # Show feature overlap analysis
    print(f"\n   Feature Overlap Analysis (v3.0):")
    genuine_df = df[df["label"] == 0]
    fake_df = df[df["label"] == 1]
    for col in ["account_age_days", "post_velocity", "avg_review_length", "rating_variance"]:
        g_range = f"[{genuine_df[col].min():.1f}, {genuine_df[col].max():.1f}]"
        f_range = f"[{fake_df[col].min():.1f}, {fake_df[col].max():.1f}]"
        print(f"   {col:25s} genuine={g_range:20s} fake={f_range}")
    
    print(f"\n   Feature Stats:")
    print(df[["account_age_days", "post_velocity", "is_verified", 
              "avg_review_length", "rating_variance", "star_rating"]].describe().round(2).to_string())


if __name__ == "__main__":
    main()
