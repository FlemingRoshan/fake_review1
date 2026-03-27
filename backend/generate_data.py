"""
Synthetic Review Dataset Generator for The Trust Engine.
Generates 1,000 users: 500 genuine + 500 bots.
"""

import csv
import os
import random

random.seed(42)

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "data")
OUTPUT_FILE = os.path.join(OUTPUT_DIR, "synthetic_reviews.csv")

# --- Review text templates ---

GENUINE_TEMPLATES = [
    "This product has been really useful for my daily routine. Quality is solid.",
    "I've been using this for about {weeks} weeks now. Pretty satisfied overall.",
    "Good value for the price. Not perfect, but does what it promises.",
    "Bought this as a gift and the recipient loved it. Would buy again.",
    "Better than I expected! The build quality is impressive for this price point.",
    "Decent product. Shipping was fast and packaging was good.",
    "I compared several options and this one stood out. Happy with my choice.",
    "Works exactly as described. No complaints so far after {weeks} weeks of use.",
    "The customer service was great when I had a question about setup.",
    "Solid purchase. Not the cheapest option but the quality justifies the price.",
    "I was skeptical at first but this actually works really well.",
    "My second time buying this brand. Consistent quality as always.",
    "Not bad for the money. There are a few minor issues but nothing major.",
    "This replaced my old one and the upgrade is noticeable. Recommended.",
    "Does the job well. Simple, no-frills, and reliable.",
]

BOT_TEMPLATES = [
    "Amazing product! Best ever! 5 stars! Highly recommend to everyone!",
    "This is the greatest product I have ever purchased in my entire life!!!",
    "INCREDIBLE!! MUST BUY!! You will not regret this purchase!!!!!",
    "Best product ever! Changed my life! Everyone needs this! 5 stars!",
    "WOW just WOW! Perfect in every way! Buy it now! Amazing amazing!",
    "I love this product so much! It is the best! Number one! Perfect!",
    "Outstanding! Exceptional! Magnificent! Best purchase ever made!",
    "This product is absolutely perfect and amazing and wonderful!!!",
    "Buy this immediately! Best quality! Best price! Best everything!",
    "Five stars not enough! Need ten stars! Greatest product ever!",
    "Super amazing incredible fantastic wonderful product! Must buy!",
    "This is perfection! Flawless! Absolutely the best on the market!",
]

PRODUCTS = [f"PROD-{i:04d}" for i in range(1, 51)]


def generate_genuine_user(user_id: int) -> dict:
    """Generate a genuine user profile with normal behavioral metrics."""
    weeks = random.randint(2, 52)
    template = random.choice(GENUINE_TEMPLATES).format(weeks=weeks)
    return {
        "author_id": f"genuine_user_{user_id:04d}",
        "product_id": random.choice(PRODUCTS),
        "review_text": template,
        "account_age_days": random.randint(180, 3000),
        "daily_post_velocity": round(random.uniform(0.1, 3.0), 2),
        "label": 0,  # genuine
    }


def generate_bot_user(user_id: int) -> dict:
    """Generate a bot user profile with suspicious metrics."""
    template = random.choice(BOT_TEMPLATES)
    return {
        "author_id": f"bot_user_{user_id:04d}",
        "product_id": random.choice(PRODUCTS),
        "review_text": template,
        "account_age_days": random.randint(1, 30),
        "daily_post_velocity": round(random.uniform(10.0, 50.0), 2),
        "label": 1,  # bot
    }


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    rows = []
    for i in range(500):
        rows.append(generate_genuine_user(i))
    for i in range(500):
        rows.append(generate_bot_user(i))

    random.shuffle(rows)

    fieldnames = [
        "author_id", "product_id", "review_text",
        "account_age_days", "daily_post_velocity", "label"
    ]

    with open(OUTPUT_FILE, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)

    print(f"✅ Generated {len(rows)} records → {OUTPUT_FILE}")
    print(f"   Genuine: {sum(1 for r in rows if r['label'] == 0)}")
    print(f"   Bots:    {sum(1 for r in rows if r['label'] == 1)}")


if __name__ == "__main__":
    main()
