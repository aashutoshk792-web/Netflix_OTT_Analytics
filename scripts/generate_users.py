from faker import Faker
import pandas as pd
import random

fake = Faker()

users = []

for i in range(1, 5001):

    users.append({

        "user_id": i,
        "name": fake.name(),
        "age": random.randint(18, 60),
        "gender": random.choice(["M", "F"]),
        "country": random.choice(
            ["India", "USA", "UK", "Canada"]
        ),
        "signup_date": fake.date_between(
            start_date="-2y",
            end_date="today"
        )

    })

df = pd.DataFrame(users)

df.to_csv(
    "data/users.csv",
    index=False
)

print("Users Data Created Successfully")
print(df.head())
