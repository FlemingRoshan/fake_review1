"""
XGBoost Training Pipeline — Bot detection from user metadata features.
Trains on synthetic data and saves model + SHAP explainer.
"""

import pandas as pd
import numpy as np
import pickle
import os
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score
from xgboost import XGBClassifier
import shap

DATA_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "synthetic_reviews.csv")
MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")
MODEL_PATH = os.path.join(MODEL_DIR, "xgboost_metadata.pkl")
SHAP_PATH = os.path.join(MODEL_DIR, "shap_explainer.pkl")

FEATURE_COLS = [
    "account_age_days",
    "post_velocity",
    "is_verified",
    "avg_review_length",
    "rating_variance",
]


def main():
    # Load data
    print("📊 Loading synthetic data...")
    df = pd.read_csv(DATA_PATH)
    print(f"   Loaded {len(df)} samples ({df['label'].value_counts().to_dict()})")

    X = df[FEATURE_COLS]
    y = df["label"]

    # Train/test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    # Train XGBoost
    print("\n🤖 Training XGBoost classifier...")
    model = XGBClassifier(
        max_depth=6,
        n_estimators=100,
        learning_rate=0.1,
        eval_metric="logloss",
        use_label_encoder=False,
        random_state=42,
    )
    model.fit(X_train, y_train, eval_set=[(X_test, y_test)], verbose=False)

    # Evaluate
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"\n📈 Model Accuracy: {accuracy:.4f}")
    print("\n" + classification_report(y_test, y_pred, target_names=["Genuine", "Bot"]))

    # Feature importance
    importance = dict(zip(FEATURE_COLS, model.feature_importances_))
    print("🔑 Feature Importance:")
    for feat, imp in sorted(importance.items(), key=lambda x: -x[1]):
        print(f"   {feat}: {imp:.4f}")

    # Save model
    os.makedirs(MODEL_DIR, exist_ok=True)
    with open(MODEL_PATH, "wb") as f:
        pickle.dump(model, f)
    print(f"\n💾 Model saved to: {MODEL_PATH}")

    # Create and save SHAP explainer
    print("🔍 Creating SHAP explainer...")
    explainer = shap.TreeExplainer(model)
    with open(SHAP_PATH, "wb") as f:
        pickle.dump(explainer, f)
    print(f"💾 SHAP explainer saved to: {SHAP_PATH}")

    print("\n✅ Training complete!")


if __name__ == "__main__":
    main()
