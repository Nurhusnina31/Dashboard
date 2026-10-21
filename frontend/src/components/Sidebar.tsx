import { useState } from "react"
import { NavLink,useNavigate } from "react-router-dom"
import {PanelLeftClose, PanelLeftOpen, Home, LayoutDashboard, Cpu, User, Users, Activity, LogOut,} from "lucide-react"



type SidebarProps = {role :"admin" | "user"}

function Sidebar({
  role,}:SidebarProps) {

  //temporary current role - will be modify after authentication is implemented later.
const currentRole = role

   const basePath =
    role === "admin"
      ? "/admin"
      : "/user"

  const [isOpen, setIsOpen] = useState(true)

  const navigate = useNavigate()

  const menuClass = ({
    isActive,
  }: {
    isActive: boolean
  }) => `
    flex
    items-center
    ${isOpen ? "justify-start" : "justify-center"}
    gap-3
    px-3
    py-3
    rounded-lg
    text-sm
    transition-all
    duration-200

    ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-blue-100 hover:bg-blue-900 hover:text-white"
    }
  `


  /*
    Temporary logout.

    Later:
    - remove token/session
    - call logout API if required
    - redirect to login
  */
  const handleLogout = () => {
    navigate("/")
  }


  return (

    <aside
      className={`
        relative
        h-screen
        sticky
        top-0
        shrink-0

        flex
        flex-col

        bg-blue-950
        text-white

        transition-all
        duration-300

        ${
          isOpen
            ? "w-64"
            : "w-20"
        }
      `}
    >


      {/* =================================
          SIDEBAR HEADER
      ================================== */}

      <div
        className={`
        relative
          h-20

          flex
          items-center

          px-4

          border-b
          border-blue-900

          ${
            isOpen
              ? "justify-start px-4"
              : "justify-center"
          }
        `}
      >
    
          {/* logo area */}
        <div
          className="
            flex
            items-center
            gap-3
          "
        >

          {/* Temporary logo */}

          <div
            className="
              w-11
              h-11

              flex
              items-center
              justify-center

              shrink-0

              bg-white
              text-blue-950

              rounded-xl

              font-bold
              text-lg

              shadow-sm
            "
          >
            L
          </div>


          {isOpen && (

            <span
              className="
                text-lg
                font-bold

                whitespace-nowrap
              "
            >
              Logo..
            </span>

          )}

        </div>



        {/* Collapse button */}

        <button
          type="button"

          onClick={() =>
            setIsOpen(
              (current) => !current
            )
          }

          title={
            isOpen
              ? "Collapse sidebar"
              : "Expand sidebar"
          }

          className={`
            flex
            items-center
            justify-center

            transition-all
            duration-200

            ${
              isOpen

                ? `
                  ml-auto

                  w-9
                  h-9

                  rounded-lg

                  text-blue-200

                  hover:bg-blue-900
                  hover:text-white
                `

                : `
                  absolute
                  -right-3
                  top-1/2
                  -translate-y-1/2

                  w-7
                  h-7

                  bg-white
                  text-blue-950

                  border
                  border-gray-200

                  rounded-full

                  shadow-md

                  hover:bg-blue-50
                `
            }
          `}
        >

          {
            isOpen
              ? (<PanelLeftClose
                    size={18}
                  />
                )

                : (
                  <PanelLeftOpen
                    size={15}
                  />
                )
          }

        </button>

      </div>



      {/* =================================
          MENU AREA
      ================================== */}

      <div
        className="
          flex-1

          overflow-y-auto

          px-3
          py-5
        "
      >


        {/* ===============================
            MAIN MENU
        ================================ */}

        {isOpen && (

          <p
            className="
              px-3
              mb-2

              text-[10px]
              font-semibold

              uppercase
              tracking-wider

              text-blue-400
            "
          >
            Main Menu
          </p>

        )}


        <nav
          className="
            flex
            flex-col
            gap-1
          "
        >

          {/* OVERVIEW */}

          <NavLink
            to={`${basePath}/overview`}
            className={menuClass}
            title={
              isOpen
                ? undefined
                : "Overview"
            }
          >

            <Home
              size={20}
              className="shrink-0"
            />

            {isOpen && (
              <span>
                Overview
              </span>
            )}

          </NavLink>



          {/* DASHBOARD */}

          <NavLink
            to={`${basePath}/dashboard`}
            className={menuClass}
            title={
              isOpen
                ? undefined
                : "Dashboard"
            }
          >

            <LayoutDashboard
              size={20}
              className="shrink-0"
            />

            {isOpen && (
              <span>
                Dashboard
              </span>
            )}

          </NavLink>



          {/* DEVICES */}

          <NavLink
            to={`${basePath}/devices`}
            className={menuClass}
            title={
              isOpen
                ? undefined
                : "Devices"
            }
          >

            <Cpu
              size={20}
              className="shrink-0"
            />

            {isOpen && (
              <span>
                Devices
              </span>
            )}

          </NavLink>



          {/* PROFILE */}

          <NavLink
            to={`${basePath}/profile`}
            className={menuClass}
            title={
              isOpen
                ? undefined
                : "Profile"
            }
          >

            <User
              size={20}
              className="shrink-0"
            />

            {isOpen && (
              <span>
                Profile
              </span>
            )}

          </NavLink>

        </nav>



        {/* =================================
            ADMIN MENU
        ================================== */}

        {currentRole === "admin" && (

          <div className="mt-7">


            {isOpen && (

              <p
                className="
                  px-3
                  mb-2

                  text-[10px]
                  font-semibold

                  uppercase
                  tracking-wider

                  text-blue-400
                "
              >
                Administration
              </p>

            )}


            <nav
              className="
                flex
                flex-col
                gap-1
              "
            >


              {/* USER MANAGEMENT */}

              <NavLink
                to="/admin/users"
                className={menuClass}
                title={
                  isOpen
                    ? undefined
                    : "User Management"
                }
              >

                <Users
                  size={20}
                  className="shrink-0"
                />

                {isOpen && (

                  <span>
                    User Management
                  </span>

                )}

              </NavLink>



              {/* ACTIVITY LOGS */}

              <NavLink
                to="/admin/activity-logs"
                className={menuClass}
                title={
                  isOpen
                    ? undefined
                    : "Activity Logs"
                }
              >

                <Activity
                  size={20}
                  className="shrink-0"
                />

                {isOpen && (

                  <span>
                    Activity Logs
                  </span>

                )}

              </NavLink>


            </nav>

          </div>

        )}

      </div>



      {/* =================================
          BOTTOM SECTION
      ================================== */}

      <div
        className="
          px-3
          py-4

          border-t
          border-blue-900
        "
      >

        <button
          type="button"

          onClick={handleLogout}

          title={
            isOpen
              ? undefined
              : "Logout"
          }

          className={`
            w-full

            flex
            items-center

            ${
              isOpen
                ? "justify-start"
                : "justify-center"
            }

            gap-3

            px-3
            py-3

            rounded-lg

            text-sm
            text-blue-100

            hover:bg-blue-900
            hover:text-white

            transition
          `}
        >

          <LogOut
            size={20}
            className="shrink-0"
          />

          {isOpen && (
            <span>
              Logout
            </span>
          )}

        </button>

      </div>

    </aside>
  )
}


export default Sidebar