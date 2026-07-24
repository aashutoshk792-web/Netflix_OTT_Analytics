from typing import Any

import pandas as pd

from app.ml.model_loader import (
    get_feature_columns
)

# ==========================================
# CREATE DATAFRAME
# ==========================================

def create_dataframe(
    payload: dict[str, Any]
) -> pd.DataFrame:

    dataframe = pd.DataFrame(
        [payload]
    )

    return dataframe


# ==========================================
# ONE HOT ENCODING
# ==========================================

def encode_features(
    dataframe: pd.DataFrame
) -> pd.DataFrame:

    dataframe = pd.get_dummies(
        dataframe
    )

    return dataframe


# ==========================================
# LOAD TRAINING FEATURES
# ==========================================

FEATURE_COLUMNS = (
    get_feature_columns()
)

# ==========================================
# ALIGN FEATURES
# ==========================================

def align_features(
    dataframe: pd.DataFrame
) -> pd.DataFrame:

    dataframe = dataframe.copy()

    # Add missing columns
    for column in FEATURE_COLUMNS:

        if column not in dataframe.columns:

            dataframe[column] = 0

    # Remove extra columns
    dataframe = dataframe[
        [
            column
            for column in dataframe.columns
            if column in FEATURE_COLUMNS
        ]
    ]

    # Reorder columns
    dataframe = dataframe[
        FEATURE_COLUMNS
    ]

    return dataframe


# ==========================================
# CONVERT NUMERIC VALUES
# ==========================================

def convert_numeric(
    dataframe: pd.DataFrame
) -> pd.DataFrame:

    dataframe = dataframe.copy()

    dataframe = dataframe.fillna(0)

    dataframe = dataframe.astype(float)

    return dataframe

# ==========================================
# PREPROCESS INPUT
# ==========================================

def preprocess_input(
    payload: dict
) -> pd.DataFrame:

    dataframe = create_dataframe(
        payload
    )

    dataframe = encode_features(
        dataframe
    )

    dataframe = align_features(
        dataframe
    )

    dataframe = convert_numeric(
        dataframe
    )

    return dataframe


# ==========================================
# VALIDATION
# ==========================================

def validate_input(
    payload: dict
) -> bool:

    if not isinstance(
        payload,
        dict
    ):
        raise ValueError(
            "Prediction payload must be a dictionary."
        )

    if len(payload) == 0:
        raise ValueError(
            "Prediction payload cannot be empty."
        )

    return True


# ==========================================
# PUBLIC FUNCTION
# ==========================================

def prepare_features(
    payload: dict
) -> pd.DataFrame:

    validate_input(
        payload
    )

    return preprocess_input(
        payload
    )