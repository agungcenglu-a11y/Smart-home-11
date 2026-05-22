import { Home, Power, X, Lightbulb, DoorOpen, Wifi, Shield } from "lucide-react";
import { type Light } from "./LightCard";

interface Device {
  name: string;
  status: "online" | "offline";
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  lights?: Light[];
}

export default function Sidebar({ isOpen, onClose, onLogout, lights = [] }: SidebarProps) {
  // Map lights to devices
  const mappedLEDs = [
    { name: "LED 1", status: lights[0]?.isOn ? ("online" as const) : ("offline" as const) },
    { name: "LED 2", status: lights[1]?.isOn ? ("online" as const) : ("offline" as const) },
    { name: "LED 3", status: lights[2]?.isOn ? ("online" as const) : ("offline" as const) },
    { name: "LED 4", status: lights[3]?.isOn ? ("online" as const) : ("offline" as const) },
  ];

  // Sort LEDs: online first, offline second
  const sortedLEDs = [...mappedLEDs].sort((a, b) => {
    if (a.status === "online" && b.status === "offline") return -1;
    if (a.status === "offline" && b.status === "online") return 1;
    return a.name.localeCompare(b.name);
  });

  // Door is always online as requested
  const devices: Device[] = [
    ...sortedLEDs,
    { name: "Door", status: "online" },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-30 w-64
          bg-white dark:bg-slate-900
          border-r border-slate-200 dark:border-slate-700/60
          flex flex-col shadow-xl
          transition-transform duration-300 ease-in-out
          lg:relative lg:translate-x-0 lg:shadow-none lg:h-full lg:flex-shrink-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-700/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20">
              <Home size={18} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-slate-800 dark:text-white text-sm">SmartHome</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs">Control Center</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 flex flex-col gap-1">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Menu
          </p>
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-sm font-medium w-full text-left transition-all">
            <Home size={17} />
            Dashboard
          </button>
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium w-full text-left transition-all">
            <Lightbulb size={17} />
            Lights
          </button>
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium w-full text-left transition-all">
            <DoorOpen size={17} />
            Door Control
          </button>
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium w-full text-left transition-all">
            <Shield size={17} />
            Security
          </button>
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium w-full text-left transition-all">
            <Wifi size={17} />
            Network
          </button>
        </nav>

        {/* Device Status */}
        <div className="px-4 pb-2 flex-1 overflow-y-auto">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-3">
            Device Status
          </p>
          <div className="flex flex-col gap-1.5">
            {devices.map((device) => (
              <div
                key={device.name}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      device.status === "online"
                        ? "bg-emerald-400"
                        : "bg-slate-400 dark:bg-slate-600"
                    }`}
                    style={
                      device.status === "online"
                        ? { animation: "statusPulse 2s ease-in-out infinite" }
                        : {}
                    }
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                    {device.name}
                  </span>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    device.status === "online" ? "text-emerald-500" : "text-slate-400"
                  }`}
                >
                  {device.status === "online" ? "Online" : "Offline"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Logout */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-700/60">
          <button
            onClick={onLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 text-sm font-medium transition-all"
          >
            <Power size={17} />
            Logout
          </button>
        </div>
      </aside>

      <style>{`
        @keyframes statusPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </>
  );
}
