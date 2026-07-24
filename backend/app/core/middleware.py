import time
import uuid

from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware
from prometheus_client import Counter, Histogram

from app.core.logger import logger


# ==========================================
# Prometheus Metrics
# ==========================================

REQUEST_COUNT = Counter(
    "http_requests_total",
    "Total HTTP Requests",
    ["method", "endpoint", "status"]
)

REQUEST_LATENCY = Histogram(
    "http_request_duration_seconds",
    "HTTP Request Duration",
    ["method", "endpoint"]
)


# ==========================================
# Request Logging Middleware
# ==========================================

class RequestLoggingMiddleware(BaseHTTPMiddleware):

    async def dispatch(
        self,
        request: Request,
        call_next
    ):

        request_id = str(uuid.uuid4())

        start_time = time.time()

        logger.info(
            f"REQUEST | "
            f"id={request_id} | "
            f"method={request.method} | "
            f"path={request.url.path} | "
            f"client={request.client.host}"
        )

        try:

            response = await call_next(request)

            process_time = round(
                time.time() - start_time,
                4
            )

            response.headers["X-Request-ID"] = request_id
            response.headers["X-Process-Time"] = str(process_time)

            logger.info(
                f"RESPONSE | "
                f"id={request_id} | "
                f"status={response.status_code} | "
                f"time={process_time}s"
            )

            # ==========================
            # Prometheus Metrics
            # ==========================

            REQUEST_COUNT.labels(
                method=request.method,
                endpoint=request.url.path,
                status=str(response.status_code)
            ).inc()

            REQUEST_LATENCY.labels(
                method=request.method,
                endpoint=request.url.path
            ).observe(process_time)

            return response

        except Exception as e:

            logger.exception(
                f"ERROR | "
                f"id={request_id} | "
                f"message={str(e)}"
            )

            raise e