import {
  NavLink,
} from "react-router-dom"

import {
  Home,
  LayoutDashboard,
  Cpu,
  User,
  Users,
  Activity,
  X,
} from "lucide-react"

import logo
  from "../../assets/Logo.png"


type SidebarProps = {

  role:
    "admin" | "user"

  isOpen:
    boolean

  onToggle: (
    open: boolean
  ) => void

}


function Sidebar({
  role,
  isOpen,
  onToggle,
}: SidebarProps) {


  {/* TEMPORARY ROLE- BACKEND / AUTH LATER:*/}

  const currentRole =
    role



  {/*BASE ROUTE

    admin:
      /admin/...

    user:
      /user/...
  */}

  const basePath =
    role === "admin"

      ? "/admin"

      : "/user"



  {/*Menu style*/}

  const menuClass = ({
    isActive,
  }: {
    isActive:
      boolean
  }) => `

    flex
    items-center
    gap-3

    rounded-xl

    px-4
    py-3

    text-sm
    font-medium

    transition-all
    duration-200

    ${
      isActive

        ? `
            bg-blue-600
            text-white
            shadow-sm
          `

        : `
            text-blue-100

            hover:bg-blue-900
            hover:text-white
          `
    }

  `
  {/*CLOSE MOBILE SIDEBAR*/}
  
  const handleMenuClick = () => {

    onToggle(
      false
    )

  }



  return (

    <>


      {/* MOBILE OVERLAY*/}

      {
        isOpen && (

          <div
            className="
              fixed
              inset-0

              z-[1040]

              bg-black/50

              xl:hidden
            "

            onClick={() =>
              onToggle(
                false
              )
            }
          />

        )
      }



      {/* Sidebar Mobile + Desktop style*/}

      <aside
        className={`
          fixed
          top-0
          left-0

          z-[1050]

          flex
          h-screen

          w-64
          max-w-64
          shrink-0

          flex-col

          overflow-y-auto

          border-r
          border-blue-900

          bg-blue-950
          text-white

          p-4

          transition-transform
          duration-300
          ease-in-out


          ${
            isOpen

              ? "translate-x-0"

              : "-translate-x-full"
          }


          xl:sticky
          xl:top-0
          xl:translate-x-0


          [&::-webkit-scrollbar]:w-1

          [&::-webkit-scrollbar-track]:bg-transparent

          [&::-webkit-scrollbar-thumb]:rounded-full

          [&::-webkit-scrollbar-thumb]:bg-blue-800
        `}
      >


        {/* =====================================
            MOBILE CLOSE BUTTON
        ====================================== */}

        <div
          className="
            flex
            justify-end

            xl:hidden
          "
        >

          <button
            type="button"

            aria-label="Close sidebar"

            onClick={() =>
              onToggle(
                false
              )
            }

            className="
              flex
              h-9
              w-9

              cursor-pointer

              items-center
              justify-center

              rounded-full

              bg-blue-700
              text-white

              shadow-md

              transition-colors
              duration-200

              hover:bg-blue-800
            "
          >

            <X
              className="
                h-5
                w-5
              "
            />

          </button>

        </div>



        {/* =====================================
            LOGO
        ====================================== */}

        <div
          className="
            flex
            items-center
            justify-center

            px-3
            pt-2
            pb-6
          "
        >

          <NavLink
            to={
              `${basePath}/overview`
            }

            onClick={
              handleMenuClick
            }

            className="
              flex
              w-full

              items-center
              justify-center

              rounded-xl

              outline-none

              transition-transform
              duration-300

              hover:scale-105
              active:scale-95

              focus-visible:ring-2
              focus-visible:ring-blue-400
            "
          >

            <img
              src={
                logo
              }

              alt="Air Quality Monitoring"

              className="
                block

                h-[72px]
                w-auto

                max-w-[170px]

                object-contain
              "
            />

          </NavLink>

        </div>



        {/* =====================================
            MAIN MENU TITLE
        ====================================== */}

        <div
          className="
            px-2
            pb-2

            text-xs
            font-semibold

            uppercase
            tracking-wider

            text-blue-400
          "
        >
          Main Menu
        </div>



        {/* =====================================
            MAIN MENU
        ====================================== */}

        <nav
          className="
            space-y-2
          "
        >


          {/* OVERVIEW */}

          <NavLink
            to={
              `${basePath}/overview`
            }

            className={
              menuClass
            }

            onClick={
              handleMenuClick
            }
          >

            <Home
              className="
                h-5
                w-5
                shrink-0
              "
            />

            Overview

          </NavLink>



          {/* DASHBOARD */}

          <NavLink
            to={
              `${basePath}/dashboard`
            }

            className={
              menuClass
            }

            onClick={
              handleMenuClick
            }
          >

            <LayoutDashboard
              className="
                h-5
                w-5
                shrink-0
              "
            />

            Dashboard

          </NavLink>



          {/* DEVICES */}

          <NavLink
            to={
              `${basePath}/devices`
            }

            className={
              menuClass
            }

            onClick={
              handleMenuClick
            }
          >

            <Cpu
              className="
                h-5
                w-5
                shrink-0
              "
            />

            Devices

          </NavLink>



          {/* PROFILE */}

          <NavLink
            to={
              `${basePath}/profile`
            }

            className={
              menuClass
            }

            onClick={
              handleMenuClick
            }
          >

            <User
              className="
                h-5
                w-5
                shrink-0
              "
            />

            Profile

          </NavLink>


        </nav>



        {/* =====================================
            ADMINISTRATION
        ====================================== */}

        {
          currentRole === "admin" && (

            <div
              className="
                mt-6
              "
            >

              <div
                className="
                  px-2
                  pb-2

                  text-xs
                  font-semibold

                  uppercase
                  tracking-wider

                  text-blue-400
                "
              >
                Administration
              </div>



              <nav
                className="
                  space-y-2
                "
              >


                {/* USER MANAGEMENT */}

                <NavLink
                  to="/admin/users"

                  className={
                    menuClass
                  }

                  onClick={
                    handleMenuClick
                  }
                >

                  <Users
                    className="
                      h-5
                      w-5
                      shrink-0
                    "
                  />

                  User Management

                </NavLink>



                {/* ACTIVITY LOGS */}

                <NavLink
                  to="/admin/activity-logs"

                  className={
                    menuClass
                  }

                  onClick={
                    handleMenuClick
                  }
                >

                  <Activity
                    className="
                      h-5
                      w-5
                      shrink-0
                    "
                  />

                  Activity Logs

                </NavLink>


              </nav>

            </div>

          )
        }


      </aside>


    </>

  )
}


export default Sidebar