from typing import Any

from app.ml.model_loader import (
    get_model,
    get_label_encoder
)

from app.ml.preprocessing import (
    prepare_features
)

# ==========================================
# LOAD ML OBJECTS
# ==========================================

MODEL = get_model()

LABEL_ENCODER = get_label_encoder()


# ==========================================
# PREPARE INPUT
# ==========================================

def prepare_prediction_input(
    payload: dict[str, Any]
):

    dataframe = prepare_features(
        payload
    )

    return dataframe


# ==========================================
# MODEL PREDICTION
# ==========================================

def predict(
    payload: dict[str, Any]
):

    dataframe = prepare_prediction_input(
        payload
    )

    prediction = MODEL.predict(
        dataframe
    )

    probability = MODEL.predict_proba(
        dataframe
    )[0]

    predicted_class = int(
        prediction[0]
    )

    predicted_label = LABEL_ENCODER.inverse_transform(
        [predicted_class]
    )[0]

    churn_probability = float(
        probability[1]
    )

    no_churn_probability = float(
        probability[0]
    )

    confidence = max(
        churn_probability,
        no_churn_probability
    )

    return {

        "prediction": predicted_label,

        "prediction_code": predicted_class,

        "confidence": round(
            confidence * 100,
            2
        ),

        "churn_probability": round(
            churn_probability * 100,
            2
        ),

        "no_churn_probability": round(
            no_churn_probability * 100,
            2
        )

    }

# ==========================================
# SAFE PREDICTION
# ==========================================

def predict_customer_churn(
    payload: dict[str, Any]
):

    try:

        return predict(
            payload
        )

    except Exception as error:

        raise RuntimeError(
            f"Prediction Failed : {error}"
        )


# ==========================================
# HEALTH CHECK
# ==========================================

def prediction_status():

    return {

        "status": "ready",

        "model_loaded": MODEL is not None,

        "label_encoder_loaded":
            LABEL_ENCODER is not None

    }


# ==========================================
# PUBLIC EXPORTS
# ==========================================

__all__ = [

    "predict_customer_churn",

    "prediction_status"

]