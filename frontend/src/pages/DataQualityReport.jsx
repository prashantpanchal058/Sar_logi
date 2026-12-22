
import { useEffect, useState } from "react";
import axios from "axios";
import {
    AlertTriangle,
    CheckCircle,
    Database,
    FileWarning,
    TrendingUp
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const formatINR = (value) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value || 0);

export default function DataQualityReport() {
    const [report, setReport] = useState(null);
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchReport() {
            try {
                const [reportResponse, issuesResponse] = await Promise.all([
                    axios.get(`${API}/api/data-quality`),
                    axios.get(`${API}/api/data-quality/issues`)
                ]);

                setReport(reportResponse.data);
                setIssues(issuesResponse.data);
            } catch {
                setError("Unable to fetch data quality report.");
            } finally {
                setLoading(false);
            }
        }

        fetchReport();
    }, []);

    if (loading) {
        return <div className="py-20 text-center text-slate-500">Loading report...</div>;
    }

    if (error || !report) {
        return <div className="rounded-lg bg-red-50 p-5 text-red-600">{error}</div>;
    }

    const statistics = [
        {
            title: "Original Records",
            value: report.total_rows,
            icon: Database,
            color: "bg-blue-50 text-blue-600"
        },
        {
            title: "Duplicate Jobs",
            value: report.duplicate_job_numbers,
            icon: FileWarning,
            color: "bg-orange-50 text-orange-600"
        },
        {
            title: "Missing Invoices",
            value: report.missing_invoice_dates,
            icon: AlertTriangle,
            color: "bg-red-50 text-red-600"
        },
        {
            title: "Missing Payments",
            value: report.missing_payment_dates,
            icon: AlertTriangle,
            color: "bg-purple-50 text-purple-600"
        }
    ];

    const qualityIssues = [
        ["Unknown currency", report.unknown_currency_rows, "Flagged; excluded from financial KPIs"],
        ["Negative margin", report.negative_margin_rows, "Flagged for business review"],
        ["Unpaid over 60 days", report.unpaid_over_60_rows, "Flagged for payment follow-up"],
        ["Delivered without invoice", report.delivered_without_invoice_rows, "Flagged for branch review"],
        ["Missing invoice date", report.missing_invoice_dates, "Flagged; excluded from payment-day calculation"],
        ["Missing payment date", report.missing_payment_dates, "Treated as unpaid"]
    ];

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-slate-800">
                    Data Quality Report
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Shipment data validation, cleaning and financial impact.
                </p>
            </header>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statistics.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-slate-500">{item.title}</p>
                                <div className={`rounded-lg p-2 ${item.color}`}>
                                    <Icon size={20} />
                                </div>
                            </div>
                            <h2 className="mt-4 text-2xl font-bold text-slate-800">
                                {item.value}
                            </h2>
                        </div>
                    );
                })}
            </section>

            <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="mb-5 font-semibold text-slate-800">
                        Financial Impact - Before Cleaning
                    </h3>

                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-slate-500">Total Revenue</p>
                            <h2 className="mt-1 text-2xl font-bold">
                                {formatINR(report.before_revenue)}
                            </h2>
                        </div>

                        <div>
                            <p className="text-sm text-slate-500">Gross Profit</p>
                            <h2 className="mt-1 text-2xl font-bold">
                                {formatINR(report.before_gp)}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-5 flex items-center gap-2">
                        <CheckCircle className="text-emerald-600" size={20} />
                        <h3 className="font-semibold text-slate-800">
                            Financial Impact - After Cleaning
                        </h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-slate-500">Total Revenue</p>
                            <h2 className="mt-1 text-2xl font-bold text-emerald-600">
                                {formatINR(report.after_revenue)}
                            </h2>
                        </div>

                        <div>
                            <p className="text-sm text-slate-500">Gross Profit</p>
                            <h2 className="mt-1 text-2xl font-bold text-emerald-600">
                                {formatINR(report.after_gp)}
                            </h2>
                        </div>
                    </div>
                </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="mb-5 font-semibold text-slate-800">
                    Data Quality Issues
                </h3>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">Issue</th>
                                <th className="px-4 py-3">Affected Records</th>
                                <th className="px-4 py-3">Handling</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {qualityIssues.map(([name, count, handling]) => (
                                <tr key={name}>
                                    <td className="px-4 py-3 font-medium text-slate-800">{name}</td>
                                    <td className="px-4 py-3">{count}</td>
                                    <td className="px-4 py-3 text-slate-500">{handling}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="mb-5 font-semibold text-slate-800">
                    Problematic Shipment Records
                </h3>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">Job Number</th>
                                <th className="px-4 py-3">Customer</th>
                                <th className="px-4 py-3">Branch</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Revenue</th>
                                <th className="px-4 py-3">Gross Profit</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {issues.map((job) => (
                                <tr key={job.job_no}>
                                    <td className="px-4 py-3 font-medium">{job.job_no}</td>
                                    <td className="px-4 py-3">{job.customer}</td>
                                    <td className="px-4 py-3">{job.branch}</td>
                                    <td className="px-4 py-3">{job.status}</td>
                                    <td className="px-4 py-3">
                                        {formatINR(job.revenue_inr)}
                                    </td>
                                    <td className="px-4 py-3">
                                        {formatINR(job.gross_profit)}
                                    </td>
                                </tr>
                            ))}

                            {issues.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="py-8 text-center text-slate-400">
                                        No problematic records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                    <TrendingUp className="text-primary" size={20} />
                    <h3 className="font-semibold text-slate-800">
                        Recommendations for Branches
                    </h3>
                </div>

                <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
                    <li>Use unique job numbers for every shipment.</li>
                    <li>Enter valid revenue, cost and currency values.</li>
                    <li>Ensure booking and invoice dates are accurate.</li>
                    <li>Update payment dates when customer payments are received.</li>
                    <li>Generate invoices for all delivered shipments.</li>
                    <li>Investigate negative-margin shipments.</li>
                </ul>
            </section>
        </div>
    );
}
