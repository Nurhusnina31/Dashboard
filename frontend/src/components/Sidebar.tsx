import { useState } from "react"
import { NavLink } from "react-router-dom"
import {Menu, X, Home, LayoutDashboard, Cpu, User} from "lucide-react"

import { currentUser } from "../data/mockCurrentUser"

function Sidebar() {

  //temporary current role - will be modify after authentication is implemented later.
const currentRole = currentUser.role

  const [isOpen, setIsOpen] = useState(true)

  return (
    <aside
      className={`
        min-h-screen
        bg-blue-950
        text-white
        transition-all
        duration-300
        ${isOpen ? "w-56" : "w-16"}
      `}
    >

      {/* Sidebar header */}
      <div className="flex items-center gap-3">

        <div className="w-10 h-10 bg-white text-blue-950 rounded-lg flex items-center justify-center font-bold">
          L
        </div>

        {isOpen && (
          <span className="text-lg font-bold">
            Logo..
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg hover:bg-blue-900"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>


      {/* Menu */}
      <nav className="flex flex-col gap-2 px-3 mt-4">

        <NavLink
          to="/overview"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-900"
        >
          <Home size={20} />

          {isOpen && <span>Overview</span>}
        </NavLink>


        <NavLink
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-900"
        >
          <LayoutDashboard size={20} />

          {isOpen && <span>Dashboard</span>}
        </NavLink>


        <NavLink
          to="/devices"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-900"
        >
          <Cpu size={20} />

          {isOpen && <span>Devices</span>}
        </NavLink>


        <NavLink
          to="/profile"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-900"
        >
          <User size={20} />

          {isOpen && <span>Profile</span>}
        </NavLink>

      </nav>

      {/* Admin only */}

      {currentRole === "admin" && (
        <>

          <NavLink to="/admin/users">
            User Management
          </NavLink>

          <NavLink to="/admin/activity-logs">
            Activity Logs
          </NavLink>

        </>
      )}

    </aside>
  )
}

export default Sidebar