from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from app.core.rate_limiter import limiter



from app.database.database import (
    engine,
    Base
)

# Models
from app.models.user_model import User
from app.models.content_model import Content
from app.models.subscription_model import Subscription
from app.models.viewing_history_model import ViewingHistory
from app.models.audit_log_model import AuditLog

# Routers
from app.api.users import router as users_router
from app.api.content import router as content_router
from app.api.subscriptions import router as subscriptions_router
from app.api.analytics import router as analytics_router
from app.api.auth import router as auth_router
from app.api.register import router as register_router
from app.api.recommendations import (
    router as recommendations_router
)
from app.api.audit_logs import (
    router as audit_logs_router
)
from app.api.viewing_history import (
    router as viewing_history_router
)

from app.api.churn import (
    router as churn_router
)

# Exception Handlers
from app.core.exceptions import (
    APIException,
    api_exception_handler,
    generic_exception_handler
)

# Middleware
from app.core.middleware import (
    RequestLoggingMiddleware
)

# Logger
from app.core.logger import logger

from fastapi import FastAPI, APIRouter

from prometheus_client import make_asgi_app


@asynccontextmanager
async def lifespan(app: FastAPI):

    logger.info(
        "Netflix OTT Analytics Starting..."
    )

    Base.metadata.create_all(
        bind=engine
    )

    yield

    logger.info(
        "Netflix OTT Analytics Shutdown..."
    )


app = FastAPI(
    title="Netflix OTT Analytics Platform",
    description="""
Enterprise Grade OTT Analytics Platform

Features:
- JWT Authentication
- RBAC Authorization
- User Analytics
- Content Analytics
- Subscription Analytics
- Revenue Analytics
- Recommendation Engine
- Audit Logging
- KPI Dashboard
- ML Customer Churn Prediction
""",
    version="3.0.0",
    lifespan=lifespan
)

app.state.limiter = limiter

# ==================================
# API VERSIONING
# ==================================

api_v1 = APIRouter(
    prefix="/api/v1"
)

# ==================================
# MIDDLEWARE
# ==================================

app.add_middleware(
    RequestLoggingMiddleware
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(
    GZipMiddleware,
    minimum_size=1000
)

# ==================================
# EXCEPTION HANDLERS
# ==================================

app.add_exception_handler(
    APIException,
    api_exception_handler
)

app.add_exception_handler(
    Exception,
    generic_exception_handler
)

# ==================================
# ROUTERS
# ==================================

# ==================================
# API V1 ROUTERS
# ==================================

api_v1.include_router(users_router)

api_v1.include_router(content_router)

api_v1.include_router(subscriptions_router)

api_v1.include_router(analytics_router)

api_v1.include_router(auth_router)

api_v1.include_router(register_router)

api_v1.include_router(
    recommendations_router
)

api_v1.include_router(
    audit_logs_router
)

api_v1.include_router(
    churn_router
)

api_v1.include_router(
    viewing_history_router
)

app.include_router(api_v1)

# ==================================
# ROOT
# ==================================

@app.get(
    "/",
    tags=["System"]
)
def home():

    return {
        "application":
            "Netflix OTT Analytics Platform",
        "version":
            "3.0.0",
        "status":
            "running",
        "environment":
            "development"
    }


# ==================================
# HEALTH CHECK
# ==================================

@app.get(
    "/health",
    tags=["System"]
)
def health_check():

    return {
        "status": "healthy",
        "database": "connected",
        "api": "running"
    }


# ==================================
# METRICS
# ==================================

@app.get(
    "/metrics",
    tags=["System"]
)
def metrics():

    return {
        "users": "available",
        "content": "available",
        "subscriptions": "available",
        "analytics": "available",
        "recommendations": "available",
        "audit_logs": "available"
    }


# ==================================
# VERSION
# ==================================

@app.get(
    "/version",
    tags=["System"]
)
def version():

    return {
        "application": "Netflix OTT Analytics Platform",
        "version": "3.0.0"
    }


# ==================================
# PROMETHEUS METRICS
# ==================================

metrics_app = make_asgi_app()

app.mount(
    "/prometheus",
    metrics_app
)