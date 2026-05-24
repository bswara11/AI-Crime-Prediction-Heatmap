import { useState } from "react"
import axios from "axios"

const Login = ({ setIsLoggedIn }) => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [error, setError] = useState("")

  const handleLogin = async () => {

  try {

    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/login`,
      {
        email,
        password,
      }
    )

    console.log(response.data)

    if (response.data.success === true) {
        console.log("LOGIN SUCCESS")
        console.log(response.data)
      localStorage.setItem(
        "token",
        response.data.token
      )

      setIsLoggedIn(true)
    }

    else {

      setError("Invalid credentials")
    }

  } catch (error) {

    console.log(error)

    setError("Server error")
  }
}

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6">

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">

        <h1 className="text-4xl font-bold text-white mb-3 text-center">
          Admin Login
        </h1>

        <p className="text-slate-400 text-center mb-8">
          AI Crime Intelligence Dashboard
        </p>

        {/* Email */}
        <div className="mb-6">

          <label className="text-slate-300">
            Email
          </label>

          <input
            type="email"

            value={email}

            onChange={(e) => setEmail(e.target.value)}

            className="w-full mt-2 p-4 rounded-2xl bg-slate-900 border border-slate-700 text-white"
          />

        </div>

        {/* Password */}
        <div className="mb-6">

          <label className="text-slate-300">
            Password
          </label>

          <input
            type="password"

            value={password}

            onChange={(e) => setPassword(e.target.value)}

            className="w-full mt-2 p-4 rounded-2xl bg-slate-900 border border-slate-700 text-white"
          />

        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 text-red-400">
            {error}
          </div>
        )}

        {/* Button */}
        <button
          onClick={handleLogin}

          className="w-full bg-gradient-to-r from-red-500 to-orange-500 py-4 rounded-2xl font-bold hover:scale-105 transition-all"
        >
          Login
        </button>

      </div>

    </div>
  )
}

export default Login