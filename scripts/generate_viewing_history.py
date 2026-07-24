import pandas as pd
import random
from faker import Faker

fake = Faker()

views = []

for i in range(1, 50001):

    views.append({

        "view_id": i,

        "user_id": random.randint(1, 5000),

        "content_id": random.randint(1, 500),

        "watch_date": fake.date_between(
            start_date="-1y",
            end_date="today"
        ),

        "watch_time": random.randint(5, 180),

        "completion_pct": random.randint(10, 100)

    })

df = pd.DataFrame(views)

df.to_csv(
    "data/viewing_history.csv",
    index=False
)

print("Viewing History Created Successfully")
print(df.head())