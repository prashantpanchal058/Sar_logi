
import { useEffect, useState } from "react";
import axios from "axios";
import { RefreshCw } from "lucide-react";

import KPICards from "../components/KPICards";
import Filters from "../components/Filters";
import ZoneBranchView from "../components/ZoneBranchView";
import SalespersonRanking from "../components/SalespersonRanking";
import ExceptionsView from "../components/ExceptionsView";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const initialFilters = {
    month: "All",
    zone: "All",
    branch: "All",
    salesperson: "All",
    mode: "All",
    direction: "All"
};

export default function Dashboard() {
    const [filters, setFilters] = useState(initialFilters);
    const [options, setOptions] = useState({});
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get(`${API}/api/filters`)
            .then((res) => setOptions(res.data))
            .catch(() => setError("Unable to load filters."));
    }, []);

    useEffect(() => {
        async function loadDashboard() {
            setLoading(true);
            setError("");

            try {
                const params = Object.fromEntries(
                    Object.entries(filters).filter(([_, value]) => value !== "All")
                );

                const response = await axios.get(`${API}/api/dashboard`, {
                    params
                });

                setData(response.data);
            } catch {
                setError("Unable to load dashboard.");
            } finally {
                setLoading(false);
            }
        }

        loadDashboard();
    }, [filters]);

    return (
        <div>
            <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Sales & Operations
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Monitor shipment performance and business metrics.
                    </p>
                </div>

                <button
                    onClick={() => setFilters({ ...initialFilters })}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
                >
                    <RefreshCw size={16} />
                    Reset
                </button>
            </header>

            <Filters
                options={options}
                filters={filters}
                setFilters={setFilters}
            />

            {loading && (
                <p className="py-8 text-center text-slate-500">
                    Loading dashboard...
                </p>
            )}

            {error && (
                <p className="rounded-lg bg-red-50 p-4 text-red-600">
                    {error}
                </p>
            )}

            {!loading && data && (
                <div className="space-y-6">
                    <KPICards data={data.kpis} />

                    <ZoneBranchView
                        zones={data.zones}
                        branches={data.branches}
                    />

                    <SalespersonRanking data={data.salespersons} />

                    <ExceptionsView data={data.exceptions} />
                </div>
            )}
        </div>
    );
}
