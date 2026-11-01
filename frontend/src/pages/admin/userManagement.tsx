import {useMemo,useState,} from "react"
import {Plus, Search, Pencil, UserRound, Activity, X} from "lucide-react"
import {useNavigate,} from "react-router-dom"

import {mockUsers,} from "../../data/mockUser"
import type {SystemUser,} from "../../data/mockUser"

import "./userManagement.css"
import EditUserModal from "../../components/admin/editUser.tsx"


function UserManagement() {

  const [
  pendingEditUser,
  setPendingEditUser,
] =
  useState<SystemUser | null>(
    null
  )

  const [
    isDrawerClosing,
    setIsDrawerClosing,
  ] = useState(false)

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

  setEditingUser(null)
}

  const [editingUser, setEditingUser] =
  useState<SystemUser | null>(null)

  const navigate = useNavigate()


  /*
    =====================================
    TEMPORARY MOCK USERS

    Later:
    This data will come from backend API later.
    =====================================
  */

  const [users, setUsers] =
    useState<SystemUser[]>(mockUsers)


  /*
    Currently selected user shown
    in the right-side User Details card.
  */

  const [
    selectedUserId,
    setSelectedUserId,
  ] =
    useState<number | null>(
      null
    )


  /*
    Search + filter
  */

  const [search, setSearch] =
    useState("")


  const [statusFilter, setStatusFilter] =
    useState("All")


  /*
    =====================================
    SELECTED USER
    =====================================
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
              .includes(searchValue) ||

            user.email
              .toLowerCase()
              .includes(searchValue) ||

            user.companyName
              .toLowerCase()
              .includes(searchValue)


          const matchesStatus =
            statusFilter === "All" ||
            user.status === statusFilter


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
        user.status === "Active"
    ).length


  const inactiveUsers =
    users.filter(
      (user) =>
        user.status === "Inactive"
    ).length


  /*
    =====================================
    DISABLE / ACTIVATE USER

    Temporary frontend behavior.
    Later this calls backend API.
    =====================================
  */

  const toggleUserStatus = (
    userId: number
  ) => {

    setUsers(
      (currentUsers) =>

        currentUsers.map(
          (user) => {

            if (user.id !== userId) {
              return user
            }

            return {
              ...user,

              status:
                user.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          }
        )
    )
  }


  return (

    <div className="admin-users-page">





      {/* ===================================
          MAIN CONTENT
      ==================================== */}

      <div className="admin-users-layout">


        {/* =================================
            LEFT SIDE
        ================================== */}

        <div className="admin-users-main">


          {/* SUMMARY */}

          <div className="admin-summary-grid">


            <div className="admin-summary-card">

              <span>
                Total Users
              </span>

              <strong>
                {totalUsers}
              </strong>

            </div>


            <div className="admin-summary-card">

              <span>
                Active Users
              </span>

              <strong>
                {activeUsers}
              </strong>

            </div>


            <div className="admin-summary-card">

              <span>
                Inactive Users
              </span>

              <strong>
                {inactiveUsers}
              </strong>

            </div>


          </div>



          {/* =================================
              USER TABLE CARD
          ================================== */}

          <section className="admin-user-table-card">


            {/* TOOLBAR */}

            <div className="admin-user-toolbar">


              {/* SEARCH */}

              <div className="admin-user-search">

                <Search size={14} />

                <input
                  type="text"

                  placeholder="Search users..."

                  value={search}

                  onChange={(e) =>
                    setSearch(
                      e.target.value
                    )
                  }
                />

              </div>



              {/* STATUS */}

              <select
                value={statusFilter}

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



              {/* ADD USER */}

              <button
                type="button"
                className="admin-add-user-button"

                onClick={() => {
                  alert(
                    "Add User page will be added next."
                  )
                }}
              >

                <Plus size={14} />

                Add User

              </button>

            </div>



            {/* TABLE */}

            <div className="admin-table-wrapper">

              <table className="admin-users-table">

                <thead>

                  <tr>

                    <th>
                      Name
                    </th>

                    <th>
                      Email
                    </th>

                    <th>
                      Role
                    </th>

                    <th>
                      Status
                    </th>

                    <th>
                      Last Activity
                    </th>

                    <th>
                      Last Login
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {filteredUsers.map(
                    (user) => (

                      <tr
                        key={user.id}

                        className={
                          selectedUserId ===
                          user.id
                            ? "selected-user-row"
                            : ""
                        }

                        onClick={() =>
                          setSelectedUserId(
                            user.id
                          )
                        }
                      >

                        <td>

                          <div className="admin-table-name">

                            <UserRound
                              size={14}
                            />

                            {user.name}

                          </div>

                        </td>


                        <td>
                          {user.email}
                        </td>


                        <td>
                          {user.role}
                        </td>


                        <td>

                          <span
                            className={
                              user.status ===
                              "Active"
                                ? "admin-status active"
                                : "admin-status inactive"
                            }
                          >
                            {user.status}
                          </span>

                        </td>


                        <td>
                          {user.lastActivity}
                        </td>


                        <td>
                          {user.lastLogin}
                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>


              {filteredUsers.length === 0 && (

                <div className="admin-users-empty">

                  No users found.

                </div>

              )}

            </div>

          </section>

        </div>



        {/* =================================
              USER DETAILS DRAWER
          ================================== */}

          {selectedUser && (

            <div
              className="admin-user-drawer-overlay"

              onClick={() =>
                setSelectedUserId(null)
              }
            >

              <aside
                className={
                  isDrawerClosing
                    ? "admin-user-details-drawer drawer-closing"
                    : "admin-user-details-drawer"
                }

                onClick={(e) =>
                  e.stopPropagation()
                }

                onAnimationEnd={() => {

                  if (
                    isDrawerClosing &&
                    pendingEditUser
                  ) {

                    setEditingUser(
                      pendingEditUser
                    )

                    setSelectedUserId(
                      null
                    )

                    setPendingEditUser(
                      null
                    )

                    setIsDrawerClosing(
                      false
                    )

                  }

                }}
              >


                {/* HEADER */}

                <div className="admin-user-drawer-header">

                  <div>

                    <h2>
                      User Details
                    </h2>

                    <p>
                      View and manage user information.
                    </p>

                  </div>


                  <button
                    type="button"
                    className="admin-user-drawer-close"

                    onClick={() =>
                      setSelectedUserId(null)
                    }
                  >
                    <X size={18} />
                  </button>

                </div>



                {/* AVATAR */}

                <div className="admin-user-detail-avatar">

                  {
                    selectedUser.name
                      .charAt(0)
                      .toUpperCase()
                  }

                </div>



                {/* DETAILS */}

                <div className="admin-detail-row">

                  <span>
                    Name
                  </span>

                  <strong>
                    {selectedUser.name}
                  </strong>

                </div>


                <div className="admin-detail-row">

                  <span>
                    Company Name
                  </span>

                  <strong>
                    {selectedUser.companyName}
                  </strong>

                </div>


                <div className="admin-detail-row">

                  <span>
                    Email
                  </span>

                  <strong>
                    {selectedUser.email}
                  </strong>

                </div>


                <div className="admin-detail-row">

                  <span>
                    Contact
                  </span>

                  <strong>
                    {selectedUser.contact}
                  </strong>

                </div>


                <div className="admin-detail-row">

                  <span>
                    Status
                  </span>

                  <strong
                    className={
                      selectedUser.status === "Active"
                        ? "admin-detail-status active"
                        : "admin-detail-status inactive"
                    }
                  >
                    {selectedUser.status}
                  </strong>

                </div>


                <div className="admin-detail-row">

                  <span>
                    Role
                  </span>

                  <strong className="admin-role-badge">
                    {selectedUser.role}
                  </strong>

                </div>


                <div className="admin-detail-row">

                  <span>
                    Created At
                  </span>

                  <strong>
                    {selectedUser.createdAt}
                  </strong>

                </div>


                <div className="admin-detail-row">

                  <span>
                    Last Login
                  </span>

                  <strong>
                    {selectedUser.lastLogin}
                  </strong>

                </div>



                {/* ACTIONS */}

                <div className="admin-detail-actions">

                  <button
                    type="button"
                    className="admin-edit-user-button"

                    onClick={() => {

                      setPendingEditUser(
                        selectedUser
                      )

                      setIsDrawerClosing(
                        true
                      )

                    }}
                  >
                    <Pencil size={14} />

                    Edit User
                  </button>


                  <button
                    type="button"
                    className="admin-view-activity-button"

                    onClick={() =>
                      navigate(
                        `/admin/activity-logs?user=${selectedUser.id}`
                      )
                    }
                  >
                    <Activity size={14} />

                    View Activity
                  </button>


                  <button
                    type="button"
                    className="admin-toggle-user-button"

                    onClick={() =>
                      toggleUserStatus(
                        selectedUser.id
                      )
                    }
                  >

                    {
                      selectedUser.status === "Active"
                        ? "Disable User"
                        : "Activate User"
                    }

                  </button>

                </div>


              </aside>

  </div>

)}

      </div>

      {/*edit user popup modal*/}
      <EditUserModal
          user={editingUser}

          onClose={() =>
            setEditingUser(null)
          }

          onSave={handleSaveUser}
        />

            </div>
          )
}


export default UserManagement