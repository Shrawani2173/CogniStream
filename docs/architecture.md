# CogniStream – System Architecture

## 1. Project Overview
CogniStream analyzes developer activity patterns to identify workflow efficiency, interruptions and focus-related indicators.

## 2. System Architecture

Developer Activity Data
        ↓
Data Collection (Python)
        ↓
Data Processing (Polars)
        ↓
Workflow Orchestration (Apache Airflow)
        ↓
Database (ClickHouse)
        ↓
Analytics and Metrics
        ↓
Interactive Dashboard (React + Tremor.js)

## 3. Technology Responsibilities

| Technology | Responsibility |
|---|---|
| Python | Data collection and processing |
| Polars | Data cleaning and transformation |
| Apache Airflow | Workflow scheduling |
| ClickHouse | Data storage and queries |
| React | Dashboard interface |
| Tremor.js | Data visualization |

## 4. Main Modules
- Data Ingestion
- Data Processing
- Database Management
- Analytics
- Dashboard
- Testing

## 5. Data Sources
Initially, simulated developer activity data will be used for development and testing.

## 6. Expected Output
An interactive dashboard displaying developer activity trends, interruption patterns and defined flow-state indicators.

## 7. Data Interpretation
Cognitive load and focus are not directly measured. The project will use clearly defined activity-based proxy indicators and avoid presenting them as direct measurements of mental state.