from fastapi import APIRouter

from app.schemas.churn_schema import (
    ChurnPredictionRequest,
    ChurnPredictionResponse,
    PredictionHealthResponse,
)

from app.services.churn_service import ChurnService

router = APIRouter(
    prefix="/churn",
    tags=["Churn Prediction"],
)


# ==========================================
# CUSTOMER CHURN PREDICTION
# ==========================================

@router.post(
    "/predict",
    response_model=ChurnPredictionResponse,
)
def predict_customer_churn(
    request: ChurnPredictionRequest,
):
    return ChurnService.predict(request)


# ==========================================
# MODEL HEALTH
# ==========================================

@router.get(
    "/health",
    response_model=PredictionHealthResponse,
)
def model_health():
    return ChurnService.health()


# ==========================================
# SERVICE STATUS
# ==========================================

@router.get("/status")
def churn_service_status():
    return ChurnService.service_status()


# ==========================================
# PREDICTION SUMMARY
# ==========================================

@router.post("/predict/summary")
def predict_customer_summary(
    request: ChurnPredictionRequest,
):
    return ChurnService.prediction_summary(request)


# ==========================================
# API INFO
# ==========================================

@router.get("/info")
def churn_api_info():
    return {
        "module": "Customer Churn Prediction",
        "version": "1.0.0",
        "framework": "FastAPI",
        "model": "Logistic Regression",
        "status": "active",
    }


# ==========================================
# ROOT
# ==========================================

@router.get("/")
def churn_root():
    return {
        "message": "Customer Churn Prediction API",
        "version": "1.0.0",
        "status": "running",
    }


# ==========================================
# READINESS
# ==========================================

@router.get("/ready")
def churn_ready():
    health = ChurnService.health()

    return {
        "ready": True,
        "model_loaded": health["model_loaded"],
        "label_encoder_loaded": health["label_encoder_loaded"],
    }


# ==========================================
# LIVENESS
# ==========================================

@router.get("/live")
def churn_live():
    return {
        "alive": True,
        "service": "Customer Churn Prediction API",
    }