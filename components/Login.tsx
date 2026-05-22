import { useState, FormEvent } from "react";
import { Home, Eye, EyeOff, Wifi, Zap } from "lucide-react";
import type { Theme } from "../App";

interface LoginProps {
  onLogin: () => void;
  theme: Theme;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (username !== "admin" || password !== "smarthome") {
      setError("Invalid credentials. Try admin / smarthome");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 300);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, #0e4272 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, #0c3a5e 0%, transparent 50%), radial-gradient(ellipse at 60% 80%, #06375a 0%, transparent 50%)",
          animation: "bgShift 8s ease-in-out infinite alternate",
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute w-72 h-72 rounded-full opacity-10 blur-3xl"
        style={{
          background: "radial-gradient(circle, #22d3ee, transparent)",
          top: "10%",
          left: "5%",
          animation: "float 6s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{
          background: "radial-gradient(circle, #3b82f6, transparent)",
          bottom: "10%",
          right: "5%",
          animation: "float 8s ease-in-out infinite reverse",
        }}
      />

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div
          className="rounded-2xl border border-white/10 p-8 shadow-2xl"
          style={{
            background: "rgba(15, 23, 42, 0.75)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Logo */}
          <div className="flex flex-col items-center gap-3 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Home size={32} className="text-white" />
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white tracking-wide">
                Smart Home
              </h1>
              <p className="text-slate-400 text-sm mt-0.5">Control Center</p>
            </div>
          </div>

          {/* Status badges */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full">
              <Wifi size={11} />
              Connected
            </span>
            <span className="flex items-center gap-1.5 text-xs text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-3 py-1 rounded-full">
              <Zap size={11} />
              System Online
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="
                  w-full px-4 py-3 rounded-xl
                  bg-slate-800/60 border border-slate-600/50
                  text-white placeholder-slate-500
                  focus:outline-none focus:border-cyan-500 focus:bg-slate-800
                  transition-all duration-200 text-sm
                "
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="
                    w-full px-4 py-3 pr-11 rounded-xl
                    bg-slate-800/60 border border-slate-600/50
                    text-white placeholder-slate-500
                    focus:outline-none focus:border-cyan-500 focus:bg-slate-800
                    transition-all duration-200 text-sm
                  "
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-rose-400 text-xs bg-rose-400/10 border border-rose-400/20 px-3 py-2 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="
                mt-2 w-full py-3 rounded-xl font-semibold text-sm
                bg-gradient-to-r from-cyan-500 to-blue-600
                hover:from-cyan-400 hover:to-blue-500
                text-white shadow-lg shadow-cyan-500/20
                transition-all duration-200
                disabled:opacity-60 disabled:cursor-not-allowed
                active:scale-[0.98]
              "
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-slate-500 text-xs mt-5">
            Use{" "}
            <span className="text-slate-300 font-mono">admin</span> /{" "}
            <span className="text-slate-300 font-mono">smarthome</span>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes bgShift {
          0% { transform: scale(1) rotate(0deg); }
          100% { transform: scale(1.1) rotate(3deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}
