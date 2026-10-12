import { NavLink } from "react-router-dom"
import "./Sidebar.css"
import { Menu, X } from "lucide-react"
import { useState } from "react"

function Sidebar() {
    const [isOpen, setIsOpen] = useState(true)
  return (

    <aside className={isOpen ? "sidebar" : "sidebar sidebar-collapsed"}>

        <div className="sidebar-header">

        <button
          className="menu-button"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

    <nav className="sidebar-menu">
      <h2>Monitoring System</h2>
    
      <NavLink to="/overview">
        {isOpen ? "Overview" : "O"}
      </NavLink>

      <br />

      <NavLink to="/dashboard">
        {isOpen ? "Dashboard" : "D"}
      </NavLink>

      <br />

      <NavLink to="/devices">
        {isOpen ? "Devices" : "D"}
      </NavLink>

      <br />

      <NavLink to="/profile">
        {isOpen ? "Profile" : "P"}
      </NavLink>
    </nav>

    </aside>
  )
}

export default Sidebar