
import csv
import os

# Project data directory
DATA_DIR = "data/raw"
FILE_PATH = os.path.join(DATA_DIR, "developer_activity.csv")

def extract_data():
    """Read raw developer activity data from CSV."""

    if not os.path.exists(FILE_PATH):
        print("Dataset not found!")
        return

    with open(FILE_PATH, mode="r", newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        records = list(reader)

    print(f"Successfully extracted {len(records)} records.")

    for record in records[:5]:
        print(record)

if __name__ == "__main__":
    extract_data()
