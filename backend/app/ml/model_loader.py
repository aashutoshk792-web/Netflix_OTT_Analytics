from pathlib import Path

import joblib

# ==========================================
# PROJECT PATHS
# ==========================================

BASE_DIR = Path(__file__).resolve().parents[2]

MODEL_DIR = (
    BASE_DIR
    / "models"
    / "churn"
)

MODEL_PATH = (
    MODEL_DIR
    / "churn_model.joblib"
)

FEATURE_COLUMNS_PATH = (
    MODEL_DIR
    / "feature_columns.joblib"
)

LABEL_ENCODER_PATH = (
    MODEL_DIR
    / "label_encoder.joblib"
)

# ==========================================
# MODEL CACHE
# ==========================================

_model = None

_feature_columns = None

_label_encoder = None

# ==========================================
# LOAD MODEL
# ==========================================

def load_model():

    global _model

    if _model is None:

        if not MODEL_PATH.exists():

            raise FileNotFoundError(
                f"Model not found: {MODEL_PATH}"
            )

        _model = joblib.load(
            MODEL_PATH
        )

    return _model


# ==========================================
# LOAD FEATURE COLUMNS
# ==========================================

def load_feature_columns():

    global _feature_columns

    if _feature_columns is None:

        if not FEATURE_COLUMNS_PATH.exists():

            raise FileNotFoundError(
                f"Feature columns not found: {FEATURE_COLUMNS_PATH}"
            )

        _feature_columns = joblib.load(
            FEATURE_COLUMNS_PATH
        )

    return _feature_columns


# ==========================================
# LOAD LABEL ENCODER
# ==========================================

def load_label_encoder():

    global _label_encoder

    if _label_encoder is None:

        if not LABEL_ENCODER_PATH.exists():

            raise FileNotFoundError(
                f"Label encoder not found: {LABEL_ENCODER_PATH}"
            )

        _label_encoder = joblib.load(
            LABEL_ENCODER_PATH
        )

    return _label_encoder

# ==========================================
# INITIALIZE ALL ML OBJECTS
# ==========================================

def initialize_models():

    load_model()

    load_feature_columns()

    load_label_encoder()


# ==========================================
# PUBLIC GETTERS
# ==========================================

def get_model():

    return load_model()


def get_feature_columns():

    return load_feature_columns()


def get_label_encoder():

    return load_label_encoder()


# ==========================================
# HEALTH CHECK
# ==========================================

def model_status():

    return {

        "model_loaded": MODEL_PATH.exists(),

        "feature_columns_loaded":
            FEATURE_COLUMNS_PATH.exists(),

        "label_encoder_loaded":
            LABEL_ENCODER_PATH.exists()

    }


# ==========================================
# STARTUP INITIALIZATION
# ==========================================

initialize_models()