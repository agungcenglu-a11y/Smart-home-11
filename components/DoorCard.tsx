import { useState } from "react";
import { DoorOpen, DoorClosed, Lock, Unlock } from "lucide-react";
import type { ToastMessage } from "../App";

interface DoorCardProps {
  addToast: (message: string, type: ToastMessage["type"]) => void;
  doorStatus: "open" | "closed";
  sendDoorCommand: (command: "OPEN" | "CLOSE") => void;
}

export default function DoorCard({ addToast, doorStatus, sendDoorCommand }: DoorCardProps) {
  const [animating, setAnimating] = useState(false);

  const handleAction = (action: "open" | "closed") => {
    if (doorStatus === action || animating) return;
    setAnimating(true);
    
    // Send command to MQTT
    sendDoorCommand(action === "open" ? "OPEN" : "CLOSE");
    
    // Assume optimistic UI update or let the MQTT callback handle the actual state change
    // For immediate feedback, we simulate the delay before ending animation
    setTimeout(() => {
      setAnimating(false);
      if (action === "open") {
        addToast("Command sent: 🚪 Front door opening", "info");
      } else {
        addToast("Command sent: 🔒 Front door closing", "info");
      }
    }, 400);
  };

  const isOpen = doorStatus === "open";

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              isOpen
                ? "bg-amber-100 dark:bg-amber-500/15"
                : "bg-emerald-100 dark:bg-emerald-500/15"
            }`}
          >
            {isOpen ? (
              <DoorOpen
                size={22}
                className="text-amber-500"
              />
            ) : (
              <DoorClosed
                size={22}
                className="text-emerald-500"
              />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-white text-sm">
              Front Door
            </h3>
            <p className="text-xs text-slate-400">Main entrance</p>
          </div>
        </div>

        {/* Status badge */}
        <div
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
            isOpen
              ? "bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400"
              : "bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
          }`}
        >
          <div
            className={`w-1.5 h-1.5 rounded-full ${
              isOpen ? "bg-amber-500" : "bg-emerald-500"
            }`}
            style={{ animation: "statusPulse 2s ease-in-out infinite" }}
          />
          {isOpen ? "Open" : "Locked"}
        </div>
      </div>

      {/* Visual indicator */}
      <div
        className={`
          relative rounded-xl p-5 mb-5 flex items-center justify-center
          border transition-all duration-500
          ${
            isOpen
              ? "bg-amber-50 dark:bg-amber-500/5 border-amber-200 dark:border-amber-500/20"
              : "bg-emerald-50 dark:bg-emerald-500/5 border-emerald-200 dark:border-emerald-500/20"
          }
        `}
      >
        <div
          className={`transition-all duration-500 ${animating ? "opacity-0 scale-90" : "opacity-100 scale-100"}`}
        >
          {isOpen ? (
            <div className="flex flex-col items-center gap-2">
              <Unlock size={36} className="text-amber-400" />
              <span className="text-sm font-medium text-amber-500 dark:text-amber-400">
                Door is Open
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Lock size={36} className="text-emerald-400" />
              <span className="text-sm font-medium text-emerald-500 dark:text-emerald-400">
                Secured & Locked
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => handleAction("open")}
          disabled={isOpen || animating}
          className={`
            py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 border
            ${
              isOpen
                ? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-700 cursor-not-allowed"
                : "bg-amber-500 hover:bg-amber-400 text-white border-amber-500 shadow-md shadow-amber-500/20 active:scale-95"
            }
          `}
        >
          Open Door
        </button>
        <button
          onClick={() => handleAction("closed")}
          disabled={!isOpen || animating}
          className={`
            py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 border
            ${
              !isOpen
                ? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-700 cursor-not-allowed"
                : "bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-500 shadow-md shadow-emerald-500/20 active:scale-95"
            }
          `}
        >
          Close Door
        </button>
      </div>

      <style>{`
        @keyframes statusPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
