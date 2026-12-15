import { useState } from "react";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const SearchPanel = () => {
  const [area, setArea] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchArea = async () => {
    const query = area.trim();
    if (!query) {
      setError("Enter an area name to search.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.get(
        `${API_BASE_URL}/search-area/${encodeURIComponent(query)}`
      );
      if (response.data?.message) {
        setError(response.data.message);
      } else {
        setResult(response.data);
      }
    } catch (requestError) {
      console.error("Area search failed:", requestError);
      setError("Area search failed. Check the backend connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 mt-8">
      <h2 className="text-3xl font-bold text-white mb-6">Area Crime Intelligence</h2>

      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search area like Juhu, Bandra..."
          value={area}
          onChange={(event) => setArea(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") searchArea();
          }}
          className="flex-1 p-4 rounded-2xl bg-slate-900 border border-slate-700 text-white"
        />
        <button
          onClick={searchArea}
          disabled={loading}
          className="bg-gradient-to-r from-red-500 to-orange-500 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all disabled:opacity-60"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="mt-5 text-red-300">{error}</p>}

      {result && (
        <div className="mt-8 bg-black/30 border border-white/10 rounded-2xl p-6">
          <h3 className="text-2xl font-bold text-white">📍 {result.area}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-white/5 rounded-2xl p-5">
              <p className="text-slate-400">Most Common Crime</p>
              <h4 className="text-2xl font-bold mt-2 text-red-400">{result.top_crime}</h4>
            </div>
            <div className="bg-white/5 rounded-2xl p-5">
              <p className="text-slate-400">Risk Level (average historical severity)</p>
              <h4 className="text-2xl font-bold mt-2 text-yellow-300">{result.risk_level}</h4>
            </div>
            <div className="bg-white/5 rounded-2xl p-5">
              <p className="text-slate-400">Average Severity</p>
              <h4 className="text-2xl font-bold mt-2 text-white">{result.average_severity} / 10</h4>
            </div>
            <div className="bg-white/5 rounded-2xl p-5">
              <p className="text-slate-400">Total Crimes</p>
              <h4 className="text-2xl font-bold mt-2 text-orange-400">{result.total_crimes}</h4>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPanel;
