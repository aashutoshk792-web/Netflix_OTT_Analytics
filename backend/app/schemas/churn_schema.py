from pydantic import BaseModel, Field


# ==========================================
# CHURN PREDICTION REQUEST
# ==========================================

class ChurnPredictionRequest(BaseModel):

    gender: str = Field(..., example="Male")

    SeniorCitizen: int = Field(..., example=0)

    Partner: str = Field(..., example="Yes")

    Dependents: str = Field(..., example="No")

    tenure: int = Field(..., example=24)

    PhoneService: str = Field(..., example="Yes")

    MultipleLines: str = Field(..., example="No")

    InternetService: str = Field(
        ...,
        example="Fiber optic"
    )

    OnlineSecurity: str = Field(
        ...,
        example="Yes"
    )

    OnlineBackup: str = Field(
        ...,
        example="No"
    )

    DeviceProtection: str = Field(
        ...,
        example="Yes"
    )

    TechSupport: str = Field(
        ...,
        example="No"
    )

    StreamingTV: str = Field(
        ...,
        example="Yes"
    )

    StreamingMovies: str = Field(
        ...,
        example="Yes"
    )

    Contract: str = Field(
        ...,
        example="Two year"
    )

    PaperlessBilling: str = Field(
        ...,
        example="Yes"
    )

    PaymentMethod: str = Field(
        ...,
        example="Electronic check"
    )

    MonthlyCharges: float = Field(
        ...,
        example=79.85
    )

    TotalCharges: float = Field(
        ...,
        example=1842.50
    )

# ==========================================
# CHURN PREDICTION RESPONSE
# ==========================================

class ChurnPredictionResponse(BaseModel):

    prediction: str = Field(
        ...,
        example="Yes"
    )

    prediction_code: int = Field(
        ...,
        example=1
    )

    confidence: float = Field(
        ...,
        example=87.52
    )

    churn_probability: float = Field(
        ...,
        example=87.52
    )

    no_churn_probability: float = Field(
        ...,
        example=12.48
    )


# ==========================================
# HEALTH RESPONSE
# ==========================================

class PredictionHealthResponse(BaseModel):

    status: str = Field(
        ...,
        example="ready"
    )

    model_loaded: bool = Field(
        ...,
        example=True
    )

    label_encoder_loaded: bool = Field(
        ...,
        example=True
    )