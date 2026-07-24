"""
Enterprise User Data Generator

Optimized version:
- Password is hashed only once and reused for all generated users.
"""

import logging
import random
from datetime import datetime, timedelta

import pandas as pd

from app.core.security import hash_password
from scripts.config import fake, USERS_CSV, TOTAL_USERS, COUNTRIES

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s"
)
logger = logging.getLogger(__name__)

DEFAULT_PASSWORD = "Password@123"

ROLES = ["USER", "ADMIN"]
GENDERS = ["Male", "Female"]
EMAIL_DOMAINS = [
    "gmail.com",
    "outlook.com",
    "yahoo.com",
    "netflix.com"
]

used_emails = set()


def generate_unique_email(name: str) -> str:
    while True:
        username = (
            name.lower()
            .replace(" ", ".")
            .replace("'", "")
            .replace("-", ".")
        )
        username = f"{username}{random.randint(1000,9999)}"
        email = f"{username}@{random.choice(EMAIL_DOMAINS)}"
        if email not in used_emails:
            used_emails.add(email)
            return email


def generate_signup_date():
    start_date = datetime(2023, 1, 1)
    end_date = datetime.now()
    return (
        start_date +
        timedelta(days=random.randint(0, (end_date - start_date).days))
    ).date()


def generate_users():
    logger.info("Generating Users...")

    users = []

    # IMPORTANT OPTIMIZATION:
    hashed_default_password = hash_password(DEFAULT_PASSWORD)

    for user_id in range(1, TOTAL_USERS + 1):
        name = fake.name()
        signup_date = generate_signup_date()

        users.append({
            "user_id": user_id,
            "name": name,
            "email": generate_unique_email(name),
            "hashed_password": hashed_default_password,
            "role": random.choices(ROLES, weights=[98, 2])[0],
            "is_active": random.choices([True, False], weights=[95, 5])[0],
            "age": random.randint(18, 65),
            "gender": random.choice(GENDERS),
            "country": random.choice(COUNTRIES),
            "signup_date": signup_date,
            "created_at": signup_date,
            "updated_at": datetime.now(),
        })

    dataframe = pd.DataFrame(users)
    USERS_CSV.parent.mkdir(parents=True, exist_ok=True)
    dataframe.to_csv(USERS_CSV, index=False)

    logger.info("=" * 38)
    logger.info(f"Users Generated : {len(dataframe)}")
    logger.info(f"Output File     : {USERS_CSV}")
    logger.info("=" * 38)


def main():
    generate_users()
    logger.info("User Dataset Generated Successfully.")


if __name__ == "__main__":
    main()
