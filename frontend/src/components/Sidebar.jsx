import {
  Map,
  BarChart3,
  ShieldAlert,
  Settings
} from "lucide-react"

const Sidebar = () => {
  return (
    <div className="w-72 min-h-screen bg-black/40 backdrop-blur-xl border-r border-white/10 p-6">

      <div className="mt-10 space-y-4">

        <div className="flex items-center gap-4 p-4 rounded-2xl bg-red-500/20 text-red-400 cursor-pointer">
          <Map />
          <span className="text-lg">Heatmap</span>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer">
          <BarChart3 />
          <span className="text-lg">Analytics</span>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer">
          <ShieldAlert />
          <span className="text-lg">Predictions</span>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer">
          <Settings />
          <span className="text-lg">Settings</span>
        </div>

      </div>

    </div>
  )
}

export default Sidebar