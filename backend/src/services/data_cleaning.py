
import pandas as pd
import numpy as np

EXCHANGE_RATES = {
    "INR": 1.0,
    "USD": 85.0,
    "AED": 23.15
}

def load_and_clean_data(file_path):
    df = pd.read_csv(file_path)

    original = df.copy()

    df.columns = df.columns.str.strip().str.lower()

    text_columns = [
        "job_no", "branch", "zone", "salesperson",
        "customer", "mode", "direction", "origin",
        "destination", "currency", "status"
    ]

    for col in text_columns:
        df[col] = df[col].astype("string").str.strip()

    for col in ["booking_date", "invoice_date", "payment_date"]:
        df[col] = pd.to_datetime(
            df[col], dayfirst=True, errors="coerce"
        )

    for col in ["revenue", "cost"]:
        df[col] = pd.to_numeric(df[col], errors="coerce")

    df["currency"] = df["currency"].str.upper()
    df["status"] = df["status"].str.strip().str.title()
    df["mode"] = df["mode"].str.strip().str.title()
    df["direction"] = df["direction"].str.strip().str.title()
    df["zone"] = df["zone"].str.strip().str.title()

    df = df.drop_duplicates(subset=["job_no"], keep="first")

    df["revenue"] = df["revenue"].fillna(0)
    df["cost"] = df["cost"].fillna(0)

    df["revenue_inr"] = (
        df["revenue"] * df["currency"].map(EXCHANGE_RATES)
    )

    df["cost_inr"] = (
        df["cost"] * df["currency"].map(EXCHANGE_RATES)
    )

    df["unknown_currency"] = df["revenue_inr"].isna() | df["cost_inr"].isna()

    df["gross_profit"] = df["revenue_inr"] - df["cost_inr"]

    df["gp_percent"] = np.where(
        df["revenue_inr"] != 0,
        (df["gross_profit"] / df["revenue_inr"]) * 100,
        0
    )

    df["invoice_to_payment_days"] = (
        df["payment_date"] - df["invoice_date"]
    ).dt.days

    df["invoice_age_days"] = (
        pd.Timestamp.now().normalize() - df["invoice_date"]
    ).dt.days

    df["month"] = df["booking_date"].dt.strftime("%Y-%m")

    df["missing_invoice"] = df["invoice_date"].isna()
    df["negative_margin"] = df["gross_profit"] < 0

    df["unpaid_over_60"] = (
        df["payment_date"].isna()
        & df["invoice_age_days"].gt(60)
    )

    df["delivered_without_invoice"] = (
        df["status"].eq("Delivered")
        & df["invoice_date"].isna()
    )

    df["valid_financial_record"] = (
        ~df["unknown_currency"]
        & df["revenue_inr"].notna()
        & df["cost_inr"].notna()
        & df["revenue_inr"].ge(0)
        & df["cost_inr"].ge(0)
    )

    return df, original
