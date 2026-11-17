import {
  useMemo,
  useState,
} from "react"

import {
  Plus,
  Search,
} from "lucide-react"

import {
  useNavigate,
} from "react-router-dom"

import {
  mockUsers,
} from "../../data/mockUser"

import type {
  SystemUser,
} from "../../data/mockUser"

import EditUserModal
  from "../../components/admin/editUser"

import UserTableRow
  from "../../components/admin/UserTableRow"

import UserDetails
  from "../../components/admin/UserDetails"


function UserManagement() {


  /*
    =====================================
    ROUTING
    =====================================
  */

  const navigate =
    useNavigate()



  /*
    =====================================
    USERS
    =====================================

    BACKEND / API LATER:

    CURRENT:
    Users are loaded from mockUsers.
  */

  const [
    users,
    setUsers,
  ] =
    useState<SystemUser[]>(
      mockUsers
    )



  /*
    =====================================
    SELECTED USER
    =====================================
  */

  const [
    selectedUserId,
    setSelectedUserId,
  ] =
    useState<number | null>(
      null
    )



  /*
    =====================================
    EDIT USER
    =====================================
  */

  const [
    editingUser,
    setEditingUser,
  ] =
    useState<SystemUser | null>(
      null
    )



  /*
    =====================================
    SEARCH
    =====================================
  */

  const [
    search,
    setSearch,
  ] =
    useState("")



  /*
    =====================================
    STATUS FILTER
    =====================================
  */

  const [
    statusFilter,
    setStatusFilter,
  ] =
    useState("All")



  /*
    =====================================
    FIND SELECTED USER
    =====================================
    BACKEND / API LATER:
  */

  const selectedUser =
    selectedUserId === null

      ? null

      : users.find(
          (user) =>
            user.id ===
            selectedUserId
        ) ?? null



  /*
    =====================================
    FILTER USERS
    =====================================
    BACKEND / API LATER:
  */

  const filteredUsers =
    useMemo(() => {

      return users.filter(
        (user) => {

          const searchValue =
            search.toLowerCase()


          const matchesSearch =
            user.name
              .toLowerCase()
              .includes(
                searchValue
              ) ||

            user.email
              .toLowerCase()
              .includes(
                searchValue
              ) ||

            user.companyName
              .toLowerCase()
              .includes(
                searchValue
              )


          const matchesStatus =
            statusFilter === "All" ||
            user.status ===
              statusFilter


          return (
            matchesSearch &&
            matchesStatus
          )

        }
      )

    }, [
      users,
      search,
      statusFilter,
    ])



  /*
    =====================================
    SUMMARY COUNTS
    =====================================
  */

  const totalUsers =
    users.length


  const activeUsers =
    users.filter(
      (user) =>
        user.status ===
        "Active"
    ).length


  const inactiveUsers =
    users.filter(
      (user) =>
        user.status ===
        "Inactive"
    ).length



  /*
    =====================================
    SAVE EDITED USER
    =====================================

    BACKEND / API LATER:
    CURRENT:
    Updates React state only.
  */

  const handleSaveUser = (
    updatedUser: SystemUser
  ) => {

    setUsers(
      (currentUsers) =>

        currentUsers.map(
          (user) =>

            user.id ===
            updatedUser.id

              ? updatedUser

              : user
        )
    )


    setEditingUser(
      null
    )
  }



  /*
    =====================================
    OPEN EDIT USER
    =====================================
    UserDetails sends the edit event
    back to this page.The page owns editingUser state.
  */

  const handleEditUser = (
    user: SystemUser
  ) => {

    /*
      Close User Details drawer.
    */

    setSelectedUserId(
      null
    )


    /*
      Open Edit User modal.
    */

    setEditingUser(
      user
    )
  }



  /*
    =====================================
    DISABLE / ACTIVATE USER
    =====================================
    BACKEND / API LATER:
    CURRENT:
    Changes frontend state only.
  */

  const toggleUserStatus = (
    userId: number
  ) => {

    setUsers(
      (currentUsers) =>

        currentUsers.map(
          (user) => {

            if (
              user.id !== userId
            ) {

              return user

            }


            return {

              ...user,

              status:
                user.status ===
                "Active"

                  ? "Inactive"

                  : "Active",
            }

          }
        )
    )
  }



  return (

    <div
      className="
        min-h-screen
        w-full
        box-border

        bg-[#f6f8fc]

        px-7
        py-6

        max-[700px]:p-[18px]
      "
    >


      {/* =====================================
          SUMMARY
      ====================================== */}

      <div
        className="
          mb-[14px]

          grid
          grid-cols-3
          gap-2.5

          max-[700px]:grid-cols-1
        "
      >


        {/* TOTAL USERS */}

        <div
          className="
            flex
            min-h-[105px]
            flex-col

            items-center
            justify-center

            gap-2

            rounded-[10px]

            border
            border-[#edf0f5]

            bg-white
          "
        >

          <span
            className="
              text-[11px]
              font-semibold
              text-[#344054]
            "
          >
            Total Users
          </span>


          <strong
            className="
              text-[26px]
              font-bold
              text-[#111827]
            "
          >
            {totalUsers}
          </strong>

        </div>



        {/* ACTIVE USERS */}

        <div
          className="
            flex
            min-h-[105px]
            flex-col

            items-center
            justify-center

            gap-2

            rounded-[10px]

            border
            border-[#edf0f5]

            bg-white
          "
        >

          <span
            className="
              text-[11px]
              font-semibold
              text-[#344054]
            "
          >
            Active Users
          </span>


          <strong
            className="
              text-[26px]
              font-bold
              text-[#111827]
            "
          >
            {activeUsers}
          </strong>

        </div>



        {/* INACTIVE USERS */}

        <div
          className="
            flex
            min-h-[105px]
            flex-col

            items-center
            justify-center

            gap-2

            rounded-[10px]

            border
            border-[#edf0f5]

            bg-white
          "
        >

          <span
            className="
              text-[11px]
              font-semibold
              text-[#344054]
            "
          >
            Inactive Users
          </span>


          <strong
            className="
              text-[26px]
              font-bold
              text-[#111827]
            "
          >
            {inactiveUsers}
          </strong>

        </div>


      </div>



      {/* =====================================
          USER TABLE CARD
      ====================================== */}

      <section
        className="
          min-h-[420px]

          rounded-[10px]

          border
          border-[#edf0f5]

          bg-white

          p-[15px]
        "
      >


        {/* =====================================
            TOOLBAR
        ====================================== */}

        <div
          className="
            mb-[15px]

            flex
            items-center
            gap-2

            max-[700px]:flex-col
            max-[700px]:items-stretch
          "
        >


          {/* SEARCH */}

          <div
            className="
              flex
              h-[38px]
              flex-1

              items-center
              gap-[7px]

              rounded-[7px]

              border
              border-[#d9dee8]

              px-2.5

              text-[#98a2b3]

              transition-all
              duration-200

              focus-within:border-[#4169a5]
              focus-within:ring-[3px]
              focus-within:ring-[#4169a5]/10
            "
          >

            <Search
              size={14}

              className="
                shrink-0
              "
            />


            <input
              type="text"

              placeholder="Search users..."

              value={
                search
              }

              className="
                w-full

                border-0
                bg-transparent

                text-[13px]
                text-[#344054]

                outline-none

                placeholder:text-[#98a2b3]
              "

              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>



          {/* STATUS FILTER */}

          <select
            value={
              statusFilter
            }

            className="
              h-[38px]
              min-w-[110px]

              cursor-pointer

              rounded-[7px]

              border
              border-[#d9dee8]

              bg-white

              px-2.5

              text-[13px]
              text-[#344054]

              outline-none

              transition-all
              duration-200

              focus:border-[#4169a5]
              focus:ring-[3px]
              focus:ring-[#4169a5]/10
            "

            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }
          >

            <option value="All">
              All Status
            </option>

            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>

          </select>



          {/* =====================================
              ADD USER
          ====================================== */}

          <button
            type="button"

            className="
              flex
              h-[38px]

              cursor-pointer

              items-center
              justify-center
              gap-1.5

              rounded-[7px]

              border-0

              bg-[#1683f3]

              px-[14px]

              text-[13px]
              font-semibold
              text-white

              transition-colors
              duration-200

              hover:bg-[#0d6fd3]
            "

            /*
              BACKEND LATER:

            */

            onClick={() =>
              alert(
                "Add User page will be added next."
              )
            }
          >

            <Plus
              size={14}
            />

            Add User

          </button>


        </div>



        {/* =====================================
            TABLE
        ====================================== */}

        <div
          className="
            w-full
            overflow-x-auto
          "
        >

          <table
            className="
              w-full
              border-collapse
            "
          >


            <thead>

              <tr>


                <th
                  className="
                    border
                    border-[#e7ebf0]

                    bg-slate-50

                    px-[7px]
                    py-[9px]

                    text-left
                    text-xs
                    font-semibold
                    text-[#475467]
                  "
                >
                  Name
                </th>


                <th
                  className="
                    border
                    border-[#e7ebf0]

                    bg-slate-50

                    px-[7px]
                    py-[9px]

                    text-left
                    text-xs
                    font-semibold
                    text-[#475467]
                  "
                >
                  Email
                </th>


                <th
                  className="
                    border
                    border-[#e7ebf0]

                    bg-slate-50

                    px-[7px]
                    py-[9px]

                    text-left
                    text-xs
                    font-semibold
                    text-[#475467]
                  "
                >
                  Role
                </th>


                <th
                  className="
                    border
                    border-[#e7ebf0]

                    bg-slate-50

                    px-[7px]
                    py-[9px]

                    text-left
                    text-xs
                    font-semibold
                    text-[#475467]
                  "
                >
                  Status
                </th>


                <th
                  className="
                    border
                    border-[#e7ebf0]

                    bg-slate-50

                    px-[7px]
                    py-[9px]

                    text-left
                    text-xs
                    font-semibold
                    text-[#475467]
                  "
                >
                  Last Activity
                </th>


                <th
                  className="
                    border
                    border-[#e7ebf0]

                    bg-slate-50

                    px-[7px]
                    py-[9px]

                    text-left
                    text-xs
                    font-semibold
                    text-[#475467]
                  "
                >
                  Last Login
                </th>


              </tr>

            </thead>



            <tbody>

              {
                filteredUsers.map(
                  (user) => (

                    <UserTableRow

                      key={
                        user.id
                      }

                      user={
                        user
                      }

                      selected={
                        selectedUserId ===
                        user.id
                      }

                      onClick={() =>
                        setSelectedUserId(
                          user.id
                        )
                      }

                    />

                  )
                )
              }

            </tbody>


          </table>



          {/* =====================================
              EMPTY STATE
          ====================================== */}

          {
            filteredUsers.length === 0 && (

              <div
                className="
                  p-[35px]

                  text-center

                  text-[10px]
                  text-[#98a2b3]
                "
              >

                No users found.

              </div>

            )
          }


        </div>


      </section>



      {/* =====================================
          USER DETAILS
      ====================================== */}

      {
        selectedUser && (

          <UserDetails

            user={
              selectedUser
            }

            onClose={() =>
              setSelectedUserId(
                null
              )
            }

            onEdit={() =>
              handleEditUser(
                selectedUser
              )
            }

            onViewActivity={() =>
              navigate(
                `/admin/activity-logs?user=${selectedUser.id}`
              )
            }

            onToggleStatus={() =>
              toggleUserStatus(
                selectedUser.id
              )
            }

          />

        )
      }



      {/* =====================================
          EDIT USER
      ====================================== */}

      <EditUserModal

        user={
          editingUser
        }

        onClose={() =>
          setEditingUser(
            null
          )
        }

        onSave={
          handleSaveUser
        }

      />


    </div>

  )
}


export default UserManagement