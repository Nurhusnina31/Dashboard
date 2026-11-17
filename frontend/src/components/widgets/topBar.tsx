import {Bell,} from "lucide-react"
import {useLocation,} from "react-router-dom"


type TopBarProps = {role: "admin" | "user"}


function TopBar({role,}: TopBarProps) {

  const location = useLocation()


  /*
    temporary user information-will be replaced with API call in the future
  */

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



  /*
    =====================================
    PAGE INFORMATION
    =====================================
  */

  const getPageInformation = () => {

    const path =
      location.pathname


    /*
      ADMIN PAGES
    */

    if (
      path.includes(
        "/activity-logs"
      )
    ) {

      return {
        title: "Activity Logs",

        description:
          "Monitor user activities and system events.",
      }
    }


    if (
      path.match(
        /\/users\/[^/]+\/edit$/
      )
    ) {

      return {
        title: "Edit User",

        description:
          "Update user account information and access.",
      }
    }


    if (
      path.endsWith(
        "/users"
      )
    ) {

      return {
        title: "User Management",

        description:
          "Manage user accounts, roles and access.",
      }
    }



    /*
      READING PAGES
    */

    if (
      path.includes(
        "/dashboard/readings/"
      )
    ) {

      return {
        title: "Reading Details",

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
        title: "All Readings",

        description:
          "View historical monitoring readings for the selected device.",
      }
    }



    /*
      MAIN PAGES
    */

    if (
      path.endsWith(
        "/dashboard"
      )
    ) {

      return {
        title: "Dashboard",

        description:
          "Monitor air quality readings and historical data.",
      }
    }


    if (
      path.endsWith(
        "/devices"
      )
    ) {

      return {
        title: "Devices",

        description:
          "View monitoring devices and their current information.",
      }
    }


    if (
      path.endsWith(
        "/profile"
      )
    ) {

      return {
        title: "Profile",

        description:
          "Manage your account and profile information.",
      }
    }


    if (
      path.endsWith(
        "/overview"
      )
    ) {

      return {
        title: "Overview",

        description:
          "Overview of monitoring status and air quality information.",
      }
    }



    /*
      DEFAULT
    */

    return {
      title: "Monitoring System",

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
        z-40

        w-full
        min-h-[82px]

        flex
        items-center
        justify-between

        gap-5

        px-7
        py-3.5

        bg-white/95
        backdrop-blur-md

        border-b
        border-slate-200

        shadow-[0_2px_8px_rgba(15,23,42,0.035)]
      "
    >


      {/* =================================
          LEFT SIDE
      ================================== */}

      <div className="min-w-0">


        <h1
          className="
            m-0

            text-2xl
            font-bold

            leading-tight

            text-slate-900
          "
        >
          {pageInformation.title}
        </h1>


        <p
          className="
            mt-1
            mb-0

            text-xs
            leading-5

            text-slate-400

            max-md:hidden
          "
        >
          {pageInformation.description}
        </p>

      </div>



      {/* =================================
          RIGHT SIDE
      ================================== */}

      <div
        className="
          flex
          items-center

          gap-3

          shrink-0
        "
      >


        {/* ===============================
            NOTIFICATION
        ================================ */}

        <button
          type="button"

          title="Notifications"

          className="
            relative

            w-10
            h-10

            flex
            items-center
            justify-center

            bg-white

            border
            border-slate-200

            rounded-xl

            text-slate-600

            hover:bg-slate-50
            hover:border-slate-300

            transition-all
            duration-200
          "
        >

          <Bell size={19} />


          {/* Notification dot */}

          <span
            className="
              absolute

              top-1.5
              right-1.5

              w-2
              h-2

              bg-red-500

              border-2
              border-white

              rounded-full
            "
          />

        </button>



        {/* ===============================
            USER INFORMATION
        ================================ */}

        <div
          className="
            flex
            items-center

            gap-2.5
          "
        >


          {/* Avatar */}

          <div
            className="
              w-10
              h-10

              flex
              items-center
              justify-center

              bg-blue-50
              text-blue-950

              rounded-full

              text-sm
              font-bold

              shrink-0
            "
          >
            {avatarLetter}
          </div>



          {/* Name + Role */}

          <div
            className="
              flex
              flex-col

              min-w-[100px]

              max-md:hidden
            "
          >

            <strong
              className="
                text-xs
                font-semibold

                text-slate-700
              "
            >
              {userName}
            </strong>


            <span
              className="
                mt-0.5

                text-[10px]

                text-slate-400
              "
            >
              {userLabel}
            </span>

          </div>

        </div>

      </div>

    </header>

  )
}


export default TopBar