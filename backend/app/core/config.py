from pathlib import Path

from pydantic_settings import (
    BaseSettings,
    SettingsConfigDict
)


# ==========================================
# PROJECT ROOT DIRECTORY
# ==========================================

BASE_DIR = (
    Path(__file__)
    .resolve()
    .parent
    .parent
    .parent
)


# ==========================================
# APPLICATION SETTINGS
# ==========================================

class Settings(BaseSettings):

    # ======================================
    # PROJECT
    # ======================================

    PROJECT_NAME: str = (
        "Netflix OTT Analytics Platform"
    )

    PROJECT_VERSION: str = (
        "3.0.0"
    )

    ENVIRONMENT: str = (
        "development"
    )

    # ======================================
    # DATABASE
    # ======================================

    MYSQL_USER: str

    MYSQL_PASSWORD: str

    MYSQL_HOST: str

    MYSQL_PORT: int

    MYSQL_DATABASE: str

    # ======================================
    # REDIS
    # ======================================

    REDIS_HOST: str = "localhost"

    REDIS_PORT: int = 6379

    REDIS_DB: int = 0

    REDIS_CACHE_EXPIRE: int = 300

    # ======================================
    # JWT AUTHENTICATION
    # ======================================

    SECRET_KEY: str

    ALGORITHM: str = (
        "HS256"
    )

    ACCESS_TOKEN_EXPIRE_MINUTES: int = (
        60
    )

    REFRESH_TOKEN_EXPIRE_DAYS: int = (
        7
    )

    # ======================================
    # LOGGING
    # ======================================

    LOG_LEVEL: str = (
        "INFO"
    )

    # ======================================
    # API
    # ======================================

    API_V1_PREFIX: str = (
        "/api/v1"
    )

    # ======================================
    # ENV CONFIG
    # ======================================

    model_config = (
        SettingsConfigDict(
            env_file=BASE_DIR / ".env",
            extra="ignore"
        )
    )


# ==========================================
# SETTINGS INSTANCE
# ==========================================

settings = Settings()