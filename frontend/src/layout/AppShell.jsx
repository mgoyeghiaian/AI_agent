import { NavLink, Outlet } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-xl text-sm transition border ${isActive
    ? "bg-white text-black border-white"
    : "text-white/70 border-white/10 hover:bg-white/5 hover:text-white"
  }`;

export default function AppShell() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="border-b border-white/10 bg-black/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">AI Agent Control Center</div>
            <div className="text-xs text-white/40">Agents • Chat • Metrics</div>
          </div>

          <div className="flex gap-2">
            <NavLink to="/agents" className={linkClass}>Agents</NavLink>
            <NavLink to="/chat" className={linkClass}>Chat</NavLink>
            <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6">
        <Outlet />
      </div>
    </div>
  );
}
