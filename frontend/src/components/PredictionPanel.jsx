import { useState } from "react";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const PredictionPanel = () => {
  const [formData, setFormData] = useState({
    Traffic_Congestion_Level: 5,
    Nearby_CCTV_Cameras: 2,
    Public_Complaints: 10,
    Num_Police_Stations_Nearby: 1,
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: Number(value),
    }));
  };

  const predictCrime = async () => {
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, formData);
      setPrediction(Number(response.data?.predicted_crime_severity));
    } catch (requestError) {
      console.error("Crime prediction failed:", requestError);
      setError("Prediction failed. Check that the backend model and API are running.");
    } finally {
      setLoading(false);
    }
  };

  const resultIsValid = Number.isFinite(prediction);

  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 mt-8">
      <h2 className="text-3xl font-bold text-white mb-6">AI Crime Severity Prediction</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="traffic" className="text-slate-300">Traffic Congestion</label>
          <input id="traffic" type="number" min="0" name="Traffic_Congestion_Level" value={formData.Traffic_Congestion_Level} onChange={handleChange} className="w-full mt-2 p-3 rounded-xl bg-slate-900 border border-slate-700 text-white" />
        </div>
        <div>
          <label htmlFor="cctv" className="text-slate-300">Nearby CCTV Cameras</label>
          <input id="cctv" type="number" min="0" name="Nearby_CCTV_Cameras" value={formData.Nearby_CCTV_Cameras} onChange={handleChange} className="w-full mt-2 p-3 rounded-xl bg-slate-900 border border-slate-700 text-white" />
        </div>
        <div>
          <label htmlFor="complaints" className="text-slate-300">Public Complaints</label>
          <input id="complaints" type="number" min="0" name="Public_Complaints" value={formData.Public_Complaints} onChange={handleChange} className="w-full mt-2 p-3 rounded-xl bg-slate-900 border border-slate-700 text-white" />
        </div>
        <div>
          <label htmlFor="police" className="text-slate-300">Police Stations Nearby</label>
          <input id="police" type="number" min="0" name="Num_Police_Stations_Nearby" value={formData.Num_Police_Stations_Nearby} onChange={handleChange} className="w-full mt-2 p-3 rounded-xl bg-slate-900 border border-slate-700 text-white" />
        </div>
      </div>

      <button
        onClick={predictCrime}
        disabled={loading}
        className="mt-8 bg-gradient-to-r from-red-500 to-orange-500 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-lg shadow-red-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Predicting..." : "Predict Crime Severity"}
      </button>

      {error && <p className="mt-5 text-red-300">{error}</p>}

      {resultIsValid && (
        <div className={`mt-8 p-6 rounded-2xl border ${prediction < 4 ? "bg-green-500/10 border-green-500/30" : prediction < 7 ? "bg-yellow-500/10 border-yellow-500/30" : "bg-red-500/10 border-red-500/30"}`}>
          <h3 className="text-xl text-slate-300">Predicted Severity</h3>
          <p className={`text-5xl font-bold mt-3 ${prediction < 4 ? "text-green-400" : prediction < 7 ? "text-yellow-300" : "text-red-400"}`}>
            {prediction.toFixed(2)} / 10
          </p>
          <p className="mt-4 text-lg font-semibold">
            {prediction < 4 ? "🟢 Lower predicted severity" : prediction < 7 ? "🟡 Moderate predicted severity" : "🔴 Higher predicted severity"}
          </p>
          <p className="mt-2 text-xs text-slate-400">Model output is an estimate for decision support, not a prediction about an individual.</p>
        </div>
      )}
    </div>
  );
};

export default PredictionPanel;
