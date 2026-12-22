
import { Routes, Route, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Truck,
  BarChart3
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import DataQualityReport from "./pages/DataQualityReport";
import EnquiryTracker from "./pages/EnquiryTracker";

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
    end: true
  },
  {
    name: "Data Quality",
    path: "/data-quality",
    icon: ClipboardList
  },
  {
    name: "Enquiry Tracker",
    path: "/enquiries",
    icon: Users
  }
];

function App() {
  return (
    <div className="flex min-h-screen w-full bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#10243A] text-white">
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
            <Truck size={23} />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-wide">SAR Logistics</h1>
            <p className="text-xs text-slate-400">Sales & Operations</p>
          </div>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map(({ name, path, icon: Icon, end }) => (
              <NavLink
                key={path}
                to={path}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                <span>{name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-600 text-sm font-semibold">
              S
            </div>
            <div>
              <p className="text-sm font-medium">SAR Operations</p>
              <p className="text-xs text-slate-400">Admin Workspace</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="ml-64 min-h-screen min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <BarChart3 size={18} />
            <span>Management Portal</span>
          </div>
          <span className="text-sm font-medium text-slate-600">
            Sales & Operations
          </span>
        </header>

        <div className="w-full min-w-0 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/data-quality" element={<DataQualityReport />} />
            <Route path="/enquiries" element={<EnquiryTracker />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
