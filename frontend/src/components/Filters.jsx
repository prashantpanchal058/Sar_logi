
export default function Filters({ options, filters, setFilters }) {
    const fields = [
        ["month", "Month", options.months],
        ["zone", "Zone", options.zones],
        ["branch", "Branch", options.branches],
        ["salesperson", "Salesperson", options.salespersons],
        ["mode", "Mode", options.modes],
        ["direction", "Direction", options.directions]
    ];

    return (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">Filters</h3>

                <button
                    onClick={() =>
                        setFilters({
                            month: "All",
                            zone: "All",
                            branch: "All",
                            salesperson: "All",
                            mode: "All",
                            direction: "All"
                        })
                    }
                    className="text-sm font-medium text-primary hover:underline"
                >
                    Reset filters
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                {fields.map(([key, label, values]) => (
                    <div key={key}>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                            {label}
                        </label>

                        <select
                            value={filters[key]}
                            onChange={(e) =>
                                setFilters((prev) => ({
                                    ...prev,
                                    [key]: e.target.value
                                }))
                            }
                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-blue-100"
                        >
                            <option value="All">All</option>
                            {(values || []).map((value) => (
                                <option key={value} value={value}>
                                    {value}
                                </option>
                            ))}
                        </select>
                    </div>
                ))}
            </div>
        </div>
    );
}
