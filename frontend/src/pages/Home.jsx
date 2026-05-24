import { useState } from "react"

import Settings from "./Settings"
import Dashboard from "../components/Dashboard"
import AnalyticsChart from "../components/AnalyticsChart"
import PredictionPanel from "../components/PredictionPanel"
import Login from "./Login"
import { motion, AnimatePresence } from "framer-motion"


import {
  Map,
  BarChart3,
  ShieldAlert,
  Settings as SettingsIcon,
} from "lucide-react"

const Home = () => {

  const [activeTab, setActiveTab] = useState("heatmap")
  const [isLoggedIn, setIsLoggedIn] = useState(
  !!localStorage.getItem("token")
)
  const sidebarItems = [
    {
      id: "heatmap",
      label: "Heatmap",
      icon: <Map size={22} />,
    },

    {
      id: "analytics",
      label: "Analytics",
      icon: <BarChart3 size={22} />,
    },

    {
      id: "predictions",
      label: "Predictions",
      icon: <ShieldAlert size={22} />,
    },

    {
      id: "settings",
      label: "Settings",
      icon: <SettingsIcon size={22} />,
    },
  ]
if (!isLoggedIn) {
  return <Login setIsLoggedIn={setIsLoggedIn} />
}
  return (

    <div className="flex min-h-screen bg-black text-white">

      {/* Sidebar */}
      <div className="w-[260px] bg-slate-950 border-r border-white/10 p-6 flex flex-col">

        {/* Logo */}
        <div className="mb-12">

          <h1 className="text-3xl font-bold bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">
            Heatmap
          </h1>

          <p className="text-slate-400 mt-2 text-sm">
            AI Crime Intelligence
          </p>

        </div>

        {/* Navigation */}
        <div className="space-y-4">

          {sidebarItems.map((item) => (

            <button
              key={item.id}

              onClick={() => setActiveTab(item.id)}

              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300

              ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg shadow-red-500/20"
                  : "bg-white/5 hover:bg-white/10 text-slate-300"
              }
              `}
            >

              {item.icon}

              <span className="font-medium">
                {item.label}
              </span>

            </button>
          ))}

        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">

        {/* Top Bar */}
        <div className="flex items-center justify-between px-10 py-6 border-b border-white/10 bg-black/40 backdrop-blur-lg sticky top-0 z-50">

          <h2 className="text-4xl font-bold capitalize">
            {activeTab}
          </h2>

          <button
  onClick={() => {

    localStorage.removeItem("token")

    setIsLoggedIn(false)
  }}

  className="bg-gradient-to-r from-red-500 to-orange-500 px-6 py-3 rounded-2xl font-bold shadow-lg shadow-red-500/20 hover:scale-105 transition-all"
>
  Logout
</button>

        </div>

        {/* Dynamic Pages */}
<div className="p-8 overflow-hidden">

  <AnimatePresence mode="wait">

    <motion.div
      key={activeTab}

      initial={{
        opacity: 0,
        y: 30,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      exit={{
        opacity: 0,
        y: -30,
      }}

      transition={{
        duration: 0.4,
      }}
    >

      {activeTab === "heatmap" && (
        <Dashboard />
      )}

      {activeTab === "analytics" && (
        <AnalyticsChart />
      )}

      {activeTab === "predictions" && (
        <PredictionPanel />
      )}

      {activeTab === "settings" && (
        <Settings />
      )}

    </motion.div>

  </AnimatePresence>

</div>

      </div>

    </div>
  )
}

export default Home