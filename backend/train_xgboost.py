"""
XGBoost Bot Classifier Training Script for The Trust Engine.
Trains on metadata features (account_age_days, daily_post_velocity) to predict bots.
"""

import os
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score
from xgboost import XGBClassifier

DATA_PATH = os.path.join(os.path.dirname(__file__), "data", "synthetic_reviews.csv")
MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
MODEL_PATH = os.path.join(MODEL_DIR, "xgb_model.pkl")

FEATURES = ["account_age_days", "daily_post_velocity"]
TARGET = "label"


def main():
    # Load data
    print("📊 Loading dataset...")
    df = pd.read_csv(DATA_PATH)
    print(f"   Rows: {len(df)}, Columns: {list(df.columns)}")
    print(f"   Label distribution:\n{df[TARGET].value_counts().to_string()}\n")

    X = df[FEATURES]
    y = df[TARGET]

    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    # Train XGBoost
    print("🚀 Training XGBoost classifier...")
    model = XGBClassifier(
        n_estimators=100,
        max_depth=4,
        learning_rate=0.1,
        random_state=42,
        use_label_encoder=False,
        eval_metric="logloss",
    )
    model.fit(X_train, y_train)

    # Evaluate
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"\n📈 Test Accuracy: {accuracy:.4f}")
    print("\n📋 Classification Report:")
    print(classification_report(y_test, y_pred, target_names=["Genuine", "Bot"]))

    # Save model
    os.makedirs(MODEL_DIR, exist_ok=True)
    joblib.dump(model, MODEL_PATH)
    print(f"✅ Model saved → {MODEL_PATH}")

    # Feature importance
    importances = dict(zip(FEATURES, model.feature_importances_))
    print(f"\n🔍 Feature Importances: {importances}")


if __name__ == "__main__":
    main()
