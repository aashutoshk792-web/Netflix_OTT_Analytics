"""
Enterprise Content Data Generator

Netflix OTT Analytics Platform
Production Data Pipeline

Generates:
- Movies
- Series
- Genres
- Languages
- Release Dates
- Thumbnails
- Banner URLs
"""

import logging
import random
from datetime import datetime

import pandas as pd

from scripts.config import (
    fake,
    CONTENT_CSV,
    TOTAL_CONTENT,
    GENRES,
    CONTENT_TYPES,
    LANGUAGES,
    MATURITY_RATINGS,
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

STREAMING_COMPANIES = [
    "Netflix",
    "Prime Video",
    "Disney+",
    "HBO Max",
    "Apple TV+"
]

DESCRIPTION_SENTENCES = [
    3,
    4,
    5,
    6
]

THUMBNAIL_BASE_URL = (
    "https://picsum.photos/400/600"
)

BANNER_BASE_URL = (
    "https://picsum.photos/1280/720"
)

# ==========================================
# HELPER FUNCTIONS
# ==========================================

def generate_title(content_id: int) -> str:
    """
    Generate realistic OTT title.
    """

    adjective = random.choice([
        "Dark",
        "Hidden",
        "Lost",
        "Silent",
        "Broken",
        "Final",
        "Last",
        "Golden",
        "Secret",
        "Infinite"
    ])

    noun = random.choice([
        "Empire",
        "Journey",
        "Mission",
        "Dream",
        "Shadow",
        "Hunter",
        "Legend",
        "War",
        "Code",
        "Story"
    ])

    return f"{adjective} {noun} {content_id}"


def generate_description() -> str:
    """
    Generate fake description.
    """

    return fake.paragraph(
        nb_sentences=random.choice(
            DESCRIPTION_SENTENCES
        )
    )


def random_release_date():

    return fake.date_between(
        start_date="-15y",
        end_date="today"
    )


# ==========================================
# CONTENT GENERATOR
# ==========================================

def generate_content():

    logger.info(
        "Generating OTT Content..."
    )

    contents = []

    for content_id in range(
        1,
        TOTAL_CONTENT + 1
    ):

        genre = random.choice(GENRES)

        content_type = random.choice(
            CONTENT_TYPES
        )

        title = generate_title(
            content_id
        )

        release_date = (
            random_release_date()
        )

        contents.append({

            "content_id":
                content_id,

            "title":
                title,

            "description":
                generate_description(),

            "genre":
                genre,

            "content_type":
                content_type,

            "duration":
                random.randint(
                    60,
                    180
                ),

            "language":
                random.choice(
                    LANGUAGES
                ),

            "release_date":
                release_date,

            "maturity_rating":
                random.choice(
                    MATURITY_RATINGS
                ),

            "thumbnail_url":
                f"{THUMBNAIL_BASE_URL}?random={content_id}",

            "banner_url":
                f"{BANNER_BASE_URL}?random={content_id}",

            "is_active":
                random.choices(
                    [True, False],
                    weights=[98, 2]
                )[0],

            "created_at":
                datetime.now(),

            "updated_at":
                datetime.now()

        })

    # ==========================================
    # DATAFRAME
    # ==========================================

    dataframe = pd.DataFrame(contents)

    CONTENT_CSV.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    dataframe.to_csv(
        CONTENT_CSV,
        index=False
    )

    logger.info(
        "======================================"
    )

    logger.info(
        f"Content Generated : {len(dataframe)}"
    )

    logger.info(
        f"Output File       : {CONTENT_CSV}"
    )

    logger.info(
        "======================================"
    )


# ==========================================
# MAIN
# ==========================================

def main():

    try:

        generate_content()

        logger.info(
            "Content Dataset Generated Successfully."
        )

    except Exception as error:

        logger.exception(
            "Content Generation Failed."
        )

        raise error


if __name__ == "__main__":

    main()