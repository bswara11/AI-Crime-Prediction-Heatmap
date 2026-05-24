import { useState } from "react"
import axios from "axios"

const SearchPanel = () => {

  const [area, setArea] = useState("")

  const [result, setResult] = useState(null)

  const searchArea = async () => {

    try {

      const response = await axios.get(
        `http://127.0.0.1:8000/search-area/${area}`
      )

      setResult(response.data)

    } catch (error) {
      console.log(error)
    }
  }

  return (

    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 mt-8">

      <h2 className="text-3xl font-bold text-white mb-6">
        Area Crime Intelligence
      </h2>

      {/* Search Box */}
      <div className="flex gap-4">

        <input
          type="text"

          placeholder="Search area like Juhu, Bandra..."

          value={area}

          onChange={(e) => setArea(e.target.value)}

          className="flex-1 p-4 rounded-2xl bg-slate-900 border border-slate-700 text-white"
        />

        <button
          onClick={searchArea}

          className="bg-gradient-to-r from-red-500 to-orange-500 px-8 rounded-2xl font-bold hover:scale-105 transition-all"
        >
          Search
        </button>

      </div>

      {/* Results */}
      {result && !result.message && (

        <div className="mt-8 bg-black/30 border border-white/10 rounded-2xl p-6">

          <h3 className="text-2xl font-bold text-white">
            📍 {result.area}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

            <div className="bg-white/5 rounded-2xl p-5">
              <p className="text-slate-400">
                Most Common Crime
              </p>

              <h4 className="text-2xl font-bold mt-2 text-red-400">
                {result.top_crime}
              </h4>
            </div>

            <div className="bg-white/5 rounded-2xl p-5">
              <p className="text-slate-400">
                Risk Level
              </p>

              <h4 className="text-2xl font-bold mt-2 text-yellow-300">
                {result.risk_level}
              </h4>
            </div>

            <div className="bg-white/5 rounded-2xl p-5">
              <p className="text-slate-400">
                Average Severity
              </p>

              <h4 className="text-2xl font-bold mt-2 text-white">
                {result.average_severity}
              </h4>
            </div>

            <div className="bg-white/5 rounded-2xl p-5">
              <p className="text-slate-400">
                Total Crimes
              </p>

              <h4 className="text-2xl font-bold mt-2 text-orange-400">
                {result.total_crimes}
              </h4>
            </div>

          </div>

        </div>
      )}

      {/* Not Found */}
      {result?.message && (

        <div className="mt-8 p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400">

          ❌ Area not found

        </div>
      )}

    </div>
  )
}

export default SearchPanel