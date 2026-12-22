
export default function SalespersonRanking({ data }) {
    const formatINR = (value) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(value);

    return (
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-5 font-semibold text-slate-800">
                Salesperson Performance
            </h3>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                        <tr>
                            <th className="px-4 py-3">Rank</th>
                            <th className="px-4 py-3">Salesperson</th>
                            <th className="px-4 py-3">Revenue</th>
                            <th className="px-4 py-3">Gross Profit</th>
                            <th className="px-4 py-3">Jobs</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {[...data]
                            .sort((a, b) => b.revenue - a.revenue)
                            .map((person, index) => (
                                <tr key={person.salesperson} className="hover:bg-slate-50">
                                    <td className="px-4 py-3 font-semibold text-slate-500">
                                        #{index + 1}
                                    </td>
                                    <td className="px-4 py-3 font-medium text-slate-800">
                                        {person.salesperson}
                                    </td>
                                    <td className="px-4 py-3">{formatINR(person.revenue)}</td>
                                    <td className="px-4 py-3 text-emerald-600">
                                        {formatINR(person.gross_profit)}
                                    </td>
                                    <td className="px-4 py-3">{person.jobs}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
