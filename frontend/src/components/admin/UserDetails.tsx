import {
  Pencil,
  Activity,
} from "lucide-react"

import Drawer
  from "../widgets/DrawerPanel"

import type {
  SystemUser,
} from "../../data/mockUser"


type UserDetailsProps = {

  user:
    SystemUser

  onClose:
    () => void

  onEdit:
    () => void

  onViewActivity:
    () => void

  onToggleStatus:
    () => void

}


function UserDetails({
  user,
  onClose,
  onEdit,
  onViewActivity,
  onToggleStatus,
}: UserDetailsProps) {


  /*
    =====================================
    BACKEND / API LATER
    =====================================

    Do NOT call the backend directly here.

    UserManagement.tsx should handle:

    - update user
    - activate user
    - disable user
    - API requests
    - selected user state

    This component only displays the
    selected user and sends button events
    back to UserManagement.tsx.
  */


  return (

    <Drawer

      isOpen={true}

      onClose={
        onClose
      }

      title="User Details"

      description="View and manage user information."

      widthClassName="
        max-w-[400px]
      "


      footer={

        <div
          className="
            flex
            w-full
            flex-col
            gap-2
          "
        >


          {/* EDIT USER */}

          <button
            type="button"

            className="
              flex
              h-[38px]
              w-full

              cursor-pointer

              items-center
              justify-center
              gap-[5px]

              rounded-[7px]

              border
              border-[#1683f3]

              bg-[#1683f3]

              text-xs
              font-semibold
              text-white

              transition-colors
              duration-200

              hover:bg-[#0d6fd3]
            "

            onClick={
              onEdit
            }
          >

            <Pencil
              size={14}
            />

            Edit User

          </button>



          {/* VIEW ACTIVITY */}

          <button
            type="button"

            className="
              flex
              h-[38px]
              w-full

              cursor-pointer

              items-center
              justify-center
              gap-[5px]

              rounded-[7px]

              border
              border-[#1683f3]

              bg-white

              text-xs
              font-semibold
              text-[#1683f3]

              transition-colors
              duration-200

              hover:bg-blue-50
            "

            onClick={
              onViewActivity
            }
          >

            <Activity
              size={14}
            />

            View Activity

          </button>



          {/* ACTIVATE / DISABLE */}

          <button
            type="button"

            className="
              flex
              h-[38px]
              w-full

              cursor-pointer

              items-center
              justify-center

              rounded-[7px]

              border
              border-[#1683f3]

              bg-white

              text-xs
              font-semibold
              text-[#1683f3]

              transition-colors
              duration-200

              hover:bg-blue-50
            "

            onClick={
              onToggleStatus
            }
          >

            {
              user.status === "Active"
                ? "Disable User"
                : "Activate User"
            }

          </button>


        </div>

      }

    >


      {/* =====================================
          USER AVATAR
      ====================================== */}

      <div
        className="
          mx-auto
          mb-5

          flex
          h-20
          w-20

          items-center
          justify-center

          rounded-xl

          bg-[#f1f3f8]

          text-2xl
          font-bold
          text-[#183b70]
        "
      >

        {
          user.name
            .charAt(0)
            .toUpperCase()
        }

      </div>



      {/* NAME */}

      <div
        className="
          mb-[11px]

          flex
          flex-wrap
          gap-[5px]
        "
      >

        <span
          className="
            text-[11px]
            font-semibold
            text-[#344054]
          "
        >
          Name
        </span>


        <strong
          className="
            text-[13px]
            font-medium
            text-[#475467]
          "
        >
          {user.name}
        </strong>

      </div>



      {/* COMPANY */}

      <div
        className="
          mb-[11px]

          flex
          flex-wrap
          gap-[5px]
        "
      >

        <span
          className="
            text-[11px]
            font-semibold
            text-[#344054]
          "
        >
          Company Name
        </span>


        <strong
          className="
            text-[13px]
            font-medium
            text-[#475467]
          "
        >
          {user.companyName}
        </strong>

      </div>



      {/* EMAIL */}

      <div
        className="
          mb-[11px]

          flex
          flex-wrap
          gap-[5px]
        "
      >

        <span
          className="
            text-[11px]
            font-semibold
            text-[#344054]
          "
        >
          Email
        </span>


        <strong
          className="
            text-[13px]
            font-medium
            text-[#475467]
          "
        >
          {user.email}
        </strong>

      </div>



      {/* CONTACT */}

      <div
        className="
          mb-[11px]

          flex
          flex-wrap
          gap-[5px]
        "
      >

        <span
          className="
            text-[11px]
            font-semibold
            text-[#344054]
          "
        >
          Contact
        </span>


        <strong
          className="
            text-[13px]
            font-medium
            text-[#475467]
          "
        >
          {user.contact}
        </strong>

      </div>



      {/* STATUS */}

      <div
        className="
          mb-[11px]

          flex
          flex-wrap
          items-center
          gap-[5px]
        "
      >

        <span
          className="
            text-[11px]
            font-semibold
            text-[#344054]
          "
        >
          Status
        </span>


        <strong
          className={`
            inline-flex

            rounded-full

            px-2
            py-1

            text-[11px]
            font-semibold

            ${
              user.status === "Active"

                ? `
                    bg-green-100
                    text-green-600
                  `

                : `
                    bg-red-100
                    text-red-600
                  `
            }
          `}
        >

          {user.status}

        </strong>

      </div>



      {/* ROLE */}

      <div
        className="
          mb-[11px]

          flex
          flex-wrap
          items-center
          gap-[5px]
        "
      >

        <span
          className="
            text-[11px]
            font-semibold
            text-[#344054]
          "
        >
          Role
        </span>


        <strong
          className="
            rounded-full

            bg-[#f1f3f5]

            px-2
            py-1

            text-[13px]
            font-medium
            text-[#475467]
          "
        >
          {user.role}
        </strong>

      </div>



      {/* CREATED AT */}

      <div
        className="
          mb-[11px]

          flex
          flex-wrap
          gap-[5px]
        "
      >

        <span
          className="
            text-[11px]
            font-semibold
            text-[#344054]
          "
        >
          Created At
        </span>


        <strong
          className="
            text-[13px]
            font-medium
            text-[#475467]
          "
        >
          {user.createdAt}
        </strong>

      </div>



      {/* LAST LOGIN */}

      <div
        className="
          mb-[11px]

          flex
          flex-wrap
          gap-[5px]
        "
      >

        <span
          className="
            text-[11px]
            font-semibold
            text-[#344054]
          "
        >
          Last Login
        </span>


        <strong
          className="
            text-[13px]
            font-medium
            text-[#475467]
          "
        >
          {user.lastLogin}
        </strong>

      </div>


    </Drawer>

  )
}


export default UserDetails