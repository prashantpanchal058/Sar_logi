
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.services.data_cleaning import load_and_clean_data
from src.routes.dashboard import router as dashboard_router
from pathlib import Path

app = FastAPI(title="SAR Logistics Dashboard")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

BASE_DIR = Path(__file__).resolve().parent
CSV_PATH = BASE_DIR / "data" / "shipments.csv"

@app.on_event("startup")
def load_data():
    df, original = load_and_clean_data(CSV_PATH)
    app.state.shipments = df
    app.state.original_shipments = original

app.include_router(dashboard_router, prefix="/api")

@app.get("/")
def home():
    return {"message": "SAR Logistics API is running"}

@app.get("/api/data-quality")
def data_quality():
    df = app.state.shipments
    original = app.state.original_shipments

    valid = df[df["valid_financial_record"]]

    before_revenue = (
        original["revenue"] * original["currency"].map(
            {"INR": 1.0, "USD": 85.0, "AED": 23.15}
        )
    ).sum()

    before_cost = (
        original["cost"] * original["currency"].map(
            {"INR": 1.0, "USD": 85.0, "AED": 23.15}
        )
    ).sum()

    after_revenue = valid["revenue_inr"].sum()
    after_gp = valid["gross_profit"].sum()

    return {
        "total_rows": len(original),
        "cleaned_rows": len(df),
        "duplicate_job_numbers": int(
            original["job_no"].duplicated().sum()
        ),
        "missing_invoice_dates": int(df["invoice_date"].isna().sum()),
        "missing_payment_dates": int(df["payment_date"].isna().sum()),
        "unknown_currency_rows": int(df["unknown_currency"].sum()),
        "negative_margin_rows": int(df["negative_margin"].sum()),
        "unpaid_over_60_rows": int(df["unpaid_over_60"].sum()),
        "delivered_without_invoice_rows": int(
            df["delivered_without_invoice"].sum()
        ),
        "before_revenue": round(before_revenue, 2),
        "before_gp": round(before_revenue - before_cost, 2),
        "after_revenue": round(after_revenue, 2),
        "after_gp": round(after_gp, 2)
    }

@app.get("/api/data-quality/issues")
def data_quality_issues():
    df = app.state.shipments

    issues = df[
        df["negative_margin"]
        | df["unpaid_over_60"]
        | df["delivered_without_invoice"]
        | df["unknown_currency"]
    ]

    return issues.fillna("").to_dict("records")
