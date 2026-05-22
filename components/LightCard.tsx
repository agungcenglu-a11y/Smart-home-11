import { Lightbulb } from "lucide-react";
import type { ToastMessage } from "../App";

export interface Light {
  id: string;
  name: string;
  location: string;
  isOn: boolean;
}

interface LightItemProps {
  light: Light;
  onToggle: (id: string, on: boolean) => void;
  addToast: (message: string, type: ToastMessage["type"]) => void;
}

function LightItem({ light, onToggle, addToast }: LightItemProps) {
  const handleToggle = (on: boolean) => {
    if (light.isOn === on) return;
    onToggle(light.id, on);
    if (on) {
      addToast(`💡 ${light.name} turned ON`, "success");
    } else {
      addToast(`🌑 ${light.name} turned OFF`, "info");
    }
  };

  return (
    <div
      className={`
        flex items-center justify-between p-3 rounded-xl border transition-all duration-300
        ${
          light.isOn
            ? "bg-cyan-50 dark:bg-cyan-500/8 border-cyan-200 dark:border-cyan-500/25"
            : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/50"
        }
      `}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <div
          className={`
            relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300
            ${
              light.isOn
                ? "bg-cyan-100 dark:bg-cyan-500/20"
                : "bg-slate-200 dark:bg-slate-700"
            }
          `}
        >
          <Lightbulb
            size={18}
            className={`transition-colors duration-300 ${
              light.isOn
                ? "text-cyan-500 dark:text-cyan-400"
                : "text-slate-400 dark:text-slate-500"
            }`}
          />
          {light.isOn && (
            <div
              className="absolute inset-0 rounded-xl bg-cyan-400/20"
              style={{ animation: "glowPulse 2s ease-in-out infinite" }}
            />
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {light.name}
          </p>
          <p className="text-xs text-slate-400">{light.location}</p>
        </div>
      </div>

      {/* Right — Status + Controls */}
      <div className="flex items-center gap-2">
        <span
          className={`text-xs font-semibold transition-colors duration-200 ${
            light.isOn
              ? "text-cyan-500 dark:text-cyan-400"
              : "text-slate-400 dark:text-slate-500"
          }`}
        >
          {light.isOn ? "ON" : "OFF"}
        </span>
        <div
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            light.isOn ? "bg-cyan-400" : "bg-slate-300 dark:bg-slate-600"
          }`}
          style={light.isOn ? { animation: "statusPulse 2s ease-in-out infinite" } : {}}
        />
        <div className="flex gap-1 ml-1">
          <button
            onClick={() => handleToggle(true)}
            disabled={light.isOn}
            className={`
              px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200
              ${
                light.isOn
                  ? "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"
                  : "bg-cyan-500 hover:bg-cyan-400 text-white shadow-sm shadow-cyan-500/20 active:scale-95"
              }
            `}
          >
            ON
          </button>
          <button
            onClick={() => handleToggle(false)}
            disabled={!light.isOn}
            className={`
              px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200
              ${
                !light.isOn
                  ? "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"
                  : "bg-slate-600 hover:bg-slate-500 text-white shadow-sm active:scale-95"
              }
            `}
          >
            OFF
          </button>
        </div>
      </div>

      <style>{`
        @keyframes glowPulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.8; } }
        @keyframes statusPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
      `}</style>
    </div>
  );
}

interface LightCardProps {
  lights: Light[];
  onToggle: (id: string, on: boolean) => void;
  addToast: (message: string, type: ToastMessage["type"]) => void;
}

export default function LightCard({ lights, onToggle, addToast }: LightCardProps) {
  const onCount = lights.filter((l) => l.isOn).length;

  const handleAllOn = () => {
    lights.forEach((l) => {
      if (!l.isOn) onToggle(l.id, true);
    });
    addToast("💡 All lights turned ON", "success");
  };

  const handleAllOff = () => {
    lights.forEach((l) => {
      if (l.isOn) onToggle(l.id, false);
    });
    addToast("🌑 All lights turned OFF", "info");
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-100 dark:bg-cyan-500/15 flex items-center justify-center">
            <Lightbulb size={22} className="text-cyan-500 dark:text-cyan-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-white text-sm">
              Light Control
            </h3>
            <p className="text-xs text-slate-400">
              {onCount} of {lights.length} lights on
            </p>
          </div>
        </div>

        {/* All on/off */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleAllOn}
            className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-semibold transition-all shadow-sm shadow-cyan-500/20 active:scale-95"
          >
            All ON
          </button>
          <button
            onClick={handleAllOff}
            className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-all active:scale-95"
          >
            All OFF
          </button>
        </div>
      </div>

      {/* Light items */}
      <div className="flex flex-col gap-2.5">
        {lights.map((light) => (
          <LightItem
            key={light.id}
            light={light}
            onToggle={onToggle}
            addToast={addToast}
          />
        ))}
      </div>
    </div>
  );
}
