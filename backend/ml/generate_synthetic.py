"""
Synthetic Data Generator — 1,000 user profiles for bot detection training.
60% genuine users, 40% bots with distinct behavioral patterns.
"""

import pandas as pd
import numpy as np
import os

OUTPUT_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")
OUTPUT_PATH = os.path.join(OUTPUT_DIR, "synthetic_reviews.csv")


def generate_genuine(n: int, rng: np.random.Generator) -> pd.DataFrame:
    """Generate genuine user profiles."""
    return pd.DataFrame({
        "account_age_days": rng.integers(120, 3650, size=n),
        "post_velocity": np.round(rng.uniform(0.1, 2.0, size=n), 2),
        "is_verified": rng.choice([0, 1], size=n, p=[0.3, 0.7]),
        "avg_review_length": rng.integers(50, 500, size=n),
        "rating_variance": np.round(rng.uniform(0.5, 2.0, size=n), 2),
        "label": 0,
    })


def generate_bots(n: int, rng: np.random.Generator) -> pd.DataFrame:
    """Generate bot user profiles."""
    return pd.DataFrame({
        "account_age_days": rng.integers(1, 30, size=n),
        "post_velocity": np.round(rng.uniform(5.0, 50.0, size=n), 2),
        "is_verified": rng.choice([0, 1], size=n, p=[0.9, 0.1]),
        "avg_review_length": rng.integers(10, 50, size=n),
        "rating_variance": np.round(rng.uniform(0.0, 0.3, size=n), 2),
        "label": 1,
    })


def main():
    rng = np.random.default_rng(seed=42)
    
    n_genuine = 600
    n_bots = 400
    
    genuine = generate_genuine(n_genuine, rng)
    bots = generate_bots(n_bots, rng)
    
    df = pd.concat([genuine, bots], ignore_index=True)
    df = df.sample(frac=1, random_state=42).reset_index(drop=True)
    
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    df.to_csv(OUTPUT_PATH, index=False)
    
    print(f"✅ Generated {len(df)} synthetic profiles")
    print(f"   Genuine: {n_genuine} | Bots: {n_bots}")
    print(f"   Saved to: {OUTPUT_PATH}")
    print(f"\n   Feature Stats:")
    print(df.describe().round(2).to_string())


if __name__ == "__main__":
    main()
