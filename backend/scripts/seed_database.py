"""
Enterprise Database Seeder

Netflix OTT Analytics Platform

Pipeline

1. Generate Users
2. Generate Content
3. Generate Subscriptions
4. Generate Viewing History
5. Load Everything Into MySQL
"""

import logging
import time

from generate_users import generate_users
from generate_content import generate_content
from generate_subscriptions import (
    generate_subscriptions
)
from generate_viewing_history import (
    generate_viewing_history
)
from load_data import load_all_data

# ==========================================
# LOGGER
# ==========================================

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s"
)

logger = logging.getLogger(__name__)

# ==========================================
# TIMER
# ==========================================

start_time = time.time()

# ==========================================
# DATABASE SEEDER
# ==========================================

def seed_database():

    try:

        logger.info(
            "========================================"
        )

        logger.info(
            "Netflix OTT Analytics Platform"
        )

        logger.info(
            "Enterprise Database Seeder Started"
        )

        logger.info(
            "========================================"
        )

        logger.info("Step 1/5 : Generating Users")
        generate_users()

        logger.info("Step 2/5 : Generating Content")
        generate_content()

        logger.info("Step 3/5 : Generating Subscriptions")
        generate_subscriptions()

        logger.info("Step 4/5 : Generating Viewing History")
        generate_viewing_history()

        logger.info("Step 5/5 : Loading Data Into Database")
        load_all_data()

        execution_time = round(
            time.time() - start_time,
            2
        )

        logger.info(
            "========================================"
        )

        logger.info(
            "Database Seeding Completed Successfully"
        )

        logger.info(
            f"Execution Time : {execution_time} seconds"
        )

        logger.info(
            "========================================"
        )

    except Exception as error:

        logger.exception(
            "Database Seeding Failed"
        )

        raise error


# ==========================================
# MAIN
# ==========================================

if __name__ == "__main__":

    seed_database()