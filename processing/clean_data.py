
import polars as pl

# File paths
INPUT_FILE = "data/raw/developer_activity.csv"
OUTPUT_FILE = "data/processed/cleaned_activity.csv"


def clean_data():

    # Load raw dataset
    df = pl.read_csv(INPUT_FILE)

    print("Original Dataset:")
    print(df)

    # Remove duplicate records
    df = df.unique()

    # Remove records with missing values
    df = df.drop_nulls()

    # Convert columns into correct data types
    df = df.with_columns([
        pl.col("timestamp").str.to_datetime(
            format="%Y-%m-%d %H:%M:%S",
            strict=True
        ),
        pl.col("duration_minutes").cast(pl.Int64)
    ])

    # Sort records by developer and timestamp
    df = df.sort(["developer_id", "timestamp"])

    # Save cleaned dataset
    df.write_csv(OUTPUT_FILE)

    print("\nData cleaning completed!")
    print(f"Total cleaned records: {df.height}")
    print(f"Saved to: {OUTPUT_FILE}")


if __name__ == "__main__":
    clean_data()
