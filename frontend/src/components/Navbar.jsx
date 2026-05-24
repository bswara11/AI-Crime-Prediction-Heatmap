const Navbar = () => {
  return (
    <div className="w-full h-20 bg-black/40 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-8">

      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">
          Crime Prediction Heatmap
        </h1>

        <p className="text-slate-400 text-sm">
          AI Powered Crime Intelligence System
        </p>
      </div>

      <button className="bg-gradient-to-r from-red-500 to-orange-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-red-500/20">
        Admin Login
      </button>

    </div>
  )
}

export default Navbar