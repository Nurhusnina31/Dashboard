import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Temporary login for frontend development
    console.log("Email:", email)
    console.log("Password:", password)
    console.log("Remember me:", rememberMe)

    // Go to Overview page
    navigate("/overview")
  }

  return (
    <div>
      <h1>Welcome Back</h1>

      <p>Enter your credentials to access the monitoring system.</p>

      <form onSubmit={handleLogin}>

        <div>
          <label >
            Email Address
          </label>

          <br />

          <input
            id="email"
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>
            Password
          </label>

          <br />

          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <br />

        <div>
          <label>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />

            Remember me
          </label>
        </div>

        <br />

        <a href="forgot-password">
          Forgot password?
        </a>

        <br />
        <br />

        <button type="submit">
          Log In
        </button>

      </form>
    </div>
  )
}

export default Login