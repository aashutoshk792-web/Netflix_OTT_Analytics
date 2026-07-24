from app.core.exceptions import APIException
from app.core.logger import logger

from app.ml.predict import (
    predict_customer_churn,
    prediction_status,
)

from app.schemas.churn_schema import (
    ChurnPredictionRequest,
)


class ChurnService:

    # ==========================================
    # CUSTOMER CHURN PREDICTION
    # ==========================================

    @staticmethod
    def predict(
        request: ChurnPredictionRequest,
    ):

        try:

            logger.info(
                "Starting churn prediction."
            )

            payload = request.model_dump()

            result = predict_customer_churn(
                payload
            )

            logger.info(
                "Churn prediction completed successfully."
            )

            return result

        except Exception as error:

            logger.exception(
                "Churn prediction failed."
            )

            raise APIException(
                message="Unable to predict customer churn.",
                error_code="CHURN_PREDICTION_ERROR",
                details=str(error),
            )

    # ==========================================
    # MODEL HEALTH
    # ==========================================

    @staticmethod
    def health():

        return prediction_status()

    # ==========================================
    # PREDICTION SUMMARY
    # ==========================================

    @staticmethod
    def prediction_summary(
        request: ChurnPredictionRequest,
    ):

        result = ChurnService.predict(request)

        return {
            "status": "success",
            "message": "Customer churn prediction completed successfully.",
            "data": result,
        }

    # ==========================================
    # SERVICE STATUS
    # ==========================================

    @staticmethod
    def service_status():

        return {
            "service": "Customer Churn Prediction Service",
            "version": "1.0.0",
            "status": "running",
            "model": prediction_status(),
        }