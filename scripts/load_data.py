import pandas as pd
from sqlalchemy import create_engine

# MySQL Connection

engine = create_engine(
    "mysql+pymysql://root:MYsql%40123@localhost/netflix_analytics"
)

# Read CSV Files

users = pd.read_csv("data/users.csv")

content = pd.read_csv("data/content.csv")

subscriptions = pd.read_csv("data/subscriptions.csv")

viewing_history = pd.read_csv(
    "data/viewing_history.csv"
)

# Load Into MySQL

users.to_sql(
    "users",
    engine,
    if_exists="replace",
    index=False
)

content.to_sql(
    "content",
    engine,
    if_exists="replace",
    index=False
)

subscriptions.to_sql(
    "subscriptions",
    engine,
    if_exists="replace",
    index=False
)

viewing_history.to_sql(
    "viewing_history",
    engine,
    if_exists="replace",
    index=False
)

print("Data Loaded Successfully")