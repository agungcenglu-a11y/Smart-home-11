export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950">
      <div className="relative flex flex-col items-center gap-8">
        {/* Outer ring */}
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 rounded-full border-4 border-slate-700" />
          <div
            className="absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-400 border-r-cyan-400"
            style={{ animation: "spin 1.2s linear infinite" }}
          />
          <div className="absolute inset-3 rounded-full border-2 border-transparent border-b-blue-400"
            style={{ animation: "spin 0.8s linear infinite reverse" }}
          />
          {/* Center dot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-cyan-400"
              style={{ animation: "pulse 1.2s ease-in-out infinite" }}
            />
          </div>
        </div>

        {/* Text */}
        <div className="flex flex-col items-center gap-2">
          <h2 className="text-white text-xl font-semibold tracking-widest uppercase">
            Smart Home
          </h2>
          <p className="text-slate-400 text-sm tracking-wider">
            Connecting to your home...
          </p>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-cyan-400"
              style={{
                animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                opacity: 0.3,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.1); } }
      `}</style>
    </div>
  );
}
