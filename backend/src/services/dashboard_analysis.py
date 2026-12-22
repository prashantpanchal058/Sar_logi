
import pandas as pd

def get_dashboard_data(df, filters=None):
    data = df.copy()
    filters = filters or {}

    filter_columns = {
        "month": "month",
        "zone": "zone",
        "branch": "branch",
        "salesperson": "salesperson",
        "mode": "mode",
        "direction": "direction"
    }

    for key, column in filter_columns.items():
        value = filters.get(key)

        if value and value != "All":
            data = data[data[column] == value]

    financial = data[data["valid_financial_record"]]

    revenue = financial["revenue_inr"].sum()
    cost = financial["cost_inr"].sum()
    gross_profit = revenue - cost

    paid_jobs = financial[
        financial["invoice_to_payment_days"].notna()
    ]

    average_payment_days = (
        paid_jobs["invoice_to_payment_days"].mean()
        if not paid_jobs.empty else 0
    )

    kpis = {
        "revenue": round(revenue, 2),
        "gross_profit": round(gross_profit, 2),
        "gp_percent": round(
            (gross_profit / revenue * 100) if revenue else 0, 2
        ),
        "total_jobs": int(data["job_no"].nunique()),
        "average_payment_days": round(average_payment_days, 2)
    }

    zone_data = (
        financial.groupby("zone")
        .agg(
            revenue=("revenue_inr", "sum"),
            gross_profit=("gross_profit", "sum"),
            jobs=("job_no", "nunique")
        )
        .reset_index()
        .to_dict("records")
    )

    branch_data = (
        financial.groupby(["zone", "branch"])
        .agg(
            revenue=("revenue_inr", "sum"),
            gross_profit=("gross_profit", "sum"),
            jobs=("job_no", "nunique")
        )
        .reset_index()
        .to_dict("records")
    )

    salesperson_data = (
        financial.groupby("salesperson")
        .agg(
            revenue=("revenue_inr", "sum"),
            gross_profit=("gross_profit", "sum"),
            jobs=("job_no", "nunique")
        )
        .reset_index()
        .sort_values("revenue", ascending=False)
        .to_dict("records")
    )

    exceptions = data[
        data["negative_margin"]
        | data["unpaid_over_60"]
        | data["delivered_without_invoice"]
    ].copy()

    exception_columns = [
        "job_no", "customer", "branch", "salesperson",
        "status", "revenue_inr", "cost_inr",
        "gross_profit", "negative_margin",
        "unpaid_over_60", "delivered_without_invoice"
    ]

    exceptions = exceptions[exception_columns].fillna(
        {"customer": "", "branch": "", "salesperson": ""}
    ).to_dict("records")

    return {
        "kpis": kpis,
        "zones": zone_data,
        "branches": branch_data,
        "salespersons": salesperson_data,
        "exceptions": exceptions
    }
