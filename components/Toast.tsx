import { useState, useCallback, useEffect } from "react";
import { CheckCircle, AlertTriangle, XCircle, Info, X } from "lucide-react";
import type { ToastMessage } from "../App";

interface ToastItemProps {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}

function ToastItem({ toast, onRemove }: ToastItemProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setVisible(true), 10);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onRemove(toast.id), 300);
    }, 3500);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [toast.id, onRemove]);

  const configs = {
    success: {
      icon: <CheckCircle size={18} />,
      bg: "bg-emerald-500",
      border: "border-emerald-400",
      text: "text-white",
    },
    warning: {
      icon: <AlertTriangle size={18} />,
      bg: "bg-amber-500",
      border: "border-amber-400",
      text: "text-white",
    },
    error: {
      icon: <XCircle size={18} />,
      bg: "bg-rose-500",
      border: "border-rose-400",
      text: "text-white",
    },
    info: {
      icon: <Info size={18} />,
      bg: "bg-cyan-500",
      border: "border-cyan-400",
      text: "text-white",
    },
  };

  const cfg = configs[toast.type];

  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border
        ${cfg.bg} ${cfg.border} ${cfg.text}
        transform transition-all duration-300
        ${visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}
        min-w-[260px] max-w-[340px]
      `}
    >
      <span className="shrink-0">{cfg.icon}</span>
      <p className="text-sm font-medium flex-1">{toast.message}</p>
      <button
        onClick={() => {
          setVisible(false);
          setTimeout(() => onRemove(toast.id), 300);
        }}
        className="shrink-0 opacity-80 hover:opacity-100 transition-opacity"
      >
        <X size={15} />
      </button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} onRemove={onRemove} />
        </div>
      ))}
    </div>
  );
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback(
    (message: string, type: ToastMessage["type"] = "info") => {
      const id = `${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev, { id, message, type }]);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}
