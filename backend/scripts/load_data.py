"""
Enterprise Data Loader

Netflix OTT Analytics Platform

Loads:
- Users
- Content
- Subscriptions
- Viewing History

Features
--------
- Bulk Insert
- Transaction Management
- Rollback
- Logging
- Production Ready
"""

import logging

import pandas as pd

from sqlalchemy.orm import Session

from app.database.database import SessionLocal

from app.models.user_model import User
from app.models.content_model import Content
from app.models.subscription_model import Subscription
from app.models.viewing_history_model import ViewingHistory

from scripts.config import (
    USERS_CSV,
    CONTENT_CSV,
    SUBSCRIPTIONS_CSV,
    VIEWING_HISTORY_CSV,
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
# DATABASE
# ==========================================

db: Session = SessionLocal()

# ==========================================
# CSV LOADER
# ==========================================

def load_csv(file_path):

    logger.info(
        f"Loading {file_path.name}"
    )

    return pd.read_csv(file_path)

# ==========================================
# USERS
# ==========================================

def load_users():

    dataframe = load_csv(
        USERS_CSV
    )

    users = []

    for _, row in dataframe.iterrows():

        users.append(

            User(

                user_id=row["user_id"],

                name=row["name"],

                email=row["email"],

                hashed_password=row["hashed_password"],

                role=row["role"],

                is_active=row["is_active"],

                age=row["age"],

                gender=row["gender"],

                country=row["country"],

                signup_date=row["signup_date"],

                created_at=row["created_at"],

                updated_at=row["updated_at"]

            )

        )

    db.bulk_save_objects(users)

    db.commit()

    logger.info(
        f"Users Loaded : {len(users)}"
    )


# ==========================================
# CONTENT
# ==========================================

def load_content():

    dataframe = load_csv(
        CONTENT_CSV
    )

    contents = []

    for _, row in dataframe.iterrows():

        contents.append(

            Content(

                content_id=row["content_id"],

                title=row["title"],

                description=row["description"],

                genre=row["genre"],

                content_type=row["content_type"],

                duration=row["duration"],

                language=row["language"],

                release_date=row["release_date"],

                maturity_rating=row["maturity_rating"],

                thumbnail_url=row["thumbnail_url"],

                banner_url=row["banner_url"],

                is_active=row["is_active"],

                created_at=row["created_at"],

                updated_at=row["updated_at"]

            )

        )

    db.bulk_save_objects(contents)

    db.commit()

    logger.info(
        f"Content Loaded : {len(contents)}"
    )

# ==========================================
# SUBSCRIPTIONS
# ==========================================

def load_subscriptions():

    dataframe = load_csv(
        SUBSCRIPTIONS_CSV
    )

    subscriptions = []

    for _, row in dataframe.iterrows():

        subscriptions.append(

            Subscription(

                sub_id=row["sub_id"],

                user_id=row["user_id"],

                plan=row["plan"],

                amount=row["amount"],

                status=row["status"],

                payment_method=row["payment_method"],

                billing_cycle=row["billing_cycle"],

                start_date=row["start_date"],

                end_date=row["end_date"],

                auto_renew=row["auto_renew"],

                created_at=row["created_at"],

                updated_at=row["updated_at"]

            )

        )

    db.bulk_save_objects(subscriptions)

    db.commit()

    logger.info(
        f"Subscriptions Loaded : {len(subscriptions)}"
    )


# ==========================================
# VIEWING HISTORY
# ==========================================

def load_viewing_history():

    dataframe = load_csv(
        VIEWING_HISTORY_CSV
    )

    history = []

    for _, row in dataframe.iterrows():

        history.append(

            ViewingHistory(

                history_id=row["history_id"],

                user_id=row["user_id"],

                content_id=row["content_id"],

                watch_time=row["watch_time"],

                rating=row["rating"],

                device=row["device"],

                watch_percentage=row["watch_percentage"],

                completed=row["completed"],

                created_at=row["created_at"],

                updated_at=row["updated_at"]

            )

        )

    db.bulk_save_objects(history)

    db.commit()

    logger.info(
        f"Viewing History Loaded : {len(history)}"
    )


# ==========================================
# LOAD ALL DATA
# ==========================================

def load_all_data():

    try:

        logger.info(
            "Starting Enterprise Data Load..."
        )

        db.query(ViewingHistory).delete()
        db.query(Subscription).delete()
        db.query(Content).delete()
        db.query(User).delete()
        db.commit()

        load_users()

        load_content()

        load_subscriptions()

        load_viewing_history()

        logger.info(
            "======================================"
        )

        logger.info(
            "Database Loaded Successfully."
        )

        logger.info(
            "======================================"
        )

    except Exception as error:

        db.rollback()

        logger.exception(
            "Data Loading Failed."
        )

        raise error

    finally:

        db.close()


# ==========================================
# MAIN
# ==========================================

if __name__ == "__main__":

    load_all_data()