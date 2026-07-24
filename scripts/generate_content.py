import pandas as pd
import random

genres = [
    "Action",
    "Comedy",
    "Drama",
    "Crime",
    "Sci-Fi",
    "Horror",
    "Romance",
    "Thriller"
]

content = []

for i in range(1, 501):

    content.append({

        "content_id": i,
        "title": f"Show_{i}",
        "genre": random.choice(genres),
        "duration": random.randint(60, 180)

    })

df = pd.DataFrame(content)

df.to_csv(
    "data/content.csv",
    index=False
)

print("Content Data Created Successfully")
print(df.head())