import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"

import { useEffect, useState } from "react"
import axios from "axios"

const AnalyticsChart = () => {

  const [data, setData] = useState([])

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/crimes`
)
      

      setData(response.data)

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 mt-8">

      <h2 className="text-2xl font-bold text-white mb-6">
        Crime Trends Analysis
      </h2>

      <ResponsiveContainer width="100%" height={350}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

          <XAxis dataKey="month" stroke="#94a3b8" />

          <YAxis stroke="#94a3b8" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="crimes"
            stroke="#ef4444"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  )
}

export default AnalyticsChart