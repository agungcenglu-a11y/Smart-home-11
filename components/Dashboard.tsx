import { Home, Zap, Wifi, DoorOpen, Sparkles } from "lucide-react";
import DoorCard from "./DoorCard";
import LightCard, { type Light } from "./LightCard";
import type { ToastMessage } from "../App";
import RotatingText from "./RotatingText";
import LogoLoop from "./LogoLoop";
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiFramer,
  SiVercel,
  SiGithub,
} from "react-icons/si";

interface DashboardProps {
  addToast: (message: string, type: ToastMessage["type"]) => void;
  lights: Light[];
  setLights: React.Dispatch<React.SetStateAction<Light[]>>;
  doorStatus: "open" | "closed";
  sendDoorCommand: (command: "OPEN" | "CLOSE") => void;
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  accent: string;
}

function StatCard({ icon, label, value, sub, accent }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-4 shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${accent}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-slate-400 font-medium">{label}</p>
        <p className="text-xl font-bold text-slate-800 dark:text-white leading-tight">
          {value}
        </p>
        <p className="text-xs text-slate-400">{sub}</p>
      </div>
    </div>
  );
}

export default function Dashboard({
  addToast,
  lights,
  setLights,
  doorStatus,
  sendDoorCommand,
}: DashboardProps) {


  const handleToggleLight = (id: string, on: boolean) => {
    setLights((prev) =>
      prev.map((l) => (l.id === id ? { ...l, isOn: on } : l))
    );
  };

  const activeLights = lights.filter((l) => l.isOn).length;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Dashboard
          </h1>
          <RotatingText
            texts={['Smart Home', 'Automation', 'Security']}
            mainClassName="px-2.5 py-1 bg-cyan-500 text-white dark:bg-cyan-500/20 dark:text-cyan-400 overflow-hidden justify-center rounded-xl inline-flex text-sm font-semibold border border-cyan-400/20 shadow-sm"
            staggerFrom="last"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-120%" }}
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-0.5"
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            rotationInterval={2000}
            splitBy="characters"
            auto
            loop
          />
        </div>
        <p className="text-slate-400 text-sm mt-1.5">
          Monitor and control your smart home devices
        </p>
      </div>


      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatCard
          icon={<Home size={20} className="text-cyan-500" />}
          label="Home Status"
          value="Secure"
          sub="All systems normal"
          accent="bg-cyan-50 dark:bg-cyan-500/10"
        />
        <StatCard
          icon={<Zap size={20} className="text-amber-500" />}
          label="Active Lights"
          value={`${activeLights}/${lights.length}`}
          sub="Lights currently on"
          accent="bg-amber-50 dark:bg-amber-500/10"
        />
        <StatCard
          icon={<Wifi size={20} className="text-emerald-500" />}
          label="Devices Online"
          value="4/5"
          sub="Connected devices"
          accent="bg-emerald-50 dark:bg-emerald-500/10"
        />
        <StatCard
          icon={<DoorOpen size={20} className={doorStatus === "open" ? "text-amber-500" : "text-slate-400"} />}
          label="Front Door"
          value={doorStatus === "open" ? "Open" : "Locked"}
          sub={doorStatus === "open" ? "Needs attention" : "Secured"}
          accent={doorStatus === "open" ? "bg-amber-50 dark:bg-amber-500/10" : "bg-slate-100 dark:bg-slate-800"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DoorCard
          addToast={addToast}
          doorStatus={doorStatus}
          sendDoorCommand={sendDoorCommand}
        />
        <LightCard
          lights={lights}
          onToggle={handleToggleLight}
          addToast={addToast}
        />
      </div>

      {/* Tech Stack LogoLoop */}
      <div className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 py-5 shadow-sm overflow-hidden">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-center mb-4">
          Built with
        </p>
        <LogoLoop
          logos={[
            {
              node: <SiReact className="text-[#61DAFB]" size={40} />,
              href: "https://react.dev",
              title: "React",
              ariaLabel: "React",
            },
            {
              node: <SiTypescript className="text-[#3178C6]" size={40} />,
              href: "https://www.typescriptlang.org",
              title: "TypeScript",
              ariaLabel: "TypeScript",
            },
            {
              node: <SiTailwindcss className="text-[#06B6D4]" size={40} />,
              href: "https://tailwindcss.com",
              title: "Tailwind CSS",
              ariaLabel: "Tailwind CSS",
            },
            {
              node: <SiVite className="text-[#646CFF]" size={40} />,
              href: "https://vitejs.dev",
              title: "Vite",
              ariaLabel: "Vite",
            },
            {
              node: <SiFramer className="text-slate-700 dark:text-slate-200" size={40} />,
              href: "https://motion.dev",
              title: "Motion",
              ariaLabel: "Motion / Framer Motion",
            },
            {
              node: <Sparkles className="text-amber-400" size={40} />,
              href: "https://lucide.dev",
              title: "Lucide Icons",
              ariaLabel: "Lucide Icons",
            },
            {
              node: <SiVercel className="text-black dark:text-white" size={40} />,
              href: "https://vercel.com",
              title: "Vercel",
              ariaLabel: "Vercel",
            },
            {
              node: <SiGithub className="text-slate-800 dark:text-slate-100" size={40} />,
              href: "https://github.com",
              title: "GitHub",
              ariaLabel: "GitHub",
            },
            {
              node: (
                <div className="flex items-center gap-1.5 px-3 bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-white font-bold tracking-tight rounded-xl border border-slate-200 dark:border-slate-700/60 text-[14px] h-[40px] select-none shadow-sm shrink-0">
                  <SiReact className="text-[#61DAFB] animate-[spin_8s_linear_infinite]" size={18} />
                  <span>React<span className="text-cyan-400">Bits</span></span>
                </div>
              ),
              href: "https://reactbits.dev",
              title: "ReactBits",
              ariaLabel: "ReactBits Website",
            },
          ]}
          speed={80}
          direction="left"
          logoHeight={40}
          gap={64}
          scaleOnHover
          fadeOut
          hoverSpeed={15}
          ariaLabel="Tech stack used in this project"
          className="[--logoloop-fadeColorAuto:#ffffff] dark:[--logoloop-fadeColorAuto:#0f172a]"
        />
      </div>

      <div className="mt-4 text-center text-xs text-slate-300 dark:text-slate-600">
        SmartHome Control Center · All systems operational
      </div>
    </div>
  );
}
