
import {
    IndianRupee,
    TrendingUp,
    Percent,
    Package,
    Clock
} from "lucide-react";

const formatINR = (value) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value || 0);

export default function KPICards({ data }) {
    const cards = [
        {
            title: "Total Revenue",
            value: formatINR(data.revenue),
            icon: IndianRupee,
            color: "bg-blue-50 text-blue-600"
        },
        {
            title: "Gross Profit",
            value: formatINR(data.gross_profit),
            icon: TrendingUp,
            color: "bg-emerald-50 text-emerald-600"
        },
        {
            title: "GP Percentage",
            value: `${data.gp_percent}%`,
            icon: Percent,
            color: "bg-purple-50 text-purple-600"
        },
        {
            title: "Total Jobs",
            value: data.total_jobs,
            icon: Package,
            color: "bg-orange-50 text-orange-600"
        },
        {
            title: "Avg Payment Days",
            value: `${data.average_payment_days} days`,
            icon: Clock,
            color: "bg-cyan-50 text-cyan-600"
        }
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <div
                        key={card.title}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-slate-500">
                                {card.title}
                            </p>
                            <div className={`rounded-lg p-2 ${card.color}`}>
                                <Icon size={20} />
                            </div>
                        </div>

                        <h2 className="mt-4 text-xl font-bold text-slate-800">
                            {card.value}
                        </h2>
                    </div>
                );
            })}
        </div>
    );
}
