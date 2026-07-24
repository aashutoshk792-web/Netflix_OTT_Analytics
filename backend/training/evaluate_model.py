import json
from pathlib import Path

import joblib

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    confusion_matrix,
    classification_report
)

from preprocess_training import preprocess_data

# ==========================================
# PROJECT PATHS
# ==========================================

PROJECT_ROOT = Path(__file__).resolve().parents[1]

MODEL_DIR = (
    PROJECT_ROOT
    / "models"
    / "churn"
)

MODEL_PATH = (
    MODEL_DIR
    / "churn_model.joblib"
)

METADATA_PATH = (
    MODEL_DIR
    / "model_metadata.json"
)

# ==========================================
# LOAD TEST DATA
# ==========================================

_, X_test, _, y_test = preprocess_data()

# ==========================================
# LOAD MODEL
# ==========================================

model = joblib.load(
    MODEL_PATH
)

print()

print("=" * 60)

print("Netflix OTT Analytics")

print("Model Evaluation")

print("=" * 60)

if METADATA_PATH.exists():

    with open(
        METADATA_PATH,
        "r",
        encoding="utf-8"
    ) as file:

        metadata = json.load(file)

        print(
            f"Model : {metadata['best_model']}"
        )

        print(
            f"Training Accuracy : {metadata['accuracy']}"
        )

print("=" * 60)

# ==========================================
# PREDICTION
# ==========================================

predictions = model.predict(
    X_test
)

probabilities = model.predict_proba(
    X_test
)[:, 1]

# ==========================================
# METRICS
# ==========================================

accuracy = accuracy_score(
    y_test,
    predictions
)

precision = precision_score(
    y_test,
    predictions
)

recall = recall_score(
    y_test,
    predictions
)

f1 = f1_score(
    y_test,
    predictions
)

roc_auc = roc_auc_score(
    y_test,
    probabilities
)

# ==========================================
# RESULTS
# ==========================================

print()

print(f"Accuracy  : {accuracy:.4f}")

print(f"Precision : {precision:.4f}")

print(f"Recall    : {recall:.4f}")

print(f"F1 Score  : {f1:.4f}")

print(f"ROC AUC   : {roc_auc:.4f}")

print()

print("=" * 60)

print("Confusion Matrix")

print("=" * 60)

print(

    confusion_matrix(
        y_test,
        predictions
    )

)

print()

print("=" * 60)

print("Classification Report")

print("=" * 60)

print(

    classification_report(
        y_test,
        predictions
    )

)

# ==========================================
# SAVE EVALUATION REPORT
# ==========================================

evaluation_report = {

    "accuracy": round(
        accuracy,
        4
    ),

    "precision": round(
        precision,
        4
    ),

    "recall": round(
        recall,
        4
    ),

    "f1_score": round(
        f1,
        4
    ),

    "roc_auc": round(
        roc_auc,
        4
    ),

    "confusion_matrix":
        confusion_matrix(
            y_test,
            predictions
        ).tolist(),

    "classification_report":
        classification_report(
            y_test,
            predictions,
            output_dict=True
        )

}

REPORT_PATH = (
    MODEL_DIR
    / "evaluation_report.json"
)

with open(
    REPORT_PATH,
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        evaluation_report,
        file,
        indent=4
    )

print()

print("=" * 60)

print("Evaluation Report Saved Successfully")

print(f"Location : {REPORT_PATH}")

print("=" * 60)

print()

print("Netflix OTT Analytics")

print("Churn Model Evaluation Completed Successfully.")

print()

# ==========================================
# MAIN
# ==========================================

if __name__ == "__main__":

    print()

    print("Starting Model Evaluation...")

    print()

    # Evaluation already executes at module load
    pass