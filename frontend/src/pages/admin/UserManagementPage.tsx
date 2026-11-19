import {
  useMemo,
  useState,
} from "react"

import {
  Plus,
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

import SearchInput
  from "../../components/widgets/filters/SearchInput"

import SelectFilter
  from "../../components/widgets/filters/SelectFilter"


function UserManagement() {


  const navigate =
    useNavigate()


  const [
    users,
    setUsers,
  ] =
    useState<SystemUser[]>(
      mockUsers
    )


  const [
    selectedUserId,
    setSelectedUserId,
  ] =
    useState<number | null>(
      null
    )


  const [
    editingUser,
    setEditingUser,
  ] =
    useState<SystemUser | null>(
      null
    )



  const [
    search,
    setSearch,
  ] =
    useState("")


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



  /*disable/active user- BACKEND / API LATER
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


        {/* filter bar */}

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

          <SearchInput

            value={
              search
            }

            onChange={
              setSearch
            }

            placeholder="Search users..."

            size="sm"

            className="
              flex-1
            "

          />



          {/* STATUS FILTER */}

          <SelectFilter

            value={
              statusFilter
            }

            onChange={
              setStatusFilter
            }

            options={[
              {
                value: "All",
                label: "All Status",
              },
              {
                value: "Active",
                label: "Active",
              },
              {
                value: "Inactive",
                label: "Inactive",
              },
            ]}

            size="sm"

            ariaLabel="Filter by user status"

            className="
              min-w-[110px]
            "

          />



          {/* add user */}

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



        {/* table */}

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



          {/* empty state */}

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



      {/* user details */}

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



      {/* edit user */}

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