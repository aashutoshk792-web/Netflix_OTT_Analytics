from pathlib import Path
import random

from faker import Faker

# ======================================================
# PROJECT PATHS
# ======================================================

PROJECT_ROOT = Path(__file__).resolve().parents[1]

DATA_DIR = PROJECT_ROOT / "data"

RAW_DATA_DIR = DATA_DIR / "raw"

PROCESSED_DATA_DIR = DATA_DIR / "processed"

SEED_DATA_DIR = DATA_DIR / "seeds"

# ======================================================
# OUTPUT FILES
# ======================================================

USERS_CSV = DATA_DIR / "users.csv"

CONTENT_CSV = DATA_DIR / "content.csv"

SUBSCRIPTIONS_CSV = DATA_DIR / "subscriptions.csv"

VIEWING_HISTORY_CSV = DATA_DIR / "viewing_history.csv"

# ======================================================
# DATASET SIZE
# ======================================================

TOTAL_USERS = 5000

TOTAL_CONTENT = 2000

TOTAL_SUBSCRIPTIONS = 5000

TOTAL_VIEWING_HISTORY = 50000

# ======================================================
# RANDOMNESS
# ======================================================

RANDOM_SEED = 42

random.seed(RANDOM_SEED)

fake = Faker()

Faker.seed(RANDOM_SEED)

# ======================================================
# OTT CONSTANTS
# ======================================================

COUNTRIES = [
    "India",
    "USA",
    "UK",
    "Canada",
    "Australia",
    "Germany",
    "France",
    "Japan",
]

GENRES = [
    "Action",
    "Drama",
    "Comedy",
    "Crime",
    "Sci-Fi",
    "Romance",
    "Thriller",
    "Horror",
    "Documentary",
    "Adventure",
]

CONTENT_TYPES = [
    "Movie",
    "Series",
]

LANGUAGES = [
    "English",
    "Hindi",
    "Spanish",
    "French",
]

MATURITY_RATINGS = [
    "U",
    "U/A 13+",
    "U/A 16+",
    "A",
]

SUBSCRIPTION_PLANS = [
    ("Basic", 199),
    ("Standard", 499),
    ("Premium", 799),
]

PAYMENT_METHODS = [
    "UPI",
    "Credit Card",
    "Debit Card",
    "Net Banking",
    "PayPal",
]

BILLING_CYCLES = [
    "Monthly",
    "Quarterly",
    "Yearly",
]

DEVICES = [
    "Android",
    "iPhone",
    "Smart TV",
    "Web",
    "Tablet",
]