import { useState } from "react"
import axios from "axios"

const PredictionPanel = () => {

  const [formData, setFormData] = useState({
    Traffic_Congestion_Level: 5,
    Nearby_CCTV_Cameras: 2,
    Public_Complaints: 10,
    Num_Police_Stations_Nearby: 1,
  })

  const [prediction, setPrediction] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: Number(e.target.value)
    })
  }

  const predictCrime = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        formData
      )

      setPrediction(
        response.data.predicted_crime_severity
      )

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 mt-8">

      {/* Heading */}
      <h2 className="text-3xl font-bold text-white mb-6">
        AI Crime Severity Prediction
      </h2>

      {/* Input Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Traffic */}
        <div>
          <label className="text-slate-300">
            Traffic Congestion
          </label>

          <input
            type="number"
            name="Traffic_Congestion_Level"
            value={formData.Traffic_Congestion_Level}
            onChange={handleChange}
            className="w-full mt-2 p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
          />
        </div>

        {/* CCTV */}
        <div>
          <label className="text-slate-300">
            Nearby CCTV Cameras
          </label>

          <input
            type="number"
            name="Nearby_CCTV_Cameras"
            value={formData.Nearby_CCTV_Cameras}
            onChange={handleChange}
            className="w-full mt-2 p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
          />
        </div>

        {/* Complaints */}
        <div>
          <label className="text-slate-300">
            Public Complaints
          </label>

          <input
            type="number"
            name="Public_Complaints"
            value={formData.Public_Complaints}
            onChange={handleChange}
            className="w-full mt-2 p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
          />
        </div>

        {/* Police */}
        <div>
          <label className="text-slate-300">
            Police Stations Nearby
          </label>

          <input
            type="number"
            name="Num_Police_Stations_Nearby"
            value={formData.Num_Police_Stations_Nearby}
            onChange={handleChange}
            className="w-full mt-2 p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
          />
        </div>

      </div>

      {/* Predict Button */}
      <button
        onClick={predictCrime}
        className="mt-8 bg-gradient-to-r from-red-500 to-orange-500 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-lg shadow-red-500/20"
      >
        Predict Crime Severity
      </button>

      {/* Prediction Result */}
      {prediction && (

        <div
          className={`mt-8 p-6 rounded-2xl border transition-all duration-500

          ${
            prediction < 4
              ? "bg-green-500/10 border-green-500/30"
              : prediction < 7
              ? "bg-yellow-500/10 border-yellow-500/30"
              : "bg-red-500/10 border-red-500/30"
          }
          `}
        >

          <h3 className="text-xl text-slate-300">
            Predicted Severity
          </h3>

          <p
            className={`text-5xl font-bold mt-3

            ${
              prediction < 4
                ? "text-green-400"
                : prediction < 7
                ? "text-yellow-300"
                : "text-red-400"
            }
            `}
          >
            {prediction}
          </p>

          <p className="mt-4 text-lg font-semibold">

            {
              prediction < 4
                ? "🟢 Low Risk Area"
                : prediction < 7
                ? "🟡 Moderate Risk Area"
                : "🔴 High Risk Area"
            }

          </p>

        </div>
      )}

    </div>
  )
}

export default PredictionPanel