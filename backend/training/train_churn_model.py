import json
from pathlib import Path

import joblib

from sklearn.ensemble import (
    RandomForestClassifier,
    GradientBoostingClassifier
)

from sklearn.linear_model import (
    LogisticRegression
)

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score
)

from preprocess_training import (
    preprocess_data
)

# ==========================================
# PROJECT PATHS
# ==========================================

PROJECT_ROOT = Path(__file__).resolve().parents[1]

MODEL_DIR = (
    PROJECT_ROOT
    / "models"
    / "churn"
)

MODEL_DIR.mkdir(
    parents=True,
    exist_ok=True
)

# ==========================================
# LOAD DATA
# ==========================================

X_train, X_test, y_train, y_test = (
    preprocess_data()
)

# ==========================================
# MODELS
# ==========================================

MODELS = {

    "Logistic Regression":

        LogisticRegression(

            max_iter=1000,

            random_state=42

        ),

    "Random Forest":

        RandomForestClassifier(

            n_estimators=200,

            max_depth=10,

            random_state=42

        ),

    "Gradient Boosting":

        GradientBoostingClassifier(

            n_estimators=200,

            learning_rate=0.1,

            random_state=42

        )

}

# ==========================================
# MODEL TRAINING
# ==========================================

best_model = None

best_model_name = None

best_accuracy = 0.0

training_results = {}


for model_name, model in MODELS.items():

    print("=" * 60)

    print(f"Training : {model_name}")

    model.fit(
        X_train,
        y_train
    )

    predictions = model.predict(
        X_test
    )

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

    training_results[model_name] = {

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
        )

    }

    print(
        f"Accuracy  : {accuracy:.4f}"
    )

    print(
        f"Precision : {precision:.4f}"
    )

    print(
        f"Recall    : {recall:.4f}"
    )

    print(
        f"F1 Score  : {f1:.4f}"
    )

    if accuracy > best_accuracy:

        best_accuracy = accuracy

        best_model = model

        best_model_name = model_name

        # ==========================================
# SAVE BEST MODEL
# ==========================================

joblib.dump(
    best_model,
    MODEL_DIR / "churn_model.joblib"
)

print()

print("=" * 60)

print(f"Best Model : {best_model_name}")

print(f"Best Accuracy : {best_accuracy:.4f}")

print("=" * 60)

# ==========================================
# SAVE MODEL METADATA
# ==========================================

metadata = {

    "best_model": best_model_name,

    "accuracy": round(
        best_accuracy,
        4
    ),

    "models": training_results

}

with open(

    MODEL_DIR / "model_metadata.json",

    "w",

    encoding="utf-8"

) as file:

    json.dump(

        metadata,

        file,

        indent=4

    )

print()

print("Model Saved Successfully.")

print("Metadata Saved Successfully.")

print()

print(f"Location : {MODEL_DIR}")

print("=" * 60)


# ==========================================
# MAIN
# ==========================================

if __name__ == "__main__":

    print()

    print("Netflix OTT Analytics")

    print("Customer Churn Model Training")

    print()

    print("Training Completed Successfully.")

    print()