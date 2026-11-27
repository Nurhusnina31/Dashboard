import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  Leaf,
  Activity,
  Wind,
} from "lucide-react";

import { login } from "../../services/auth.service";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [rememberMe, setRememberMe] = useState(false);

  //let the page show logging in...
  const [isLoading, setIsLoading] = useState(false);
  //let the page display error
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const result = await login({
        email,
        password,
      });

      const token = result.data.token;

      const user = result.data.user;

      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem("token", token);

      storage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed";

      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className=" min-h-screen flex bg-slate-50">
      {/*Left side Branding */}

      <section
        className="
          relative
          hidden
          md:flex
          md:w-[46%]
          lg:w-1/2
          overflow-hidden

          bg-gradient-to-br
          from-[#122452]
          via-[#183b70]
          to-[#0d4f61]

          items-center
          justify-center

          px-12
        "
      >
        {/* Decorative background */}

        <div
          className="
            absolute
            -top-32
            -left-32

            w-80
            h-80

            rounded-full

            bg-cyan-400/10

            blur-3xl
          "
        />

        <div
          className="
            absolute
            -bottom-32
            -right-20

            w-96
            h-96

            rounded-full

            bg-emerald-400/10

            blur-3xl
          "
        />

        <div
          className="
            relative
            z-10

            max-w-lg
          "
        >
          {/* Brand */}

          <div
            className="
              flex
              items-center

              gap-3

              mb-10
            "
          >
            <div
              className="
                w-12
                h-12

                flex
                items-center
                justify-center

                rounded-xl

                bg-white/10

                border
                border-white/15
              "
            >
              <Leaf size={25} className="text-emerald-300" />
            </div>

            <div>
              <strong
                className="
                  block

                  text-white
                  text-lg
                  font-semibold
                "
              >
                LOGO
              </strong>

              <span
                className="
                  text-xs
                  text-blue-200
                "
              >
                Environmental Monitoring
              </span>
            </div>
          </div>

          {/* Main Text */}

          <h1
            className="
              text-4xl
              lg:text-5xl

              font-bold

              leading-tight

              text-white

              mb-5
            "
          >
            Air Monitoring Dashboard
          </h1>

          <p
            className="
              max-w-md

              text-sm
              lg:text-base

              leading-7

              text-blue-100/80

              mb-10
            "
          >
            Access real-time monitoring data, historical readings and
            environmental insights from one centralized platform.
          </p>

          {/* SMALL FEATURES */}

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-2

              gap-3
            "
          >
            <div
              className="
                flex
                items-center

                gap-3

                px-4
                py-3

                rounded-xl

                bg-white/5

                border
                border-white/10
              "
            >
              <Activity size={18} className="text-emerald-300" />

              <span
                className="
                  text-sm
                  text-blue-50
                "
              >
                Live monitoring
              </span>
            </div>

            <div
              className="
                flex
                items-center

                gap-3

                px-4
                py-3

                rounded-xl

                bg-white/5

                border
                border-white/10
              "
            >
              <Wind size={18} className="text-cyan-300" />

              <span
                className="
                  text-sm
                  text-blue-50
                "
              >
                Environmental data
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* right login */}

      <main
        className="
          w-full
          md:w-[54%]
          lg:w-1/2

          flex
          items-center
          justify-center

          px-6
          sm:px-10
          lg:px-16

          py-12

          bg-white
        "
      >
        <div
          className="
            w-full
            max-w-md
          "
        >
          {/* mobile logo */}

          <div
            className="
              md:hidden

              flex
              items-center

              gap-3

              mb-10
            "
          >
            <div
              className="
                w-11
                h-11

                flex
                items-center
                justify-center

                rounded-xl

                bg-[#183b70]
              "
            >
              <Leaf size={22} className="text-white" />
            </div>

            <strong
              className="
                text-lg
                text-slate-900
              "
            >
              Monitoring System
            </strong>
          </div>

          {/* header */}

          <div
            className="
              mb-8
            "
          >
            <h1
              className="
                text-3xl
                font-bold

                tracking-tight

                text-slate-900

                mb-3
              "
            >
              Welcome back
            </h1>

            <p
              className="
                text-sm
                leading-6

                text-slate-500
              "
            >
              Enter your credentials to access the monitoring dashboard.
            </p>
          </div>

          {/* Form*/}

          <form onSubmit={handleLogin}>
            {/* Email */}

            <div
              className="
                mb-5
              "
            >
              <label
                htmlFor="email"
                className="
                  block

                  mb-2

                  text-sm
                  font-medium

                  text-slate-700
                "
              >
                Email Address
              </label>

              <div
                className="
                  relative
                "
              >
                <Mail
                  size={18}
                  className="
                    absolute

                    left-4
                    top-1/2

                    -translate-y-1/2

                    text-slate-400

                    pointer-events-none
                  "
                />

                <input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="
                    w-full

                    h-12

                    pl-11
                    pr-4

                    bg-white

                    text-sm
                    text-slate-800

                    border
                    border-slate-300

                    rounded-xl

                    placeholder:text-slate-400

                    outline-none

                    transition-all

                    focus:border-blue-500

                    focus:ring-4
                    focus:ring-blue-500/10
                  "
                />
              </div>
            </div>

            {/* Password */}

            <div
              className="
                mb-4
              "
            >
              <label
                htmlFor="password"
                className="
                  block

                  mb-2

                  text-sm
                  font-medium

                  text-slate-700
                "
              >
                Password
              </label>

              <div
                className="
                  relative
                "
              >
                <LockKeyhole
                  size={18}
                  className="
                    absolute

                    left-4
                    top-1/2

                    -translate-y-1/2

                    text-slate-400

                    pointer-events-none
                  "
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="
                    w-full

                    h-12

                    pl-11
                    pr-12

                    bg-white

                    text-sm
                    text-slate-800

                    border
                    border-slate-300

                    rounded-xl

                    placeholder:text-slate-400

                    outline-none

                    transition-all

                    focus:border-blue-500

                    focus:ring-4
                    focus:ring-blue-500/10
                  "
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute

                    right-4
                    top-1/2

                    -translate-y-1/2

                    text-slate-400

                    transition-colors

                    hover:text-slate-700

                    cursor-pointer
                  "
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Remember + forgot */}

            <div
              className="
                flex
                items-center
                justify-between

                gap-4

                mb-7
              "
            >
              <label
                className="
                  flex
                  items-center

                  gap-2

                  text-sm

                  text-slate-600

                  cursor-pointer
                "
              >
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="
                    w-4
                    h-4

                    rounded

                    accent-blue-600
                  "
                />
                Remember me
              </label>

              <a
                href="/forgot-password"
                className="
                  text-sm
                  font-medium

                  text-blue-700

                  hover:text-blue-800

                  hover:underline
                "
              >
                Forgot password?
              </a>
            </div>

            {error && (
              <div
                className="
                    mb-4
                    px-4
                    py-3

                    rounded-lg

                    bg-red-50
                    border
                    border-red-200

                    text-sm
                    text-red-700
                  "
              >
                {error}
              </div>
            )}

            {/* Login */}

            <button
              type="submit"
              disabled={isLoading}
              className="
                w-full
                h-12

                flex
                items-center
                justify-center

                bg-[#183b70]

                text-sm
                font-semibold
                text-white

                rounded-xl

                shadow-sm

                transition-all

                hover:bg-[#122f5c]

                hover:shadow-md

                active:scale-[0.99]

                cursor-pointer
              "
            >
              {isLoading ? "Logging in..." : "Log In"}
            </button>
          </form>

          {/* Footer */}

          <p
            className="
              mt-8

              text-center
              text-xs

              text-slate-400
            "
          >
            Authorized personnel only.
          </p>
        </div>
      </main>
    </div>
  );
}

export default Login;
