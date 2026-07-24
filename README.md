# =====================================
# PROJECT
# =====================================

PROJECT_NAME=Netflix OTT Analytics Platform
PROJECT_VERSION=3.0.0
ENVIRONMENT=development

# =====================================
# DATABASE
# =====================================

MYSQL_USER=root
MYSQL_PASSWORD=Mysql@123
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_DATABASE=netflix_analytics

# =====================================
# JWT AUTHENTICATION
# =====================================

SECRET_KEY=netflix_ott_super_secret_key_2026_change_this
ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=60
REFRESH_TOKEN_EXPIRE_DAYS=7

# =====================================
# LOGGING
# =====================================

LOG_LEVEL=INFO

# =====================================
# API
# =====================================

API_V1_PREFIX=/api/v1