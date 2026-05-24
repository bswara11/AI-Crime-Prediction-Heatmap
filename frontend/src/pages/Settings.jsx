const Settings = () => {

  return (

    <div className="p-10 text-white min-h-screen bg-slate-950">

      <h1 className="text-4xl font-bold mb-8">
        Settings
      </h1>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

        <h2 className="text-2xl font-semibold mb-6">
          Dashboard Settings
        </h2>

        <div className="space-y-6">

          <div>
            <label className="block mb-2 text-slate-300">
              Theme
            </label>

            <select className="bg-slate-900 border border-slate-700 p-3 rounded-xl w-full">

              <option>Dark</option>
              <option>Light</option>

            </select>
          </div>

          <div>
            <label className="block mb-2 text-slate-300">
              Alert Sensitivity
            </label>

            <input
              type="range"
              min="1"
              max="10"
              className="w-full"
            />
          </div>

        </div>

      </div>

    </div>
  )
}

export default Settings