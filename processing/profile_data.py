
import polars as pl
from pathlib import Path

# File paths
INPUT_FILE = Path("data/raw/developer_activity.csv")
OUTPUT_DIR = Path("data/processed")
REPORT_FILE = OUTPUT_DIR / "data_profile.txt"


def profile_data():

    # Check whether dataset exists
    if not INPUT_FILE.exists():
        raise FileNotFoundError(f"Dataset not found: {INPUT_FILE}")

    # Load raw dataset
    df = pl.read_csv(INPUT_FILE)

    print("\n========== DEVELOPER ACTIVITY DATA PROFILE ==========")

    # Basic dataset information
    total_records = df.height
    total_columns = df.width

    print(f"\nTotal Records       : {total_records}")
    print(f"Total Columns       : {total_columns}")

    # Unique developers
    unique_developers = (
        df["developer_id"].n_unique()
    )

    print(f"Unique Developers   : {unique_developers}")

    # Missing values
    missing_values = df.null_count().row(0)
    total_missing = sum(missing_values)

    print(f"Missing Values      : {total_missing}")

    # Duplicate records
    duplicate_count = total_records - df.unique().height

    print(f"Duplicate Records   : {duplicate_count}")

    # Activity distribution
    print("\n--- Activity Distribution ---")

    activity_distribution = (
        df.group_by("event_type")
        .agg(pl.len().alias("count"))
        .sort("event_type")
    )

    print(activity_distribution)

    # Total activity duration
    duration_df = df.with_columns(
        pl.col("duration_minutes").cast(pl.Int64, strict=False)
    )

    total_duration = duration_df["duration_minutes"].sum()

    print(f"\nTotal Activity Duration: {total_duration} minutes")

    # Timestamp analysis
    timestamp_df = df.with_columns(
        pl.col("timestamp").str.to_datetime(
            format="%Y-%m-%d %H:%M:%S",
            strict=False
        ).alias("parsed_timestamp")
    )

    earliest_timestamp = timestamp_df["parsed_timestamp"].min()
    latest_timestamp = timestamp_df["parsed_timestamp"].max()

    print(f"Earliest Activity    : {earliest_timestamp}")
    print(f"Latest Activity      : {latest_timestamp}")

    # Generate profiling report
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    report = f"""
COGNISTREAM - DEVELOPER ACTIVITY DATA PROFILE

Total Records: {total_records}
Total Columns: {total_columns}
Unique Developers: {unique_developers}
Missing Values: {total_missing}
Duplicate Records: {duplicate_count}
Total Activity Duration: {total_duration} minutes

Earliest Activity: {earliest_timestamp}
Latest Activity: {latest_timestamp}

Activity Distribution:
{activity_distribution}
"""

    REPORT_FILE.write_text(report, encoding="utf-8")

    print("\nData profiling completed successfully!")
    print(f"Report saved to: {REPORT_FILE}")


if __name__ == "__main__":
    profile_data()
