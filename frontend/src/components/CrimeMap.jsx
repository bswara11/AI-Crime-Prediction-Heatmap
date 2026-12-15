import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Popup,
  useMap,
  CircleMarker,
} from "react-leaflet";
import axios from "axios";
import L from "leaflet";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function MapViewport({ crimes }) {
  const map = useMap();

  useEffect(() => {
    const bounds = crimes.map((crime) => [
      Number(crime.lat),
      Number(crime.lng),
    ]);

    // Leaflet sometimes initializes before its parent has its final size.
    let frameId;
    let attempts = 0;
    const resizeAndFit = () => {
      map.invalidateSize({ pan: false });
      const size = map.getSize();

      if ((!size.x || !size.y) && attempts < 10) {
        attempts += 1;
        frameId = requestAnimationFrame(resizeAndFit);
        return;
      }

      if (!size.x || !size.y || bounds.length === 0) return;

      if (bounds.length === 1) {
        map.setView(bounds[0], 13);
      } else {
        map.fitBounds(bounds, {
          padding: [48, 48],
          maxZoom: 13,
          animate: false,
        });
      }
    };

    frameId = requestAnimationFrame(resizeAndFit);

    const container = map.getContainer();
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => map.invalidateSize({ pan: false }))
        : null;

    observer?.observe(container);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      observer?.disconnect();
    };
  }, [crimes, map]);

  return null;
}

function Heatmap({ points }) {
  const map = useMap();

  useEffect(() => {
    let cancelled = false;
    let heatLayer = null;
    let frameId = null;
    let attempts = 0;

    const addHeatLayerWhenReady = () => {
      if (cancelled) return;

      map.invalidateSize({ pan: false });
      const size = map.getSize();

      // Wait for Leaflet's container to have a measurable size.
      if ((!size.x || !size.y) && attempts < 10) {
        attempts += 1;
        frameId = requestAnimationFrame(addHeatLayerWhenReady);
        return;
      }

      if (!size.x || !size.y || points.length === 0) return;

      if (typeof L.heatLayer !== "function") {
        console.error("Leaflet.heat did not register L.heatLayer.");
        return;
      }

      heatLayer = L.heatLayer(points, {
        radius: 25,
        blur: 20,
        maxZoom: 17,
        max: 1,
      }).addTo(map);
    };

    const loadHeatPlugin = async () => {
      try {
        // leaflet.heat expects Leaflet on the browser global. Load it only
        // after React has mounted and the Leaflet module is available.
        if (typeof window !== "undefined") {
          window.L = L;
        }
        await import("leaflet.heat");
        if (!cancelled) {
          frameId = requestAnimationFrame(addHeatLayerWhenReady);
        }
      } catch (error) {
        console.error("Unable to initialize the crime heatmap layer:", error);
      }
    };

    loadHeatPlugin();

    return () => {
      cancelled = true;
      if (frameId !== null) cancelAnimationFrame(frameId);
      if (heatLayer && map.hasLayer(heatLayer)) {
        map.removeLayer(heatLayer);
      }
    };
  }, [map, points]);

  return null;
}

const CrimeMap = () => {
  const [crimeData, setCrimeData] = useState([]);
  const [selectedCrime, setSelectedCrime] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [darkMode, setDarkMode] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchCrimeData = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/crimes`);
        const records = Array.isArray(response.data) ? response.data : [];
        if (active) {
          setCrimeData(records);
          setLoadError("");
        }
      } catch (error) {
        console.error("Unable to load crime records:", error);
        if (active) setLoadError("Crime records could not be loaded. Check that the backend is running.");
      }
    };

    fetchCrimeData();
    return () => {
      active = false;
    };
  }, []);

  const filteredCrimes = useMemo(
    () =>
      crimeData.filter((crime) => {
        const matchesCrime =
          selectedCrime === "All" || crime.crime === selectedCrime;
        const matchesLocation =
          selectedLocation === "All" || crime.location === selectedLocation;
        return matchesCrime && matchesLocation;
      }),
    [crimeData, selectedCrime, selectedLocation]
  );

  // The API contract is { id, lat, lng, crime, location, intensity }.
  // Reject missing, non-numeric, and out-of-range coordinates before Leaflet sees them.
  const validCrimes = useMemo(
    () =>
      filteredCrimes.filter((crime) => {
        if (crime.lat === null || crime.lat === undefined || crime.lat === "") return false;
        if (crime.lng === null || crime.lng === undefined || crime.lng === "") return false;

        const lat = Number(crime.lat);
        const lng = Number(crime.lng);

        return (
          Number.isFinite(lat) &&
          Number.isFinite(lng) &&
          lat >= -90 &&
          lat <= 90 &&
          lng >= -180 &&
          lng <= 180
        );
      }),
    [filteredCrimes]
  );

  const heatmapData = useMemo(
    () =>
      validCrimes.map((crime) => {
        const rawIntensity = Number(crime.intensity);
        const intensity = Number.isFinite(rawIntensity)
          ? Math.min(1, Math.max(0, rawIntensity))
          : 0.5;

        return [Number(crime.lat), Number(crime.lng), intensity];
      }),
    [validCrimes]
  );

  const crimeTypes = useMemo(
    () => [...new Set(crimeData.map((crime) => crime.crime).filter(Boolean))].sort(),
    [crimeData]
  );

  const locations = useMemo(
    () => [...new Set(crimeData.map((crime) => crime.location).filter(Boolean))].sort(),
    [crimeData]
  );

  return (
    <div className="relative w-full h-[650px] rounded-[30px] overflow-hidden border border-white/10 shadow-2xl">
      <button
        onClick={() => setDarkMode((current) => !current)}
        className="absolute top-5 left-5 z-[1000] bg-black/80 text-white px-5 py-3 rounded-2xl backdrop-blur-lg border border-white/10 hover:scale-105 transition-all"
      >
        {darkMode ? "☀️ Light Map" : "🌙 Dark Map"}
      </button>

      <div className="absolute top-20 left-5 z-[1000] flex flex-wrap gap-2">
        <select
          value={selectedCrime}
          onChange={(event) => setSelectedCrime(event.target.value)}
          className="bg-black/80 text-white px-4 py-3 rounded-2xl backdrop-blur-lg border border-white/10"
          aria-label="Filter by crime type"
        >
          <option value="All">All Crimes</option>
          {crimeTypes.map((crimeType) => (
            <option key={crimeType} value={crimeType}>{crimeType}</option>
          ))}
        </select>

        <select
          value={selectedLocation}
          onChange={(event) => setSelectedLocation(event.target.value)}
          className="bg-black/80 text-white px-4 py-3 rounded-2xl backdrop-blur-lg border border-white/10"
          aria-label="Filter by area"
        >
          <option value="All">All Areas</option>
          {locations.map((location) => (
            <option key={location} value={location}>{location}</option>
          ))}
        </select>
      </div>

      <div className="absolute top-36 left-5 z-[1000] bg-black/80 backdrop-blur-lg border border-white/10 rounded-2xl px-5 py-3 text-white">
        <p className="text-xs text-slate-400">Matching records</p>
        <p className="font-bold text-orange-400">{validCrimes.length} mapped crimes</p>
        {loadError && <p className="max-w-64 text-xs text-red-300 mt-2">{loadError}</p>}
      </div>

      <div className="absolute top-5 right-5 z-[1000] bg-black/80 backdrop-blur-lg border border-white/10 rounded-2xl p-4 w-48 text-white">
        <h2 className="font-bold mb-3">Crime Severity</h2>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-green-500" />Low risk</div>
          <div className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-yellow-400" />Moderate risk</div>
          <div className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-red-500" />High risk</div>
        </div>
      </div>

      <MapContainer
        center={[23.5, 75]}
        zoom={6}
        minZoom={3}
        maxZoom={18}
        scrollWheelZoom
        zoomControl
        preferCanvas
        className="w-full h-full z-0"
      >
        <MapViewport crimes={validCrimes} />
        <TileLayer
          attribution='&copy; OpenStreetMap contributors &copy; CARTO'
          url={
            darkMode
              ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          }
        />
        <Heatmap points={heatmapData} />

        {validCrimes.map((crime, index) => {
          const rawIntensity = Number(crime.intensity);
          const intensity = Number.isFinite(rawIntensity)
            ? Math.min(1, Math.max(0, rawIntensity))
            : 0.5;
          const color =
            intensity > 0.7 ? "#ef4444" :
            intensity > 0.4 ? "#facc15" : "#22c55e";

          return (
            <CircleMarker
              key={crime.id ?? `${crime.lat}-${crime.lng}-${index}`}
              center={[Number(crime.lat), Number(crime.lng)]}
              radius={5}
              pathOptions={{
                color: "#ffffff",
                weight: 1,
                fillColor: color,
                fillOpacity: 0.9,
              }}
            >
              <Popup>
                <div className="text-black min-w-[180px]">
                  <h2 className="font-bold text-base">🚨 {crime.crime || "Crime record"}</h2>
                  <p className="mt-2"><b>Area:</b> {crime.location || "Unknown"}</p>
                  <p className="mt-1"><b>Severity:</b> {(intensity * 10).toFixed(1)} / 10</p>
                  <p className="mt-1"><b>Risk:</b> {intensity > 0.7 ? "High" : intensity > 0.4 ? "Moderate" : "Low"}</p>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default CrimeMap;
