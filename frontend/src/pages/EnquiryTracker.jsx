import { useEffect, useMemo, useState } from "react";
import {
    Plus,
    Search,
    Trash2,
    ClipboardList,
    Clock,
    AlertCircle,
    CheckCircle,
    X,
    CalendarDays
} from "lucide-react";

const STORAGE_KEY = "sar_logistics_enquiries";

const initialForm = {
    customer: "",
    contact: "",
    mode: "Air",
    origin: "",
    destination: "",
    expectedVolume: "",
    followUpDate: ""
};

const stages = ["New", "Quoted", "Won", "Lost"];

const stageStyles = {
    New: "bg-blue-50 text-blue-700",
    Quoted: "bg-amber-50 text-amber-700",
    Won: "bg-emerald-50 text-emerald-700",
    Lost: "bg-red-50 text-red-700"
};

const getToday = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

export default function EnquiryTracker() {
    const [enquiries, setEnquiries] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    });

    const [form, setForm] = useState(initialForm);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [stageFilter, setStageFilter] = useState("All");

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries));
    }, [enquiries]);

    const today = getToday();

    const activeEnquiries = enquiries.filter(
        (item) => !["Won", "Lost"].includes(item.stage)
    );

    const dueToday = activeEnquiries.filter(
        (item) => item.followUpDate === today
    );

    const overdue = activeEnquiries.filter(
        (item) => item.followUpDate && item.followUpDate < today
    );

    const stats = [
        {
            title: "Total Enquiries",
            value: enquiries.length,
            icon: ClipboardList,
            color: "bg-blue-50 text-blue-600"
        },
        {
            title: "Due Today",
            value: dueToday.length,
            icon: CalendarDays,
            color: "bg-amber-50 text-amber-600"
        },
        {
            title: "Overdue",
            value: overdue.length,
            icon: AlertCircle,
            color: "bg-red-50 text-red-600"
        },
        {
            title: "Won",
            value: enquiries.filter((item) => item.stage === "Won").length,
            icon: CheckCircle,
            color: "bg-emerald-50 text-emerald-600"
        }
    ];

    const filteredEnquiries = useMemo(() => {
        return enquiries.filter((item) => {
            const query = search.toLowerCase();

            const matchesSearch =
                item.customer.toLowerCase().includes(query) ||
                item.contact.toLowerCase().includes(query) ||
                item.origin.toLowerCase().includes(query) ||
                item.destination.toLowerCase().includes(query);

            const matchesStage =
                stageFilter === "All" || item.stage === stageFilter;

            return matchesSearch && matchesStage;
        });
    }, [enquiries, search, stageFilter]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newEnquiry = {
            id: crypto.randomUUID(),
            ...form,
            expectedVolume: Number(form.expectedVolume),
            stage: "New",
            createdAt: new Date().toISOString()
        };

        setEnquiries((prev) => [newEnquiry, ...prev]);
        setForm(initialForm);
        setShowForm(false);
    };

    const updateStage = (id, stage) => {
        setEnquiries((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, stage } : item
            )
        );
    };

    const deleteEnquiry = (id) => {
        if (!window.confirm("Delete this enquiry?")) return;

        setEnquiries((prev) =>
            prev.filter((item) => item.id !== id)
        );
    };

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN");
    };

    return (
        <div className="space-y-6">
            <header className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Enquiry Tracker
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage customer enquiries and sales follow-ups.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Enquiry
                </button>
            </header>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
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
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <div className="mb-4 flex items-center gap-2">
                        <Clock className="text-amber-600" size={20} />
                        <h3 className="font-semibold text-amber-900">
                            Follow-ups Due Today
                        </h3>
                    </div>

                    {dueToday.length === 0 ? (
                        <p className="text-sm text-amber-800">
                            No follow-ups due today.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {dueToday.map((item) => (
                                <div key={item.id} className="rounded-lg bg-white p-3">
                                    <p className="font-medium text-slate-800">
                                        {item.customer}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {item.contact} · {item.origin} to {item.destination}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                    <div className="mb-4 flex items-center gap-2">
                        <AlertCircle className="text-red-600" size={20} />
                        <h3 className="font-semibold text-red-900">
                            Overdue Follow-ups
                        </h3>
                    </div>

                    {overdue.length === 0 ? (
                        <p className="text-sm text-red-800">
                            No overdue follow-ups.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {overdue.map((item) => (
                                <div key={item.id} className="rounded-lg bg-white p-3">
                                    <p className="font-medium text-slate-800">
                                        {item.customer}
                                    </p>
                                    <p className="text-xs text-red-600">
                                        Due: {formatDate(item.followUpDate)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-semibold text-slate-800">
                        All Enquiries
                    </h3>

                    <div className="flex flex-wrap gap-3">
                        <div className="relative">
                            <Search
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search enquiries..."
                                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-600 sm:w-52"
                            />
                        </div>

                        <select
                            value={stageFilter}
                            onChange={(e) => setStageFilter(e.target.value)}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-600"
                        >
                            <option value="All">All Stages</option>
                            {stages.map((stage) => (
                                <option key={stage} value={stage}>
                                    {stage}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3">Customer</th>
                                <th className="px-4 py-3">Contact</th>
                                <th className="px-4 py-3">Mode</th>
                                <th className="px-4 py-3">Route</th>
                                <th className="px-4 py-3">Volume</th>
                                <th className="px-4 py-3">Follow-up</th>
                                <th className="px-4 py-3">Stage</th>
                                <th className="px-4 py-3">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {filteredEnquiries.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="px-4 py-3 font-medium text-slate-800">
                                        {item.customer}
                                    </td>

                                    <td className="px-4 py-3">{item.contact}</td>

                                    <td className="px-4 py-3">{item.mode}</td>

                                    <td className="px-4 py-3">
                                        {item.origin} → {item.destination}
                                    </td>

                                    <td className="px-4 py-3">
                                        {item.expectedVolume}
                                    </td>

                                    <td className="px-4 py-3">
                                        {formatDate(item.followUpDate)}
                                    </td>

                                    <td className="px-4 py-3">
                                        <select
                                            value={item.stage}
                                            onChange={(e) =>
                                                updateStage(item.id, e.target.value)
                                            }
                                            className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none ${stageStyles[item.stage]}`}
                                        >
                                            {stages.map((stage) => (
                                                <option key={stage} value={stage}>
                                                    {stage}
                                                </option>
                                            ))}
                                        </select>
                                    </td>

                                    <td className="px-4 py-3">
                                        <button
                                            onClick={() => deleteEnquiry(item.id)}
                                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                            title="Delete enquiry"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredEnquiries.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="8"
                                        className="py-10 text-center text-slate-400"
                                    >
                                        No enquiries found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
                    <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">
                                    Add New Enquiry
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Enter customer and shipment details.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowForm(false)}
                                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Customer Name *
                                    </label>
                                    <input
                                        name="customer"
                                        value={form.customer}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                                        placeholder="Enter customer name"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Contact *
                                    </label>
                                    <input
                                        name="contact"
                                        value={form.contact}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                                        placeholder="Email or phone"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Mode *
                                    </label>
                                    <select
                                        name="mode"
                                        value={form.mode}
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                                    >
                                        <option value="Air">Air</option>
                                        <option value="Sea">Sea</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Expected Volume *
                                    </label>
                                    <input
                                        name="expectedVolume"
                                        type="number"
                                        min="0"
                                        step="any"
                                        value={form.expectedVolume}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                                        placeholder="Enter expected volume"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Origin *
                                    </label>
                                    <input
                                        name="origin"
                                        value={form.origin}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                                        placeholder="Enter origin"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Destination *
                                    </label>
                                    <input
                                        name="destination"
                                        value={form.destination}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                                        placeholder="Enter destination"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm font-medium">
                                        Follow-up Date *
                                    </label>
                                    <input
                                        name="followUpDate"
                                        type="date"
                                        value={form.followUpDate}
                                        min={today}
                                        onChange={handleChange}
                                        required
                                        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                                >
                                    Save Enquiry
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}