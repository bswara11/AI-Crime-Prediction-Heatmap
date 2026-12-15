import CrimeMap from "./CrimeMap";
import { ShieldAlert, MapPinned, Siren } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import AnalyticsChart from "./AnalyticsChart";
import PredictionPanel from "./PredictionPanel";
import SearchPanel from "./SearchPanel";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_crimes: 0,
    high_risk_areas: 0,
    predicted_hotspots: 0,
  });
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    let active = true;

    axios
      .get(`${API_BASE_URL}/stats`)
      .then((response) => {
        if (!active) return;
        setStats({
          total_crimes: Number(response.data?.total_crimes) || 0,
          high_risk_areas: Number(response.data?.high_risk_areas) || 0,
          predicted_hotspots: Number(response.data?.predicted_hotspots) || 0,
        });
        setStatsError("");
      })
      .catch((error) => {
        console.error("Unable to load dashboard statistics:", error);
        if (active) setStatsError("Statistics unavailable. Check the backend connection.");
      });

    return () => {
      active = false;
    };
  }, []);

  const cards = [
    {
      label: "Total Crimes",
      value: stats.total_crimes,
      icon: Siren,
      valueClass: "text-white",
      iconClass: "text-red-500",
      backgroundClass: "bg-red-500/20",
    },
    {
      label: "High Risk Records",
      value: stats.high_risk_areas,
      icon: ShieldAlert,
      valueClass: "text-red-500",
      iconClass: "text-orange-400",
      backgroundClass: "bg-orange-500/20",
    },
    {
      label: "High Severity Records",
      value: stats.predicted_hotspots,
      icon: MapPinned,
      valueClass: "text-yellow-400",
      iconClass: "text-yellow-300",
      backgroundClass: "bg-yellow-500/20",
    },
  ];

  return (
    <div className="flex-1 p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-black min-h-screen">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">Crime Analytics Dashboard</h1>
        <p className="text-slate-400 mt-2">
          Explore recorded crime incidents, geographic patterns, and model-based risk estimates.
        </p>
        {statsError && <p className="text-sm text-red-300 mt-2">{statsError}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {cards.map(({ label, value, icon: Icon, valueClass, iconClass, backgroundClass }) => (
          <div key={label} className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400">{label}</p>
                <h2 className={`text-4xl font-bold mt-3 ${valueClass}`}>{value.toLocaleString()}</h2>
              </div>
              <div className={`p-4 rounded-2xl ${backgroundClass}`}>
                <Icon className={iconClass} size={30} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <CrimeMap />
      <AnalyticsChart />
      <PredictionPanel />
      <SearchPanel />
    </div>
  );
};

export default Dashboard;
