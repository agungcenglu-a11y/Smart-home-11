import { useEffect, useState } from "react";
import { Menu, Sun, Moon, Bell, User } from "lucide-react";
import type { Theme } from "../App";

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onToggleSidebar: () => void;
}

export default function Navbar({
  theme,
  onToggleTheme,
  onToggleSidebar,
}: NavbarProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-4 md:px-6 py-3 bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-700/60 backdrop-blur-md transition-colors duration-300">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
        >
          <Menu size={20} />
        </button>
        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Welcome back, <span className="text-cyan-500">Admin</span>
          </p>
          <p className="text-xs text-slate-400">
            Your home is secure and connected
          </p>
        </div>
      </div>

      {/* Center — Clock */}
      <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
        <p className="text-lg md:text-xl font-bold text-slate-800 dark:text-white font-mono tracking-wider">
          {formatTime(time)}
        </p>
        <p className="text-xs text-slate-400 tracking-wide hidden sm:block">
          {formatDate(time)}
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? (
            <Sun size={18} className="text-amber-400" />
          ) : (
            <Moon size={18} className="text-slate-600" />
          )}
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-500 rounded-full" />
        </button>

        {/* User avatar */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20 cursor-pointer">
          <User size={17} className="text-white" />
        </div>
      </div>
    </header>
  );
}
