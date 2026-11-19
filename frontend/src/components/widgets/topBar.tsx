import {
  useEffect,
  useRef,
  useState,
} from "react"

import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
} from "lucide-react"

import {
  useLocation,
  useNavigate,
} from "react-router-dom"

import NotificationDropdown
  from "./NotificationDropdown"

import {
  mockAlerts,
} from "../../data/mockAlerts"

import type {
  AlertNotification,
} from "../../data/mockAlerts"


type TopBarProps = {

  role:
    "admin" | "user"


  /*Opens the mobile Sidebar.This function comes from MainLayout.*/

  onMenuClick?:
    () => void

}


function TopBar({
  role,
  onMenuClick,
}: TopBarProps) {


  {/*ROUTING*/}

  const location =
    useLocation()


  const navigate =
    useNavigate()



  {/*User Dropdown State*/}

  const [
    isUserMenuOpen,
    setIsUserMenuOpen,
  ] =
    useState(false)



  /*Notification State-
    CURRENT:
    Uses mock device status notifications.
    BACKEND / API LATER:*/

  const [
    notifications,
    setNotifications,
  ] =
    useState<AlertNotification[]>(
      mockAlerts
    )


  const [
    isNotificationOpen,
    setIsNotificationOpen,
  ] =
    useState(false)



  {/*Dropdown Reference*/}

  const userMenuRef =
    useRef<HTMLDivElement>(
      null
    )


  const notificationRef =
    useRef<HTMLDivElement>(
      null
    )



  {/*Temporary user information-BACKEND / AUTH LATER:*/}

  const userName =
    role === "admin"

      ? "Administrator"

      : "User"


  const userLabel =
    role === "admin"

      ? "Administrator"

      : "Monitoring User"


  const avatarLetter =
    role === "admin"

      ? "A"

      : "U"



  {/*Unread notification count*/}

  const unreadCount =
    notifications.filter(
      (notification) =>
        !notification.read
    ).length



  {/*Close dropdown when clicking outside*/}

  useEffect(() => {

    const handleClickOutside = (
      event: MouseEvent
    ) => {

      const target =
        event.target as Node


      {/*User Dropdown*/}

      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(
          target
        )
      ) {

        setIsUserMenuOpen(
          false
        )

      }



      {/*Notification Dropdown*/}

      if (
        notificationRef.current &&
        !notificationRef.current.contains(
          target
        )
      ) {

        setIsNotificationOpen(
          false
        )

      }

    }


    document.addEventListener(
      "mousedown",
      handleClickOutside
    )


    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      )

    }

  }, [])



  {/*Mark One Notification as read-
    CURRENT:
    Frontend state only.
    BACKEND / API LATER:*/}

  const handleNotificationClick = (
    notificationId: number
  ) => {

    setNotifications(
      (currentNotifications) =>

        currentNotifications.map(
          (notification) =>

            notification.id ===
            notificationId

              ? {
                  ...notification,

                  read:
                    true,
                }

              : notification
        )
    )

  }



  {/*Mark all as read-BACKEND / API LATER
    CURRENT:
    Frontend state only.*/}

  const handleMarkAllRead = () => {

    setNotifications(
      (currentNotifications) =>

        currentNotifications.map(
          (notification) => ({

            ...notification,

            read:
              true,

          })
        )
    )

  }



  {/*Temporary Logout- BACKEND / AUTH LATER:
    CURRENT:
    Simply redirects to Login. */}

  const handleLogout = () => {

    setIsUserMenuOpen(
      false
    )


    navigate(
      "/"
    )

  }



  {/*Page Information*/}

  const getPageInformation = () => {

    const path =
      location.pathname



    {/*Admin pages*/}

    if (
      path.includes(
        "/activity-logs"
      )
    ) {

      return {

        title:
          "Activity Logs",

        description:
          "Monitor user activities and system events.",

      }

    }



    if (
      path.endsWith(
        "/users"
      )
    ) {

      return {

        title:
          "User Management",

        description:
          "Manage user accounts, roles and access.",

      }

    }



    {/*dashboard pages*/}

    if (
      path.includes(
        "/dashboard/readings/"
      )
    ) {

      return {

        title:
          "Reading Details",

        description:
          "Detailed air quality and environmental reading information.",

      }

    }



    if (
      path.endsWith(
        "/dashboard/readings"
      )
    ) {

      return {

        title:
          "All Readings",

        description:
          "View historical monitoring readings for the selected device.",

      }

    }



    {/*main pages - dashboard*/}

    if (
      path.endsWith(
        "/dashboard"
      )
    ) {

      return {

        title:
          "Dashboard",

        description:
          "Monitor air quality readings and historical data.",

      }

    }


    {/*Devices*/}
    if (
      path.endsWith(
        "/devices"
      )
    ) {

      return {

        title:
          "Devices",

        description:
          "View monitoring devices and their current information.",

      }

    }


    {/*Profile*/}
    if (
      path.endsWith(
        "/profile"
      )
    ) {

      return {

        title:
          "Profile",

        description:
          "Manage your account and profile information.",

      }

    }


    {/*Overview*/}
    if (
      path.endsWith(
        "/overview"
      )
    ) {

      return {

        title:
          "Overview",

        description:
          "Overview of monitoring status and air quality information.",

      }

    }



    {/*Default*/}

    return {

      title:
        "Monitoring System",

      description:
        "Air quality monitoring dashboard.",

    }

  }



  const pageInformation =
    getPageInformation()



  return (

    <header
      className="
        sticky
        top-0

        z-[1000]

        flex
        h-16
        w-full

        items-center
        justify-between

        border-b
        border-slate-200

        bg-white

        px-4

        shadow-sm

        xl:px-6
      "
    >


      {/*Left side style*/}

      <div
        className="
          flex
          min-w-0

          items-center
          gap-3
        "
      >


        {/*Hamburger icon*/}

        {
          onMenuClick && (

            <button
              type="button"

              aria-label="Open navigation menu"

              onClick={
                onMenuClick
              }

              className="
                flex
                h-10
                w-10
                shrink-0

                cursor-pointer

                items-center
                justify-center

                rounded-lg

                bg-blue-700
                text-white

                shadow-sm

                transition-colors
                duration-200

                hover:bg-blue-800

                xl:hidden
              "
            >

              <Menu
                className="
                  h-5
                  w-5
                "
              />

            </button>

          )
        }



        {/* Page Title*/}

        <div
          className="
            min-w-0
          "
        >

          <p
            className="
              hidden

              text-[10px]
              font-semibold

              uppercase
              tracking-wider

              text-slate-400

              sm:block
            "
          >
            Air Quality Monitoring
          </p>


          <h1
            className="
              truncate

              text-lg
              font-semibold
              tracking-tight

              text-slate-900
            "
          >
            {pageInformation.title}
          </h1>

        </div>


      </div>



      {/*Rightside style*/}

      <div
        className="
          flex
          shrink-0

          items-center
          gap-3

          sm:gap-4
        "
      >


        {/*Notification*/}

        <div
          ref={
            notificationRef
          }

          className="
            relative
          "
        >

          <button
            type="button"

            aria-label="Notifications"

            aria-expanded={
              isNotificationOpen
            }

            onClick={() => {

              /* not show both dropdowns at the same time. */

              setIsUserMenuOpen(
                false
              )


              setIsNotificationOpen(
                (current) =>
                  !current
              )

            }}

            className="
              group
              relative

              flex
              h-10
              w-10

              cursor-pointer

              items-center
              justify-center

              rounded-full

              border
              border-blue-100

              bg-blue-50

              transition-all
              duration-200

              hover:border-blue-300
              hover:bg-blue-100

              focus-visible:outline-2
              focus-visible:outline-blue-700
            "
          >

            <Bell
              className="
                h-5
                w-5

                text-blue-700

                transition-colors

                group-hover:text-blue-800
              "
            />



            {/* Unread notification count*/}

            {
              unreadCount > 0 && (

                <span
                  className="
                    absolute

                    -right-1
                    -top-1

                    flex
                    h-5
                    min-w-5

                    items-center
                    justify-center

                    rounded-full

                    bg-red-500

                    px-1

                    text-[10px]
                    font-bold
                    text-white

                    ring-2
                    ring-white
                  "
                >

                  {
                    unreadCount > 9

                      ? "9+"

                      : unreadCount
                  }

                </span>

              )
            }

          </button>



          {/* Notification Dropdown*/}

          <NotificationDropdown

            isOpen={
              isNotificationOpen
            }

            notifications={
              notifications
            }

            onClose={() =>
              setIsNotificationOpen(
                false
              )
            }

            onMarkAllRead={
              handleMarkAllRead
            }

            onNotificationClick={
              handleNotificationClick
            }

          />


        </div>



        {/* Divider*/}

        <div
          aria-hidden="true"

          className="
            hidden

            h-7
            w-px

            bg-slate-200

            sm:block
          "
        />



        {/* User Account*/}

        <div
          ref={
            userMenuRef
          }

          className="
            relative
          "
        >

          <button
            type="button"

            aria-label="User account menu"

            aria-expanded={
              isUserMenuOpen
            }

            onClick={() => {

              /*Close notifications before opening user account menu.*/

              setIsNotificationOpen(
                false
              )


              setIsUserMenuOpen(
                (current) =>
                  !current
              )

            }}

            className="
              group

              flex
              cursor-pointer

              items-center
              gap-3

              rounded-xl

              border
              border-transparent

              px-2
              py-1.5

              transition-all
              duration-200

              hover:border-blue-100
              hover:bg-blue-50

              focus-visible:outline-2
              focus-visible:outline-blue-700
            "
          >


            {/* Avatar Letter*/}

            <div
              className="
                flex
                h-9
                w-9
                shrink-0

                items-center
                justify-center

                rounded-full

                bg-gradient-to-br
                from-blue-600
                to-blue-950

                text-xs
                font-bold
                text-white

                shadow-sm
              "
            >
              {avatarLetter}
            </div>



            {/* User name + role*/}

            <div
              className="
                hidden
                max-w-40

                text-left
                leading-tight

                sm:block
              "
            >

              <p
                className="
                  truncate

                  text-sm
                  font-semibold

                  text-slate-800

                  transition-colors

                  group-hover:text-blue-700
                "
              >
                {userName}
              </p>


              <p
                className="
                  truncate

                  text-[11px]
                  text-slate-400
                "
              >
                {userLabel}
              </p>

            </div>




            <ChevronDown
              className={`
                hidden

                h-4
                w-4

                text-slate-400

                transition-transform
                duration-200

                sm:block

                ${
                  isUserMenuOpen

                    ? "rotate-180"

                    : ""
                }
              `}
            />

          </button>



          {/* User Dropdown*/}

          {
            isUserMenuOpen && (

              <div
                className="
                  absolute
                  right-0
                  top-full

                  mt-2

                  w-60

                  overflow-hidden

                  rounded-xl

                  border
                  border-slate-200

                  bg-white

                  shadow-lg
                  shadow-slate-900/10
                "
              >


                {/*User Information*/}

                <div
                  className="
                    border-b
                    border-slate-100

                    bg-slate-50

                    px-4
                    py-4
                  "
                >

                  <div
                    className="
                      flex

                      items-center
                      gap-3
                    "
                  >

                    <div
                      className="
                        flex
                        h-10
                        w-10
                        shrink-0

                        items-center
                        justify-center

                        rounded-full

                        bg-gradient-to-br
                        from-blue-600
                        to-blue-950

                        text-sm
                        font-bold
                        text-white
                      "
                    >
                      {avatarLetter}
                    </div>



                    <div
                      className="
                        min-w-0
                      "
                    >

                      <p
                        className="
                          truncate

                          text-sm
                          font-semibold
                          text-slate-800
                        "
                      >
                        {userName}
                      </p>


                      <p
                        className="
                          truncate

                          text-xs
                          text-slate-400
                        "
                      >
                        {userLabel}
                      </p>

                    </div>


                  </div>

                </div>



                {/*Logout Button */}

                <div
                  className="
                    p-2
                  "
                >

                  <button
                    type="button"

                    onClick={
                      handleLogout
                    }

                    className="
                      flex
                      w-full

                      cursor-pointer

                      items-center
                      gap-3

                      rounded-lg

                      px-3
                      py-2.5

                      text-left
                      text-sm
                      font-medium
                      text-red-600

                      transition-colors
                      duration-150

                      hover:bg-red-50
                    "
                  >

                    <LogOut
                      className="
                        h-4
                        w-4
                      "
                    />

                    <span>
                      Log Out
                    </span>

                  </button>

                </div>


              </div>

            )
          }


        </div>


      </div>


    </header>

  )
}


export default TopBar