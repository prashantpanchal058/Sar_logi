
export default function ExceptionsView({ data }) {
    return (
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">
                    Jobs Requiring Attention
                </h3>

                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                    {data.length} Issues
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                        <tr>
                            <th className="px-4 py-3">Job</th>
                            <th className="px-4 py-3">Customer</th>
                            <th className="px-4 py-3">Branch</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Gross Profit</th>
                            <th className="px-4 py-3">Issue</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {data.map((job) => {
                            const issues = [];

                            if (job.negative_margin) issues.push("Negative margin");
                            if (job.unpaid_over_60) issues.push("Unpaid >60 days");
                            if (job.delivered_without_invoice) {
                                issues.push("No invoice");
                            }

                            return (
                                <tr key={job.job_no} className="hover:bg-slate-50">
                                    <td className="px-4 py-3 font-medium">{job.job_no}</td>
                                    <td className="px-4 py-3">{job.customer}</td>
                                    <td className="px-4 py-3">{job.branch}</td>
                                    <td className="px-4 py-3">{job.status}</td>
                                    <td className="px-4 py-3">
                                        ₹{Number(job.gross_profit).toLocaleString("en-IN")}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex flex-wrap gap-1">
                                            {issues.map((issue) => (
                                                <span
                                                    key={issue}
                                                    className="rounded-md bg-red-50 px-2 py-1 text-xs text-red-600"
                                                >
                                                    {issue}
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}

                        {data.length === 0 && (
                            <tr>
                                <td colSpan="6" className="py-8 text-center text-slate-400">
                                    No exceptions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
