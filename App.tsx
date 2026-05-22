import { useState, useEffect, useRef } from "react";
import mqtt, { MqttClient } from "mqtt";
import Login from "./components/Login";
import LoadingScreen from "./components/LoadingScreen";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import { ToastContainer, useToast } from "./components/Toast";
import { type Light } from "./components/LightCard";

export type Theme = "dark" | "light";

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "warning" | "error" | "info";
}

const initialLights: Light[] = [
  { id: "indoor1", name: "Indoor Light 1", location: "Living Room", isOn: true },
  { id: "indoor2", name: "Indoor Light 2", location: "Bedroom", isOn: false },
  { id: "outdoor1", name: "Outdoor Light 1", location: "Front Yard", isOn: true },
  { id: "outdoor2", name: "Outdoor Light 2", location: "Back Porch", isOn: false },
];

function AppInner() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("smarthome-theme") as Theme | null;
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Lifted states
  const [lights, setLights] = useState<Light[]>(initialLights);
  const [doorStatus, setDoorStatus] = useState<"open" | "closed">("closed");
  const mqttClientRef = useRef<MqttClient | null>(null);

  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    // Connect to HiveMQ Cloud via WebSockets
    const client = mqtt.connect("wss://180f6fc9c28541db921e586516204549.s1.eu.hivemq.cloud:8884/mqtt", {
      username: "chandra",
      password: "Chandra1234*",
      clientId: `react-client-${Math.random().toString(16).substring(2, 8)}`,
      protocolVersion: 4,
    });

    client.on("connect", () => {
      console.log("MQTT Connected");
      client.subscribe("servo/status");
    });

    client.on("message", (topic, message) => {
      const msg = message.toString();
      if (topic === "servo/status") {
        if (msg === "OPEN") {
          setDoorStatus("open");
        } else if (msg === "CLOSE") {
          setDoorStatus("closed");
        }
      }
    });

    client.on("error", (err) => {
      console.error("MQTT Error:", err);
    });

    mqttClientRef.current = client;

    return () => {
      client.end();
    };
  }, []);

  const sendDoorCommand = (command: "OPEN" | "CLOSE") => {
    // Selalu ubah state lokal agar bisa didemokan secara offline/tanpa terhubung ke IoT
    setDoorStatus(command === "OPEN" ? "open" : "closed");

    if (mqttClientRef.current && mqttClientRef.current.connected) {
      mqttClientRef.current.publish("servo/control", command);
    } else {
      addToast(`Offline Mode: Pintu berhasil di${command === "OPEN" ? "buka" : "kunci"} secara lokal`, "info");
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("smarthome-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsLoggedIn(true);
    }, 2500);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setSidebarOpen(false);
    addToast("Logged out successfully", "info");
  };

  if (isLoading) return <LoadingScreen />;

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} theme={theme} />;
  }

  return (
    <div className="h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300 flex overflow-hidden">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
        lights={lights}
      />
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Dashboard
            addToast={addToast}
            lights={lights}
            setLights={setLights}
            doorStatus={doorStatus}
            sendDoorCommand={sendDoorCommand}
          />
        </main>
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default function App() {
  return <AppInner />;
}
