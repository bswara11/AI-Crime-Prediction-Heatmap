import { useEffect, useState } from "react"

import {
  MapContainer,
  TileLayer,
  Popup,
  useMap,
  CircleMarker,
} from "react-leaflet"

import axios from "axios"
import L from "leaflet"
import "leaflet.heat"

const Heatmap = ({ points }) => {

  const map = useMap()

  useEffect(() => {

    const heatLayer = L.heatLayer(points, {
      radius: 25,
      blur: 20,
      maxZoom: 17,
    })

    heatLayer.addTo(map)

    return () => {
      map.removeLayer(heatLayer)
    }

  }, [map, points])

  return null
}

const CrimeMap = () => {

  const [crimeData, setCrimeData] = useState([])

  const [selectedCrime, setSelectedCrime] = useState("All")

  const [selectedLocation, setSelectedLocation] = useState("All")

  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    fetchCrimeData()
  }, [])

  const fetchCrimeData = async () => {

    try {

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/crimes`
)

      setCrimeData(response.data)

    } catch (error) {
      console.log(error)
    }
  }

  // Filtering
  const filteredCrimes = crimeData.filter((crime) => {

    const matchesCrime =
      selectedCrime === "All"
      || crime.crime === selectedCrime

    const matchesLocation =
      selectedLocation === "All"
      || crime.location === selectedLocation

    return matchesCrime && matchesLocation
  })

  // Heatmap points
  const heatmapData = filteredCrimes.map((crime) => [
    crime.lat,
    crime.lng,
    crime.intensity,
  ])

  return (

    <div className="relative w-full h-[650px] rounded-[30px] overflow-hidden border border-white/10 shadow-2xl">

      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}

        className="absolute top-5 left-5 z-[1000]
        bg-black/70 text-white px-5 py-3 rounded-2xl
        backdrop-blur-lg border border-white/10
        hover:scale-105 transition-all"
      >
        {darkMode ? "☀️ Light Map" : "🌙 Dark Map"}
      </button>

      {/* Crime Filter */}
      <div className="absolute top-20 left-5 z-[1000]">

        <select
          value={selectedCrime}

          onChange={(e) =>
            setSelectedCrime(e.target.value)
          }

          className="bg-black/70 text-white
          px-5 py-3 rounded-2xl
          backdrop-blur-lg border border-white/10"
        >

          <option value="All">
            All Crimes
          </option>

          {
            [...new Set(
              crimeData.map(
                (crime) => crime.crime
              )
            )].map((crimeType) => (

              <option
                key={crimeType}
                value={crimeType}
              >
                {crimeType}
              </option>
            ))
          }

        </select>

      </div>

      {/* Location Filter */}
      <div className="absolute top-20 left-64 z-[1000]">

        <select
          value={selectedLocation}

          onChange={(e) =>
            setSelectedLocation(e.target.value)
          }

          className="bg-black/70 text-white
          px-5 py-3 rounded-2xl
          backdrop-blur-lg border border-white/10"
        >

          <option value="All">
            All Areas
          </option>

          {
            [...new Set(
              crimeData.map(
                (crime) => crime.location
              )
            )].map((location) => (

              <option
                key={location}
                value={location}
              >
                {location}
              </option>
            ))
          }

        </select>

      </div>

      {/* Filter Summary */}
      <div className="absolute top-40 left-5 z-[1000]
      bg-black/70 backdrop-blur-lg
      border border-white/10
      rounded-2xl px-6 py-4 text-white">

        <p className="text-sm text-slate-400">
          Active Filters
        </p>

        <h3 className="font-bold mt-1">
          {
            selectedCrime === "All"
              ? "All Crimes"
              : selectedCrime
          }
        </h3>

        <p className="mt-1">
          {
            selectedLocation === "All"
              ? "All Areas"
              : selectedLocation
          }
        </p>

        <p className="mt-3 text-orange-400 font-semibold">
          {filteredCrimes.length} hotspots found
        </p>

      </div>

      {/* Legend */}
      <div className="absolute top-5 right-5 z-[1000]
      bg-black/70 backdrop-blur-lg
      border border-white/10
      rounded-2xl p-5 w-56 text-white">

        <h2 className="text-xl font-bold mb-4">
          Crime Severity
        </h2>

        <div className="space-y-4">

          <div className="flex items-center gap-3">

            <div className="w-5 h-5 rounded-full bg-green-500"></div>

            <span>
              Low Risk Area
            </span>

          </div>

          <div className="flex items-center gap-3">

            <div className="w-5 h-5 rounded-full bg-yellow-400"></div>

            <span>
              Moderate Risk
            </span>

          </div>

          <div className="flex items-center gap-3">

            <div className="w-5 h-5 rounded-full bg-red-500"></div>

            <span>
              High Risk Area
            </span>

          </div>

        </div>

      </div>

      {/* Map */}
      <MapContainer
        center={[19.0760, 72.8777]}
        zoom={12}
        scrollWheelZoom={true}
        className="w-full h-full z-0"
      >

        {/* Map Theme */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'

          url={
            darkMode
              ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          }
        />

        {/* Heatmap */}
        <Heatmap points={heatmapData} />

        {/* Crime Markers */}
        {
          filteredCrimes.map((crime) => {

            let color = "green"

            if (crime.intensity > 0.7) {
              color = "red"
            }

            else if (crime.intensity > 0.4) {
              color = "yellow"
            }

            return (

              <CircleMarker
                key={crime.id}

                center={[
                  crime.lat,
                  crime.lng,
                ]}

                radius={12}

                pathOptions={{
                  color: color,
                  fillColor: color,
                  fillOpacity: 0.7,
                }}
              >

                <Popup>

                  <div className="text-black min-w-[220px]">

                    <h2 className="font-bold text-lg">
                      🚨 {crime.crime}
                    </h2>

                    <p className="mt-2">

                      <span className="font-semibold">
                        Area:
                      </span>

                      {" "}
                      {crime.location}

                    </p>

                    <p className="mt-2">

                      <span className="font-semibold">
                        Severity:
                      </span>

                      {" "}
                      {(crime.intensity * 10).toFixed(1)}

                    </p>

                    <div className="mt-4 p-3 rounded-xl
                    bg-red-100 border border-red-200">

                      <p className="font-semibold text-red-700">
                        Most Common Crime:
                      </p>

                      <p>
                        {crime.crime}
                      </p>

                      <p className="mt-2 font-semibold text-red-700">
                        Risk Level:
                      </p>

                      <p>
                        {
                          crime.intensity > 0.7
                            ? "High Risk"
                            : crime.intensity > 0.4
                            ? "Moderate Risk"
                            : "Low Risk"
                        }
                      </p>

                    </div>

                  </div>

                </Popup>

              </CircleMarker>
            )
          })
        }

      </MapContainer>

    </div>
  )
}

export default CrimeMap