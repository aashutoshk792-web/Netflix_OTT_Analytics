import pandas as pd
import random

subscriptions = []

plans = {
    "Basic": 199,
    "Standard": 499,
    "Premium": 799
}

for i in range(1, 5001):

    plan = random.choice(
        ["Basic", "Standard", "Premium"]
    )

    subscriptions.append({

        "sub_id": i,
        "user_id": i,
        "plan": plan,
        "amount": plans[plan],
        "status": random.choice(
            ["Active", "Cancelled"]
        )

    })

df = pd.DataFrame(subscriptions)

df.to_csv(
    "data/subscriptions.csv",
    index=False
)

print("Subscriptions Data Created Successfully")
print(df.head())