import pandas as pd

df = pd.read_csv('data/synthetic_v2.csv')
print(f'Rows: {len(df)}')
print(f'Labels: {df["label"].value_counts().to_dict()}')
print(f'Bot types: {df["bot_type"].value_counts().to_dict()}')
print(f'Columns: {list(df.columns)}')
