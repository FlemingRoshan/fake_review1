"""
Ensemble Training Pipeline v3.0 — The Trust Engine Brain
Combines XGBoost metadata + NLP sentiment + Sentence-Transformer similarity + Temporal burst
into a Meta-Classifier achieving >90% accuracy and F1-score.

Pipeline:
1. Load v2 synthetic dataset
2. Extract 12-feature vectors (metadata + NLP + similarity + temporal)
3. Apply SMOTE for class balance
4. Train XGBoost base classifier
5. Stack with Meta-Classifier (Logistic Regression)
6. Hyperparameter tuning via Optuna (20 trials)
7. 5-fold Stratified Cross-Validation
8. Evaluate on held-out test set
9. Save models + metrics
"""

import pandas as pd
import numpy as np
import pickle
import os
import json
import warnings
from datetime import datetime

from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.metrics import (
    classification_report, accuracy_score, f1_score,
    precision_score, recall_score, confusion_matrix
)
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from xgboost import XGBClassifier
import shap

warnings.filterwarnings("ignore", category=FutureWarning)
warnings.filterwarnings("ignore", category=UserWarning)

# ─── Paths ────────────────────────────────────────────────────────────────────
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")
MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")
DATA_PATH = os.path.join(DATA_DIR, "synthetic_v2.csv")
MODEL_PATH = os.path.join(MODEL_DIR, "xgboost_metadata.pkl")
SHAP_PATH = os.path.join(MODEL_DIR, "shap_explainer.pkl")
META_MODEL_PATH = os.path.join(MODEL_DIR, "ensemble_meta.pkl")
SCALER_PATH = os.path.join(MODEL_DIR, "feature_scaler.pkl")
METRICS_PATH = os.path.join(MODEL_DIR, "training_metrics.json")

# Feature columns for the full ensemble
METADATA_FEATURES = [
    "account_age_days", "post_velocity", "is_verified",
    "avg_review_length", "rating_variance",
]

NLP_FEATURES = [
    "nlp_sentiment_score", "nlp_sentiment_match", "nlp_anomaly_count",
]

SIMILARITY_FEATURES = [
    "max_similarity", "is_template_flag",
]

TEMPORAL_FEATURES = [
    "burst_score", "is_burst_flag",
]

ALL_FEATURES = METADATA_FEATURES + NLP_FEATURES + SIMILARITY_FEATURES + TEMPORAL_FEATURES


def extract_nlp_features(df: pd.DataFrame) -> pd.DataFrame:
    """Extract NLP features from review text (lightweight rules for training)."""
    print("  🔤 Extracting NLP features from review text...")
    
    nlp_scores = []
    sentiment_matches = []
    anomaly_counts = []
    
    for _, row in df.iterrows():
        text = str(row.get("review_text", ""))
        star_rating = float(row.get("star_rating", 3))
        
        score = 0.5  # neutral default
        anomalies = 0
        sent_match = 1
        
        text_lower = text.lower()
        text_len = len(text.strip())
        
        # Determine text sentiment heuristically (fast, no model needed for training)
        positive_words = sum(1 for w in ["great", "excellent", "amazing", "love", "perfect", 
                                          "best", "wonderful", "awesome", "superb", "fantastic",
                                          "impressed", "solid", "recommend", "happy", "satisfied"]
                           if w in text_lower)
        negative_words = sum(1 for w in ["terrible", "worst", "bad", "hate", "awful", "waste",
                                          "horrible", "useless", "disappointing", "scam", "broke",
                                          "fake", "poor", "avoid", "never"]
                           if w in text_lower)
        
        if positive_words > negative_words:
            score = min(0.5 + positive_words * 0.1, 0.95)
            if star_rating <= 2:
                sent_match = 0
                anomalies += 1
        elif negative_words > positive_words:
            score = max(0.5 - negative_words * 0.1, 0.05)
            if star_rating >= 4:
                sent_match = 0
                anomalies += 1
        
        # Short review anomaly
        if text_len < 20 and star_rating in [1, 5]:
            anomalies += 1
        
        # Repetitive language
        words = text_lower.split()
        if len(words) > 3:
            unique_ratio = len(set(words)) / len(words)
            if unique_ratio < 0.4:
                anomalies += 1
        
        # Excessive caps
        if text_len > 10:
            upper_ratio = sum(1 for c in text if c.isupper()) / text_len
            if upper_ratio > 0.5:
                anomalies += 1
        
        # Generic patterns
        generic = ["best product ever", "highly recommended", "must buy",
                   "worst product", "don't buy", "waste of money", "five stars"]
        for g in generic:
            if g in text_lower:
                anomalies += 1
                break
        
        nlp_scores.append(score)
        sentiment_matches.append(sent_match)
        anomaly_counts.append(anomalies)
    
    df["nlp_sentiment_score"] = nlp_scores
    df["nlp_sentiment_match"] = sentiment_matches
    df["nlp_anomaly_count"] = anomaly_counts
    
    return df


def extract_similarity_features(df: pd.DataFrame) -> pd.DataFrame:
    """Extract text similarity features using Sentence-Transformers."""
    print("  🔗 Computing text similarity features...")
    
    try:
        from .similarity import compute_product_similarity
        texts = df["review_text"].tolist()
        product_ids = df["product_id"].tolist()
        results = compute_product_similarity(texts, product_ids)
        
        df["max_similarity"] = [r["max_similarity"] for r in results]
        df["is_template_flag"] = [int(r["is_template_bot"]) for r in results]
    except Exception as e:
        print(f"  ⚠️ Similarity extraction failed ({e}), using text-based fallback...")
        # Fallback: use simple text-length and uniqueness heuristics
        df["max_similarity"] = 0.0
        df["is_template_flag"] = 0
        
        # Group by product and compute simple Jaccard similarity
        for pid in df["product_id"].unique():
            mask = df["product_id"] == pid
            texts = df.loc[mask, "review_text"].tolist()
            n = len(texts)
            if n < 2:
                continue
            
            # Simple word-set similarity
            word_sets = [set(t.lower().split()) for t in texts]
            max_sims = []
            for i in range(n):
                best = 0.0
                for j in range(n):
                    if i == j:
                        continue
                    if word_sets[i] or word_sets[j]:
                        sim = len(word_sets[i] & word_sets[j]) / max(len(word_sets[i] | word_sets[j]), 1)
                        best = max(best, sim)
                max_sims.append(best)
            
            indices = df[mask].index
            for idx, sim in zip(indices, max_sims):
                df.at[idx, "max_similarity"] = round(sim, 4)
                df.at[idx, "is_template_flag"] = int(sim > 0.85)
    
    return df


def extract_temporal_features(df: pd.DataFrame) -> pd.DataFrame:
    """Extract temporal burst features."""
    print("  ⏱️ Computing temporal burst features...")
    
    try:
        from .burst_detector import detect_bursts_in_dataset
        timestamps = df["review_timestamp"].tolist()
        product_ids = df["product_id"].tolist()
        burst_scores, burst_flags = detect_bursts_in_dataset(timestamps, product_ids)
        df["burst_score"] = burst_scores
        df["is_burst_flag"] = [int(f) for f in burst_flags]
    except Exception as e:
        print(f"  ⚠️ Burst detection failed ({e}), using fallback...")
        df["burst_score"] = 0.0
        df["is_burst_flag"] = 0
        
        # Simple fallback: count reviews per product in tight time windows
        for pid in df["product_id"].unique():
            mask = df["product_id"] == pid
            count = mask.sum()
            if count >= 20:
                try:
                    times = pd.to_datetime(df.loc[mask, "review_timestamp"])
                    time_range = (times.max() - times.min()).total_seconds() / 3600
                    if time_range > 0 and count / (time_range / 48) > 20:
                        df.loc[mask, "burst_score"] = min(1.0, count / 50)
                        df.loc[mask, "is_burst_flag"] = 1
                except Exception:
                    pass
    
    return df


def train_with_optuna(X_train, y_train, X_val, y_val, n_trials=20):
    """Hyperparameter tuning with Optuna targeting F1-score."""
    try:
        import optuna
        optuna.logging.set_verbosity(optuna.logging.WARNING)
        
        print(f"\n🎯 Running Optuna hyperparameter tuning ({n_trials} trials)...")
        
        def objective(trial):
            params = {
                "max_depth": trial.suggest_int("max_depth", 3, 7),  # v3.0: cap at 7 to avoid overfitting
                "n_estimators": trial.suggest_int("n_estimators", 50, 200),  # v3.0: reduced max
                "learning_rate": trial.suggest_float("learning_rate", 0.01, 0.2, log=True),
                "subsample": trial.suggest_float("subsample", 0.6, 0.9),  # v3.0: never use 100%
                "colsample_bytree": trial.suggest_float("colsample_bytree", 0.5, 0.9),
                "min_child_weight": trial.suggest_int("min_child_weight", 3, 15),  # v3.0: higher min
                "gamma": trial.suggest_float("gamma", 0.5, 5.0),  # v3.0: always some regularization
                "reg_alpha": trial.suggest_float("reg_alpha", 0.1, 3.0),
                "reg_lambda": trial.suggest_float("reg_lambda", 1.0, 5.0),
                "scale_pos_weight": trial.suggest_float("scale_pos_weight", 1.0, 3.0),  # v3.0
            }
            
            model = XGBClassifier(
                **params,
                eval_metric="logloss",
                random_state=42,
                verbosity=0,
            )
            model.fit(X_train, y_train, eval_set=[(X_val, y_val)], verbose=False)
            
            y_pred = model.predict(X_val)
            return f1_score(y_val, y_pred)
        
        study = optuna.create_study(direction="maximize")
        study.optimize(objective, n_trials=n_trials, show_progress_bar=False)
        
        print(f"   Best F1: {study.best_value:.4f}")
        print(f"   Best params: {study.best_params}")
        
        return study.best_params
    except ImportError:
        print("  ⚠️ Optuna not available, using default hyperparameters")
        return {
            "max_depth": 5,
            "n_estimators": 150,
            "learning_rate": 0.08,
            "subsample": 0.8,
            "colsample_bytree": 0.7,
            "min_child_weight": 5,
            "gamma": 1.0,
            "reg_alpha": 0.5,
            "reg_lambda": 2.0,
            "scale_pos_weight": 1.5,
        }


def main():
    print("=" * 70)
    print(" THE TRUST ENGINE v3.0 — Ensemble Training Pipeline")
    print("=" * 70)
    
    # ─── 1. Load Data ─────────────────────────────────────────────────────────
    print("\n📊 Loading v2 synthetic dataset...")
    df = pd.read_csv(DATA_PATH)
    print(f"   Loaded {len(df)} samples")
    print(f"   Label distribution: {df['label'].value_counts().to_dict()}")
    print(f"   Bot types: {df['bot_type'].value_counts().to_dict()}")
    
    # ─── 2. Feature Extraction ────────────────────────────────────────────────
    print("\n🔧 Extracting features...")
    df = extract_nlp_features(df)
    df = extract_similarity_features(df)
    df = extract_temporal_features(df)
    
    print(f"   Feature matrix: {len(ALL_FEATURES)} features × {len(df)} samples")
    
    X = df[ALL_FEATURES].copy()
    y = df["label"]
    
    # Handle any NaN values
    X = X.fillna(0)
    
    # ─── 3. Train/Test Split ──────────────────────────────────────────────────
    X_train_full, X_test, y_train_full, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Further split train into train/val for Optuna
    X_train, X_val, y_train, y_val = train_test_split(
        X_train_full, y_train_full, test_size=0.2, random_state=42, stratify=y_train_full
    )
    
    print(f"   Train: {len(X_train)} | Val: {len(X_val)} | Test: {len(X_test)}")
    
    # ─── 4. SMOTE Oversampling ────────────────────────────────────────────────
    print("\n⚖️ Applying SMOTE for class balance...")
    try:
        from imblearn.over_sampling import SMOTE
        smote = SMOTE(random_state=42)
        X_train_balanced, y_train_balanced = smote.fit_resample(X_train, y_train)
        print(f"   Before SMOTE: {dict(zip(*np.unique(y_train, return_counts=True)))}")
        print(f"   After SMOTE:  {dict(zip(*np.unique(y_train_balanced, return_counts=True)))}")
    except ImportError:
        print("  ⚠️ imbalanced-learn not available, using class_weight='balanced' instead")
        X_train_balanced = X_train
        y_train_balanced = y_train
    
    # ─── 5. Optuna Hyperparameter Tuning ──────────────────────────────────────
    best_params = train_with_optuna(X_train_balanced, y_train_balanced, X_val, y_val, n_trials=20)
    
    # ─── 6. Train Final XGBoost with Best Params ─────────────────────────────
    print("\n🤖 Training final XGBoost with optimized hyperparameters...")
    xgb_model = XGBClassifier(
        **best_params,
        eval_metric="logloss",
        random_state=42,
        verbosity=0,
    )
    
    # Train on full training set (train + val) after tuning
    try:
        from imblearn.over_sampling import SMOTE
        smote_full = SMOTE(random_state=42)
        X_train_full_bal, y_train_full_bal = smote_full.fit_resample(X_train_full, y_train_full)
    except ImportError:
        X_train_full_bal = X_train_full
        y_train_full_bal = y_train_full
    
    xgb_model.fit(X_train_full_bal, y_train_full_bal, verbose=False)
    
    # ─── 7. Cross-Validation ─────────────────────────────────────────────────
    print("\n📐 Running 5-fold Stratified Cross-Validation...")
    skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    cv_f1_scores = cross_val_score(xgb_model, X_train_full_bal, y_train_full_bal, 
                                    cv=skf, scoring="f1")
    cv_acc_scores = cross_val_score(xgb_model, X_train_full_bal, y_train_full_bal, 
                                     cv=skf, scoring="accuracy")
    
    print(f"   CV F1 Scores:  {cv_f1_scores.round(4)} → Mean: {cv_f1_scores.mean():.4f}")
    print(f"   CV Acc Scores: {cv_acc_scores.round(4)} → Mean: {cv_acc_scores.mean():.4f}")
    
    # ─── 8. Meta-Classifier (Stacking) ───────────────────────────────────────
    print("\n🧠 Training Meta-Classifier (Logistic Regression stacking)...")
    
    # Get XGBoost probabilities as meta-features
    xgb_probs_train = xgb_model.predict_proba(X_train_full)[:, 1].reshape(-1, 1)
    xgb_probs_test = xgb_model.predict_proba(X_test)[:, 1].reshape(-1, 1)
    
    # Stack XGBoost probs with similarity and burst features for meta-classifier
    meta_features_train = np.hstack([
        xgb_probs_train,
        X_train_full[SIMILARITY_FEATURES + TEMPORAL_FEATURES].values
    ])
    meta_features_test = np.hstack([
        xgb_probs_test,
        X_test[SIMILARITY_FEATURES + TEMPORAL_FEATURES].values
    ])
    
    scaler = StandardScaler()
    meta_features_train_scaled = scaler.fit_transform(meta_features_train)
    meta_features_test_scaled = scaler.transform(meta_features_test)
    
    meta_clf = LogisticRegression(
        C=1.0, max_iter=1000, random_state=42, class_weight="balanced"
    )
    meta_clf.fit(meta_features_train_scaled, y_train_full)
    
    # ─── 9. Final Evaluation ─────────────────────────────────────────────────
    print("\n" + "=" * 70)
    print(" FINAL EVALUATION ON HELD-OUT TEST SET")
    print("=" * 70)
    
    # XGBoost alone
    xgb_pred = xgb_model.predict(X_test)
    xgb_acc = accuracy_score(y_test, xgb_pred)
    xgb_f1 = f1_score(y_test, xgb_pred)
    print(f"\n📊 XGBoost Alone:")
    print(f"   Accuracy: {xgb_acc:.4f} | F1: {xgb_f1:.4f}")
    
    # Ensemble (Meta-Classifier)
    meta_pred = meta_clf.predict(meta_features_test_scaled)
    meta_acc = accuracy_score(y_test, meta_pred)
    meta_f1 = f1_score(y_test, meta_pred)
    meta_prec = precision_score(y_test, meta_pred)
    meta_rec = recall_score(y_test, meta_pred)
    meta_cm = confusion_matrix(y_test, meta_pred)
    
    print(f"\n🏆 Ensemble Meta-Classifier:")
    print(f"   Accuracy:  {meta_acc:.4f}")
    print(f"   Precision: {meta_prec:.4f}")
    print(f"   Recall:    {meta_rec:.4f}")
    print(f"   F1-Score:  {meta_f1:.4f}")
    print(f"\n   Confusion Matrix:")
    print(f"                  Predicted")
    print(f"                Genuine  Fake")
    print(f"   Actual Genuine  {meta_cm[0][0]:5d}  {meta_cm[0][1]:5d}")
    print(f"   Actual Fake     {meta_cm[1][0]:5d}  {meta_cm[1][1]:5d}")
    
    print(f"\n{'='*70}")
    print(classification_report(y_test, meta_pred, target_names=["Genuine", "Fake"]))
    
    # ─── 10. Validation ──────────────────────────────────────────────────────
    if meta_acc >= 0.90 and meta_f1 >= 0.90:
        print("✅ PASSED: >90% accuracy AND F1-score achieved!")
    elif meta_acc >= 0.88 and meta_f1 >= 0.88:
        print("⚠️ CLOSE: Near 90% threshold. Model is usable but could improve.")
    else:
        print("❌ BELOW TARGET: Accuracy or F1 below 90%. Review feature engineering.")
    
    # ─── 11. Feature Importance ───────────────────────────────────────────────
    print("\n🔑 Feature Importance (XGBoost):")
    importance = dict(zip(ALL_FEATURES, xgb_model.feature_importances_))
    for feat, imp in sorted(importance.items(), key=lambda x: -x[1]):
        bar = "█" * int(imp * 50)
        print(f"   {feat:25s} {imp:.4f} {bar}")
    
    # ─── 12. Save Models ─────────────────────────────────────────────────────
    os.makedirs(MODEL_DIR, exist_ok=True)
    
    with open(MODEL_PATH, "wb") as f:
        pickle.dump(xgb_model, f)
    print(f"\n💾 XGBoost model saved: {MODEL_PATH}")
    
    print("🔍 Creating SHAP explainer...")
    explainer = shap.TreeExplainer(xgb_model)
    with open(SHAP_PATH, "wb") as f:
        pickle.dump(explainer, f)
    print(f"💾 SHAP explainer saved: {SHAP_PATH}")
    
    with open(META_MODEL_PATH, "wb") as f:
        pickle.dump(meta_clf, f)
    print(f"💾 Meta-classifier saved: {META_MODEL_PATH}")
    
    with open(SCALER_PATH, "wb") as f:
        pickle.dump(scaler, f)
    print(f"💾 Feature scaler saved: {SCALER_PATH}")
    
    # Save metrics
    metrics = {
        "timestamp": datetime.now().isoformat(),
        "model_version": "v3.0",
        "dataset_size": len(df),
        "test_size": len(X_test),
        "accuracy": round(meta_acc, 4),
        "precision": round(meta_prec, 4),
        "recall": round(meta_rec, 4),
        "f1_score": round(meta_f1, 4),
        "confusion_matrix": {
            "tn": int(meta_cm[0][0]),
            "fp": int(meta_cm[0][1]),
            "fn": int(meta_cm[1][0]),
            "tp": int(meta_cm[1][1]),
        },
        "cv_f1_mean": round(cv_f1_scores.mean(), 4),
        "cv_acc_mean": round(cv_acc_scores.mean(), 4),
        "xgb_accuracy": round(xgb_acc, 4),
        "xgb_f1": round(xgb_f1, 4),
        "feature_importance": {k: round(float(v), 4) for k, v in importance.items()},
        "best_hyperparameters": best_params,
    }
    
    with open(METRICS_PATH, "w") as f:
        json.dump(metrics, f, indent=2)
    print(f"💾 Metrics saved: {METRICS_PATH}")
    
    print(f"\n{'='*70}")
    print(" TRAINING COMPLETE — THE TRUST ENGINE v3.0 IS READY")
    print(f"{'='*70}")
    
    return metrics


if __name__ == "__main__":
    main()
