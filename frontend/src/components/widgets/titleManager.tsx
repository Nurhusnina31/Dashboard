import { useEffect } from "react"
import { useLocation } from "react-router-dom"

function TitleManager() {
  const location = useLocation()

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "Login",
      "/overview": "Overview",
      "/dashboard": "Dashboard",
      "/devices": "Devices",
      "/profile": "Profile",
    }

    document.title =
      titles[location.pathname] || "Air Monitoring System"

  }, [location.pathname])

  return null
}

export default TitleManager