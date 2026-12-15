import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const AnalyticsChart = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    axios
      .get(`${API_BASE_URL}/analytics`)
      .then((response) => {
        if (!active) return;
        setData(Array.isArray(response.data) ? response.data : []);
        setError("");
      })
      .catch((requestError) => {
        console.error("Unable to load crime analytics:", requestError);
        if (active) setError("Crime trend data is currently unavailable.");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 mt-8">
      <h2 className="text-2xl font-bold text-white mb-2">Crime Trends Analysis</h2>
      <p className="text-sm text-slate-400 mb-6">Recorded incidents grouped by calendar month.</p>

      {error ? (
        <p className="text-red-300 py-12 text-center">{error}</p>
      ) : data.length === 0 ? (
        <p className="text-slate-400 py-12 text-center">No monthly analytics data available.</p>
      ) : (
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data} margin={{ top: 8, right: 20, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 12 }} />
            <YAxis stroke="#94a3b8" allowDecimals={false} />
            <Tooltip
              contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: 12 }}
              labelStyle={{ color: "#e2e8f0" }}
            />
            <Line
              type="monotone"
              dataKey="crimes"
              name="Crimes"
              stroke="#ef4444"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default AnalyticsChart;
