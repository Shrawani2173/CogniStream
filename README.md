# CogniStream
### Developer Flow-State & Cognitive Load Analytics

## Project Overview
CogniStream is a data analytics project designed to analyze developer activity patterns and identify indicators related to focus, interruptions, and workflow efficiency.

The project aims to transform activity data into meaningful insights through data processing, analytics, and interactive dashboards.

## Objectives
- Collect and organize developer activity data.
- Clean and validate raw datasets.
- Analyze workflow patterns and interruptions.
- Calculate flow-state indicators using transparent, defined metrics.
- Visualize insights through interactive dashboards.

## Technology Stack
- **Programming:** Python
- **Data Processing:** Polars
- **Database:** ClickHouse
- **Workflow Orchestration:** Apache Airflow
- **Dashboard:** React and Tremor.js
- **Version Control:** Git and GitHub

## Project Architecture
Data Collection → Data Processing → ClickHouse → Analytics → Dashboard

## Repository Structure
- `data/` – Raw and processed datasets.
- `ingestion/` – Data extraction scripts.
- `processing/` – Data cleaning and transformation.
- `database/` – Database schema and queries.
- `analytics/` – Analytical metrics and calculations.
- `dags/` – Airflow workflows.
- `dashboard/` – Dashboard application (to be added).
- `docs/` – Project documentation.
- `tests/` – Testing files.

## Team
- Member 1: Data Engineering, Analytics and Project Coordination.
- Member 2: Dashboard Development.

## Project Status
Initial project structure and documentation setup.