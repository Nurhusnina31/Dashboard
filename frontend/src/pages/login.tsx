import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Eye, EyeOff } from "lucide-react"

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Temporary frontend login
    navigate("user/dashboard")
  }

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
<div className="hidden md:flex w-1/2 bg-blue-950 items-center justify-center">

  <div className="text-center">

    <h1 className="text-4xl font-bold text-blue-900 mb-4">
      Monitoring System
    </h1>

    <p className="text-gray-600">
      Environmental Monitoring Dashboard
    </p>

  </div>

</div>


{/* RIGHT SIDE */}
<div className="w-full md:w-1/2 bg-white flex items-center justify-center">

        <div className="w-full max-w-md px-8">

          {/* Temporary logo placeholder */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-blue-900 font-bold">
              LOGO
            </div>
          </div>

          <h1 className="text-4xl font-bold text-white mb-3">
            Welcome !
          </h1>

          <p className="text-gray-400 mb-10">
            Enter your credentials to access the monitoring system.
          </p>


          <form onSubmit={handleLogin}>

            {/* EMAIL */}
            <div className="mb-6">

              <label className="block text-left text-gray-300 mb-2">
                Email Address
              </label>

              <input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="
                  w-full
                  px-4
                  py-3
                  bg-transparent
                  text-black
                  border
                  border-gray-600
                  rounded-lg
                  placeholder-gray-500
                  focus:outline-none
                  focus:border-green-500
                "
              />

            </div>


            {/* PASSWORD */}
            <div className="mb-5">

              <label className="block text-left text-gray-300 mb-2">
                Password
              </label>

              <div className="relative">

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="
                    w-full
                    px-4
                    py-3
                    pr-16
                    bg-transparent
                    text-black
                    border
                    border-gray-600
                    rounded-lg
                    placeholder-gray-500
                    focus:outline-none
                    focus:border-green-500
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    hover:text-black
                  "
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>

              </div>

            </div>


            {/* REMEMBER ME */}
            <div className="flex items-center justify-between mb-7">

              <label className="flex items-center gap-2 text-gray-300 text-sm">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4"
                />

                Remember me

              </label>


              <a
                href="/forgot-password"
                className="text-sm text-black-400 hover:underline"
              >
                Forgot password?
              </a>

            </div>


            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="
                w-full
                py-3
                bg-green-600
                text-white
                font-semibold
                rounded-lg
                hover:bg-green-700
                transition
              "
            >
              Log In
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Login