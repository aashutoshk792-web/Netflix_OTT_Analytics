from pathlib import Path

import joblib
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

# ==========================================
# PROJECT PATHS
# ==========================================

PROJECT_ROOT = Path(__file__).resolve().parents[1]

DATASET_PATH = (
    PROJECT_ROOT
    / "data"
    / "raw"
    / "WA_Fn-UseC_-Telco-Customer-Churn.csv"
)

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
# LOAD DATASET
# ==========================================

def load_dataset() -> pd.DataFrame:

    dataframe = pd.read_csv(
        DATASET_PATH
    )

    print(
        f"Dataset Loaded : {dataframe.shape}"
    )

    return dataframe


# ==========================================
# CLEAN DATA
# ==========================================

def clean_dataset(
    dataframe: pd.DataFrame
) -> pd.DataFrame:

    dataframe = dataframe.copy()

    dataframe["TotalCharges"] = (
        pd.to_numeric(
            dataframe["TotalCharges"],
            errors="coerce"
        )
    )

    dataframe = dataframe.dropna()

    dataframe.reset_index(
        drop=True,
        inplace=True
    )

    print(
        f"Rows After Cleaning : {dataframe.shape}"
    )

    return dataframe

    from sklearn.preprocessing import LabelEncoder

# ==========================================
# ENCODE DATASET
# ==========================================

def encode_dataset(
    dataframe: pd.DataFrame
):

    dataframe = dataframe.copy()

    target_encoder = LabelEncoder()

    dataframe["Churn"] = target_encoder.fit_transform(
        dataframe["Churn"]
    )

    categorical_columns = dataframe.select_dtypes(
        include=["object"]
    ).columns.tolist()

    if "customerID" in categorical_columns:
        categorical_columns.remove("customerID")

    if "Churn" in categorical_columns:
        categorical_columns.remove("Churn")

    dataframe = pd.get_dummies(
        dataframe,
        columns=categorical_columns,
        drop_first=True
    )

    joblib.dump(
        target_encoder,
        MODEL_DIR / "label_encoder.joblib"
    )

    print("Label Encoder Saved.")

    return dataframe


# ==========================================
# TRAIN TEST SPLIT
# ==========================================

def split_dataset(
    dataframe: pd.DataFrame
):

    X = dataframe.drop(
        columns=["customerID", "Churn"],
        errors="ignore"
    )

    y = dataframe["Churn"]

    joblib.dump(
        X.columns.tolist(),
        MODEL_DIR / "feature_columns.joblib"
    )

    print("Feature Columns Saved.")

    X_train, X_test, y_train, y_test = train_test_split(

        X,

        y,

        test_size=0.20,

        random_state=42,

        stratify=y

    )

    return (
        X_train,
        X_test,
        y_train,
        y_test
    )

    # ==========================================
# PREPROCESSING PIPELINE
# ==========================================

def preprocess_data():

    dataframe = load_dataset()

    dataframe = clean_dataset(
        dataframe
    )

    dataframe = encode_dataset(
        dataframe
    )

    X_train, X_test, y_train, y_test = split_dataset(
        dataframe
    )

    print("=" * 50)

    print(
        "Dataset Preprocessing Completed Successfully."
    )

    print(f"Training Samples : {len(X_train)}")

    print(f"Testing Samples  : {len(X_test)}")

    print("=" * 50)

    return (
        X_train,
        X_test,
        y_train,
        y_test
    )


# ==========================================
# MAIN
# ==========================================

if __name__ == "__main__":

    X_train, X_test, y_train, y_test = preprocess_data()

    print()

    print("X_train Shape :", X_train.shape)

    print("X_test Shape  :", X_test.shape)

    print("y_train Shape :", y_train.shape)

    print("y_test Shape  :", y_test.shape)