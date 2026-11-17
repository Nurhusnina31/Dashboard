import {
  UserRound,
} from "lucide-react"

import type {
  SystemUser,
} from "../../data/mockUser"


type UserTableRowProps = {

  user:
    SystemUser

  selected:
    boolean

  onClick:
    () => void

}


function UserTableRow({
  user,
  selected,
  onClick,
}: UserTableRowProps) {


  /*
    =====================================
    BACKEND / API LATER
    =====================================

    Do NOT fetch users inside this component.

    UserManagement.tsx should receive the
    user data from the backend and pass one
    user into this component.

    This component should normally stay
    unchanged after backend integration.
  */


  return (

    <tr
      className={`
        cursor-pointer

        transition-colors
        duration-150

        ${
          selected
            ? "bg-[#eef5ff]"
            : "hover:bg-[#f7faff]"
        }
      `}

      onClick={
        onClick
      }
    >


      {/* NAME */}

      <td
        className="
          border
          border-[#edf0f5]

          px-[7px]
          py-[9px]

          text-[13px]
          text-[#475467]
        "
      >

        <div
          className="
            flex
            items-center
            gap-[5px]
          "
        >

          <UserRound
            size={14}
          />

          {user.name}

        </div>

      </td>



      {/* EMAIL */}

      <td
        className="
          border
          border-[#edf0f5]

          px-[7px]
          py-[9px]

          text-[13px]
          text-[#475467]
        "
      >
        {user.email}
      </td>



      {/* ROLE */}

      <td
        className="
          border
          border-[#edf0f5]

          px-[7px]
          py-[9px]

          text-[13px]
          text-[#475467]
        "
      >
        {user.role}
      </td>



      {/* STATUS */}

      <td
        className="
          border
          border-[#edf0f5]

          px-[7px]
          py-[9px]

          text-[13px]
          text-[#475467]
        "
      >

        <span
          className={`
            inline-flex
            w-fit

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

        </span>

      </td>



      {/* LAST ACTIVITY */}

      <td
        className="
          border
          border-[#edf0f5]

          px-[7px]
          py-[9px]

          text-[13px]
          text-[#475467]
        "
      >
        {user.lastActivity}
      </td>



      {/* LAST LOGIN */}

      <td
        className="
          border
          border-[#edf0f5]

          px-[7px]
          py-[9px]

          text-[13px]
          text-[#475467]
        "
      >
        {user.lastLogin}
      </td>


    </tr>

  )
}


export default UserTableRow