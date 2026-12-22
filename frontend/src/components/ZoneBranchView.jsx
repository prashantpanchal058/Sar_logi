
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Legend
} from "recharts";

export default function ZoneBranchView({ zones, branches }) {
    const charts = [
        { title: "Zone Performance", data: zones, key: "zone" },
        { title: "Branch Performance", data: branches, key: "branch" }
    ];

    return (
        <div className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
            {charts.map((chart) => (
                <section
                    key={chart.title}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                    <h3 className="mb-5 font-semibold text-slate-800">
                        {chart.title}
                    </h3>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chart.data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis
                                dataKey={chart.key}
                                tick={{ fontSize: 11 }}
                                angle={chart.key === "branch" ? -25 : 0}
                                textAnchor={chart.key === "branch" ? "end" : "middle"}
                                height={chart.key === "branch" ? 65 : 35}
                            />
                            <YAxis
                                tickFormatter={(v) =>
                                    new Intl.NumberFormat("en-IN", {
                                        notation: "compact"
                                    }).format(v)
                                }
                            />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="revenue" fill="#2878D0" name="Revenue" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="gross_profit" fill="#16A085" name="Gross Profit" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </section>
            ))}
        </div>
    );
}
