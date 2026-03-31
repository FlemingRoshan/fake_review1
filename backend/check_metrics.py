import json
m = json.load(open("models/training_metrics.json"))
print(f"Accuracy:   {m['accuracy']}")
print(f"Precision:  {m['precision']}")
print(f"Recall:     {m['recall']}")
print(f"F1-Score:   {m['f1_score']}")
print(f"CV F1 Mean: {m.get('cv_f1_mean','N/A')}")
print(f"CV Acc Mean:{m.get('cv_acc_mean','N/A')}")
cm = m["confusion_matrix"]
print(f"Confusion:  TN={cm['tn']} FP={cm['fp']} FN={cm['fn']} TP={cm['tp']}")
print(f"Dataset:    {m['dataset_size']} samples")
print(f"XGB Acc:    {m.get('xgb_accuracy','N/A')}")
print(f"XGB F1:     {m.get('xgb_f1','N/A')}")
fi = m.get("feature_importance", {})
print("\nTop features:")
for k, v in sorted(fi.items(), key=lambda x: -x[1])[:5]:
    print(f"  {k}: {v}")
