import logging
from logging.handlers import RotatingFileHandler
from pathlib import Path

# ==========================
# LOG DIRECTORY
# ==========================

LOG_DIR = Path("logs")
LOG_DIR.mkdir(
    parents=True,
    exist_ok=True
)

# ==========================
# LOG FORMAT
# ==========================

LOG_FORMAT = (
    "%(asctime)s | "
    "%(levelname)s | "
    "%(name)s | "
    "%(filename)s:%(lineno)d | "
    "%(message)s"
)

FORMATTER = logging.Formatter(
    LOG_FORMAT
)

# ==========================
# APP LOGGER
# ==========================

app_handler = RotatingFileHandler(
    LOG_DIR / "app.log",
    maxBytes=10 * 1024 * 1024,
    backupCount=10,
    encoding="utf-8"
)

app_handler.setFormatter(
    FORMATTER
)

# ==========================
# ERROR LOGGER
# ==========================

error_handler = RotatingFileHandler(
    LOG_DIR / "error.log",
    maxBytes=10 * 1024 * 1024,
    backupCount=10,
    encoding="utf-8"
)

error_handler.setLevel(
    logging.ERROR
)

error_handler.setFormatter(
    FORMATTER
)

# ==========================
# CONSOLE LOGGER
# ==========================

console_handler = logging.StreamHandler()

console_handler.setFormatter(
    FORMATTER
)

# ==========================
# MAIN LOGGER
# ==========================

logger = logging.getLogger(
    "netflix_ott_analytics"
)

logger.setLevel(
    logging.INFO
)

if not logger.handlers:

    logger.addHandler(
        app_handler
    )

    logger.addHandler(
        error_handler
    )

    logger.addHandler(
        console_handler
    )

    logger.propagate = False