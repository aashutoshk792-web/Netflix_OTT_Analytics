"""
Enterprise Viewing History Generator

Netflix OTT Analytics Platform
Production Data Pipeline

Generates:
- User Watch History
- Watch Time
- Watch Percentage
- Device Information
- User Ratings
- Completion Status
"""

import logging
import random
from datetime import datetime, timedelta

import pandas as pd

from scripts.config import (
    VIEWING_HISTORY_CSV,
    TOTAL_VIEWING_HISTORY,
    TOTAL_USERS,
    TOTAL_CONTENT,
    DEVICES,
)

# ==========================================
# LOGGER
# ==========================================

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s"
)

logger = logging.getLogger(__name__)

# ==========================================
# CONSTANTS
# ==========================================

RATINGS = [
    1,
    2,
    3,
    4,
    5
]

WATCH_PERCENTAGE_MIN = 5

WATCH_PERCENTAGE_MAX = 100

WATCH_TIME_MIN = 5

WATCH_TIME_MAX = 180

COMPLETION_WEIGHTS = [
    75,   # Completed
    25    # Not Completed
]

# ==========================================
# HELPER FUNCTIONS
# ==========================================

def generate_watch_percentage():
    """
    Generate watch percentage.
    """

    return random.randint(
        WATCH_PERCENTAGE_MIN,
        WATCH_PERCENTAGE_MAX
    )


def generate_watch_time(
    watch_percentage: int
):
    """
    Generate realistic watch time.
    """

    total_duration = random.randint(
        WATCH_TIME_MIN,
        WATCH_TIME_MAX
    )

    return round(
        total_duration * (watch_percentage / 100),
        2
    )


def generate_rating(
    completed: bool
):
    """
    Generate user rating.
    """

    if completed:

        return random.choices(
            RATINGS,
            weights=[2, 5, 15, 35, 43],
            k=1
        )[0]

    return random.choices(
        RATINGS,
        weights=[20, 35, 30, 10, 5],
        k=1
    )[0]


# ==========================================
# VIEWING HISTORY GENERATOR
# ==========================================

def generate_viewing_history():

    logger.info(
        "Generating Viewing History..."
    )

    history = []

    for history_id in range(
        1,
        TOTAL_VIEWING_HISTORY + 1
    ):

        watch_percentage = (
            generate_watch_percentage()
        )

        completed = (
            watch_percentage >= 90
        )

        history.append({

            "history_id":
                history_id,

            "user_id":
                random.randint(
                    1,
                    TOTAL_USERS
                ),

            "content_id":
                random.randint(
                    1,
                    TOTAL_CONTENT
                ),

            "watch_time":
                generate_watch_time(
                    watch_percentage
                ),

            "rating":
                generate_rating(
                    completed
                ),

            "device":
                random.choice(
                    DEVICES
                ),

            "watch_percentage":
                watch_percentage,

            "completed":
                completed,

            "created_at":
                datetime.now(),

            "updated_at":
                datetime.now()

        })

    # ==========================================
    # DATAFRAME
    # ==========================================

    dataframe = pd.DataFrame(history)

    VIEWING_HISTORY_CSV.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    dataframe.to_csv(
        VIEWING_HISTORY_CSV,
        index=False
    )

    logger.info(
        "======================================"
    )

    logger.info(
        f"Viewing History Generated : {len(dataframe)}"
    )

    logger.info(
        f"Output File               : {VIEWING_HISTORY_CSV}"
    )

    logger.info(
        "======================================"
    )


# ==========================================
# MAIN
# ==========================================

def main():

    try:

        generate_viewing_history()

        logger.info(
            "Viewing History Dataset Generated Successfully."
        )

    except Exception as error:

        logger.exception(
            "Viewing History Generation Failed."
        )

        raise error


if __name__ == "__main__":

    main()