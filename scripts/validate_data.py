import pandas as pd

users = pd.read_csv("data/users.csv")
content = pd.read_csv("data/content.csv")
subscriptions = pd.read_csv("data/subscriptions.csv")
viewing = pd.read_csv("data/viewing_history.csv")

print("\nUsers Shape")
print(users.shape)

print("\nContent Shape")
print(content.shape)

print("\nSubscriptions Shape")
print(subscriptions.shape)

print("\nViewing History Shape")
print(viewing.shape)