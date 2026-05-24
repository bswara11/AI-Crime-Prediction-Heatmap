import CrimeMap from "./CrimeMap"
import {
  ShieldAlert,
  MapPinned,
  Siren
} from "lucide-react"

import { useEffect, useState } from "react"
import axios from "axios"
import AnalyticsChart from "./AnalyticsChart"
import PredictionPanel from "./PredictionPanel"
import SearchPanel from "./SearchPanel"

const Dashboard = () => {

  const [stats, setStats] = useState({
    total_crimes: 0,
    high_risk_areas: 0,
    predicted_hotspots: 0,
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/crimes`
)
      

      setStats(response.data)

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="flex-1 p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-black min-h-screen">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          Crime Analytics Dashboard
        </h1>

        <p className="text-slate-400 mt-2">
          Monitor crime hotspots and predictive risk analysis in real-time.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        {/* Total Crimes */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-105 transition-all duration-300">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400">Total Crimes</p>

              <h2 className="text-4xl font-bold mt-3 text-white">
                {stats.total_crimes}
              </h2>
            </div>

            <div className="bg-red-500/20 p-4 rounded-2xl">
              <Siren className="text-red-500" size={30} />
            </div>
          </div>

        </div>

        {/* High Risk */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-105 transition-all duration-300">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400">High Risk Areas</p>

              <h2 className="text-4xl font-bold mt-3 text-red-500">
                {stats.high_risk_areas}
              </h2>
            </div>

            <div className="bg-orange-500/20 p-4 rounded-2xl">
              <ShieldAlert className="text-orange-400" size={30} />
            </div>
          </div>

        </div>

        {/* Predictions */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-lg hover:scale-105 transition-all duration-300">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400">Predicted Hotspots</p>

              <h2 className="text-4xl font-bold mt-3 text-yellow-400">
                {stats.predicted_hotspots}
              </h2>
            </div>

            <div className="bg-yellow-500/20 p-4 rounded-2xl">
              <MapPinned className="text-yellow-300" size={30} />
            </div>
          </div>

        </div>
      </div>

      <CrimeMap />

      <AnalyticsChart />

      <PredictionPanel />

      <SearchPanel />

    </div>
  )
}

export default Dashboard
