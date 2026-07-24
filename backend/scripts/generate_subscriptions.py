"""
Enterprise Subscription Data Generator

Netflix OTT Analytics Platform
Production Data Pipeline

Generates:
- Subscription Plans
- Payment Methods
- Billing Cycles
- Start & End Dates
- Revenue Data
- Active / Cancelled Users
"""

import logging
import random
from datetime import datetime, timedelta

import pandas as pd

from scripts.config import (
    SUBSCRIPTIONS_CSV,
    TOTAL_SUBSCRIPTIONS,
    TOTAL_USERS,
    SUBSCRIPTION_PLANS,
    PAYMENT_METHODS,
    BILLING_CYCLES,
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

SUBSCRIPTION_STATUS = [
    "Active",
    "Cancelled",
    "Expired"
]

AUTO_RENEW_OPTIONS = [
    True,
    False
]

STATUS_WEIGHTS = [
    80,   # Active
    15,   # Cancelled
    5     # Expired
]

AUTO_RENEW_WEIGHTS = [
    85,
    15
]

PLAN_PRICE = {
    "Basic": 199,
    "Standard": 499,
    "Premium": 799
}

# ==========================================
# HELPER FUNCTIONS
# ==========================================

def generate_start_date():
    """
    Generate random subscription start date.
    """

    start = datetime(2023, 1, 1)

    end = datetime.now()

    random_days = random.randint(
        0,
        (end - start).days
    )

    return start + timedelta(days=random_days)


def generate_end_date(
    start_date: datetime,
    billing_cycle: str
):
    """
    Generate subscription end date.
    """

    if billing_cycle == "Monthly":
        return start_date + timedelta(days=30)

    if billing_cycle == "Quarterly":
        return start_date + timedelta(days=90)

    return start_date + timedelta(days=365)


def generate_subscription():

    plan = random.choice(
        list(PLAN_PRICE.keys())
    )

    amount = PLAN_PRICE[plan]

    billing_cycle = random.choice(
        BILLING_CYCLES
    )

    payment_method = random.choice(
        PAYMENT_METHODS
    )

    status = random.choices(
        SUBSCRIPTION_STATUS,
        weights=STATUS_WEIGHTS,
        k=1
    )[0]

    auto_renew = random.choices(
        AUTO_RENEW_OPTIONS,
        weights=AUTO_RENEW_WEIGHTS,
        k=1
    )[0]

    start_date = generate_start_date()

    end_date = generate_end_date(
        start_date,
        billing_cycle
    )

    return {
        "plan": plan,
        "amount": amount,
        "billing_cycle": billing_cycle,
        "payment_method": payment_method,
        "status": status,
        "auto_renew": auto_renew,
        "start_date": start_date.date(),
        "end_date": end_date.date()
    }


# ==========================================
# SUBSCRIPTION GENERATOR
# ==========================================

def generate_subscriptions():

    logger.info(
        "Generating Subscription Dataset..."
    )

    subscriptions = []

    for sub_id in range(
        1,
        TOTAL_SUBSCRIPTIONS + 1
    ):

        subscription = generate_subscription()

        subscriptions.append({

            "sub_id":
                sub_id,

            "user_id":
                random.randint(
                    1,
                    TOTAL_USERS
                ),

            **subscription,

            "created_at":
                datetime.now(),

            "updated_at":
                datetime.now()

        })

    # ==========================================
    # DATAFRAME
    # ==========================================

    dataframe = pd.DataFrame(subscriptions)

    SUBSCRIPTIONS_CSV.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    dataframe.to_csv(
        SUBSCRIPTIONS_CSV,
        index=False
    )

    logger.info(
        "======================================"
    )

    logger.info(
        f"Subscriptions Generated : {len(dataframe)}"
    )

    logger.info(
        f"Output File             : {SUBSCRIPTIONS_CSV}"
    )

    logger.info(
        "======================================"
    )


# ==========================================
# MAIN
# ==========================================

def main():

    try:

        generate_subscriptions()

        logger.info(
            "Subscription Dataset Generated Successfully."
        )

    except Exception as error:

        logger.exception(
            "Subscription Generation Failed."
        )

        raise error


if __name__ == "__main__":

    main()