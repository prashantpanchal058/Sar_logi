
from fastapi import APIRouter, Request
# from src.services.dashboard_analysis import get_dashboard_data
from src.services.dashboard_analysis import get_dashboard_data

router = APIRouter()

@router.get("/dashboard")
def dashboard(request: Request):
    df = request.app.state.shipments

    filters = {
        "month": request.query_params.get("month"),
        "zone": request.query_params.get("zone"),
        "branch": request.query_params.get("branch"),
        "salesperson": request.query_params.get("salesperson"),
        "mode": request.query_params.get("mode"),
        "direction": request.query_params.get("direction")
    }

    return get_dashboard_data(df, filters)


@router.get("/filters")
def get_filters(request: Request):
    df = request.app.state.shipments

    return {
        "months": sorted(df["month"].dropna().unique().tolist()),
        "zones": sorted(df["zone"].dropna().unique().tolist()),
        "branches": sorted(df["branch"].dropna().unique().tolist()),
        "salespersons": sorted(df["salesperson"].dropna().unique().tolist()),
        "modes": sorted(df["mode"].dropna().unique().tolist()),
        "directions": sorted(df["direction"].dropna().unique().tolist())
    }
