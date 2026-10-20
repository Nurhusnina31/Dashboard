import {
  useMemo,
  useState,
} from "react"

import {
  Search,
  RotateCcw,
} from "lucide-react"

import {
  useSearchParams,
} from "react-router-dom"

import {
  mockActivityLogs,
} from "../../data/mockActivityLogs"

import "./activityLogs.css"


function ActivityLogs() {

  /*
    =====================================
    GET USER ID FROM URL
    =====================================

    Example:

    /admin/activity-logs?user=2

    userFromUrl = "2"

    If there is no ?user=...
    all activity logs will be shown.
  */

  const [searchParams] =
    useSearchParams()


  const userFromUrl =
    searchParams.get("user")

    const [roleFilter, setRoleFilter] =
  useState("All")


  /*
    =====================================
    FILTER STATES
    =====================================
  */

  const [search, setSearch] =
    useState("")


  const [moduleFilter, setModuleFilter] =
    useState("All")


  const [statusFilter, setStatusFilter] =
    useState("All")


  const [dateFilter, setDateFilter] =
    useState("")



  /*
    =====================================
    FILTER ACTIVITY LOGS
    =====================================
  */

  const filteredLogs =
    useMemo(() => {

      return mockActivityLogs.filter(
        (log) => {

          /*
            SEARCH
          */

          const searchValue =
            search.toLowerCase()


          const matchesSearch =
            log.user
              .toLowerCase()
              .includes(searchValue) ||

            log.action
              .toLowerCase()
              .includes(searchValue) ||

            log.module
              .toLowerCase()
              .includes(searchValue) ||

            log.description
              .toLowerCase()
              .includes(searchValue)


          /*
            MODULE FILTER
          */
        
            const matchesRole =
                roleFilter === "All" ||
                log.role === roleFilter

          const matchesModule =
            moduleFilter === "All" ||
            log.module === moduleFilter


          /*
            STATUS FILTER
          */

          const matchesStatus =
            statusFilter === "All" ||
            log.status === statusFilter


          /*
            DATE FILTER
          */

          const matchesDate =
            dateFilter === "" ||
            log.date === dateFilter


          /*
            USER FILTER

            If userFromUrl does not exist,
            show all users.

            If userFromUrl exists,
            show only that user's logs.
          */

          const matchesUser =
            !userFromUrl ||
            log.userId === Number(userFromUrl)


          return (
            matchesSearch &&
            matchesRole &&
            matchesModule &&
            matchesStatus &&
            matchesDate &&
            matchesUser
          )
        }
      )

    }, [
      search,
      roleFilter,
      moduleFilter,
      statusFilter,
      dateFilter,
      userFromUrl,
    ])


  /*
    =====================================
    CLEAR FILTERS
    =====================================
  */

  const clearFilters = () => {

    setSearch("")
    setRoleFilter("All")
    setModuleFilter("All")
    setStatusFilter("All")
    setDateFilter("")
  }


  /*
    =====================================
    GET SELECTED USER NAME
    =====================================

    This is only used to show:
    "Activity for Sample User"

    when opened from User Management.
  */

  const selectedUserName =
    userFromUrl
      ? mockActivityLogs.find(
          (log) =>
            log.userId === Number(userFromUrl)
        )?.user
      : null


  return (

    <div className="activity-logs-page">


      {/* =================================
          HEADER
      ================================== */}

      <div className="activity-logs-header">

        <div>

          <h1>
            Activity Logs
          </h1>


          <p>
            {
              selectedUserName
                ? `Activity history for ${selectedUserName}`
                : "Monitor user activities and system events."
            }
          </p>

        </div>

      </div>



      {/* =================================
          FILTER SECTION
      ================================== */}

      <section className="activity-filter-card">


        {/* SEARCH */}

        <div className="activity-search-box">

          <Search size={15} />


          <input
            type="text"

            placeholder="Search activity..."

            value={search}

            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>



        {/* MODULE FILTER */}

        <select
          value={moduleFilter}

          onChange={(e) =>
            setModuleFilter(
              e.target.value
            )
          }
        >

          <option value="All">
            All Modules
          </option>

          <option value="Authentication">
            Authentication
          </option>

          <option value="Profile">
            Profile
          </option>

          <option value="User Management">
            User Management
          </option>

          <option value="Report">
            Report
          </option>

        </select>

        <select
            value={roleFilter}
            onChange={(e) =>
                setRoleFilter(e.target.value)
            }
            >
            <option value="All">
                All Roles
            </option>

            <option value="Admin">
                Admin
            </option>

            <option value="User">
                User
            </option>
        </select>

        {/* STATUS FILTER */}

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

          <option value="Success">
            Success
          </option>

          <option value="Failed">
            Failed
          </option>

        </select>



        {/* DATE FILTER */}

        <input
          type="date"

          className="activity-date-filter"

          value={dateFilter}

          onChange={(e) =>
            setDateFilter(
              e.target.value
            )
          }
        />



        {/* CLEAR FILTER */}

        <button
          type="button"

          className="activity-clear-button"

          onClick={clearFilters}
        >

          <RotateCcw size={14} />

          Clear

        </button>

      </section>



      {/* =================================
          TABLE CARD
      ================================== */}

      <section className="activity-table-card">


        {/* TABLE HEADER */}

        <div className="activity-table-header">

          <div>

            <h2>
              Activity History
            </h2>


            <p>
              Recent activities recorded
              by the system.
            </p>

          </div>


          <span>
            {filteredLogs.length}
            {" "}
            records
          </span>

        </div>



        {/* =================================
            TABLE
        ================================== */}

        <div className="activity-table-wrapper">

          <table className="activity-table">


            <thead>

              <tr>

                <th>
                  User
                </th>

                <th>
                  Role
                </th>

                <th>
                  Action
                </th>

                <th>
                  Module
                </th>

                <th>
                  Description
                </th>

                <th>
                  Status
                </th>

                <th>
                  Date
                </th>

                <th>
                  Time
                </th>

              </tr>

            </thead>



            <tbody>

              {filteredLogs.map(
                (log) => (

                  <tr key={log.id}>


                    {/* USER */}

                    <td>

                      <strong className="activity-user-name">
                        {log.user}
                      </strong>

                    </td>

                    {/* ROLE */}

                    <td>
                        <span
                            className={
                            log.role === "Admin"
                                ? "activity-role admin"
                                : "activity-role user"
                            }
                        >
                            {log.role}
                        </span>
                    </td>



                    {/* ACTION */}

                    <td>
                      {log.action}
                    </td>



                    {/* MODULE */}

                    <td>

                      <span className="activity-module">
                        {log.module}
                      </span>

                    </td>



                    {/* DESCRIPTION */}

                    <td className="activity-description">
                      {log.description}
                    </td>



                    {/* STATUS */}

                    <td>

                      <span
                        className={
                          log.status === "Success"
                            ? "activity-status success"
                            : "activity-status failed"
                        }
                      >
                        {log.status}
                      </span>

                    </td>



                    {/* DATE */}

                    <td>
                      {log.date}
                    </td>



                    {/* TIME */}

                    <td>
                      {log.time}
                    </td>


                  </tr>

                )
              )}

            </tbody>

          </table>



          {/* =================================
              EMPTY STATE
          ================================== */}

          {filteredLogs.length === 0 && (

            <div className="activity-empty">

              No activity logs found.

            </div>

          )}

        </div>

      </section>

    </div>
  )
}


export default ActivityLogs