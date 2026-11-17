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

import ActivityLogRow
  from "../../components/admin/ActivityLogRow"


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

    This can remain even after the
    backend/API is connected.
  */

  const [
    searchParams,
  ] =
    useSearchParams()


  const userFromUrl =
    searchParams.get(
      "user"
    )



  /*
    =====================================
    FILTER STATES
    =====================================
  */

  const [
    search,
    setSearch,
  ] =
    useState("")


  const [
    roleFilter,
    setRoleFilter,
  ] =
    useState("All")


  const [
    moduleFilter,
    setModuleFilter,
  ] =
    useState("All")


  const [
    statusFilter,
    setStatusFilter,
  ] =
    useState("All")


  const [
    dateFilter,
    setDateFilter,
  ] =
    useState("")



  /*
    =====================================
    FILTER ACTIVITY LOGS
    =====================================

    BACKEND / API LATER:

    CURRENT:
    Filtering is performed on
    mockActivityLogs.

    LATER:

    Option 1:
    Fetch all logs from backend and
    continue filtering here.

    Option 2:
    Send filters to backend:

      GET /activity-logs
        ?search=...
        &role=...
        &module=...
        &status=...
        &date=...
        &user=...

    Then frontend filtering may no
    longer be necessary.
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
              .includes(
                searchValue
              ) ||

            log.action
              .toLowerCase()
              .includes(
                searchValue
              ) ||

            log.module
              .toLowerCase()
              .includes(
                searchValue
              ) ||

            log.description
              .toLowerCase()
              .includes(
                searchValue
              )



          /*
            ROLE
          */

          const matchesRole =
            roleFilter === "All" ||
            log.role ===
              roleFilter



          /*
            MODULE
          */

          const matchesModule =
            moduleFilter === "All" ||
            log.module ===
              moduleFilter



          /*
            STATUS
          */

          const matchesStatus =
            statusFilter === "All" ||
            log.status ===
              statusFilter



          /*
            DATE
          */

          const matchesDate =
            dateFilter === "" ||
            log.date ===
              dateFilter



          /*
            USER FROM URL
          */

          const matchesUser =
            !userFromUrl ||
            log.userId ===
              Number(
                userFromUrl
              )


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

    setSearch(
      ""
    )

    setRoleFilter(
      "All"
    )

    setModuleFilter(
      "All"
    )

    setStatusFilter(
      "All"
    )

    setDateFilter(
      ""
    )

  }



  /*
    =====================================
    GET SELECTED USER NAME
    =====================================

    Used when Activity Logs is opened
    from User Management.

    BACKEND / API LATER:

    CURRENT:
    User name is found from mockActivityLogs.

    LATER:
    This can use API-loaded activity logs
    or a separate user endpoint.
  */

  const selectedUserName =
    userFromUrl

      ? mockActivityLogs.find(
          (log) =>
            log.userId ===
            Number(
              userFromUrl
            )
        )?.user

      : null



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
          SELECTED USER CONTEXT
      ====================================== */}

      {
        selectedUserName && (

          <div
            className="
              mb-3

              flex
              items-center
              gap-[5px]

              rounded-lg

              border
              border-blue-100

              bg-blue-50

              px-[14px]
              py-2.5

              text-xs
              text-[#475467]
            "
          >

            Viewing activity history for

            <strong
              className="
                font-semibold
                text-blue-700
              "
            >
              {selectedUserName}
            </strong>

          </div>

        )
      }



      {/* =====================================
          FILTER CARD
      ====================================== */}

      <section
        className="
          mb-4

          flex
          items-center
          gap-2.5

          rounded-xl

          border
          border-[#edf0f5]

          bg-white

          p-4

          shadow-[0_2px_8px_rgba(15,23,42,0.04)]

          max-[1050px]:flex-wrap

          max-[700px]:flex-col
          max-[700px]:items-stretch
        "
      >


        {/* SEARCH */}

        <div
          className="
            flex
            h-10
            flex-1

            items-center
            gap-[7px]

            rounded-[7px]

            border
            border-[#d9dee8]

            bg-white

            px-[11px]

            text-[#98a2b3]

            transition-all
            duration-200

            focus-within:border-[#1683f3]
            focus-within:ring-[3px]
            focus-within:ring-[#1683f3]/10

            max-[1050px]:basis-full

            max-[700px]:w-full
          "
        >

          <Search
            size={15}

            className="
              shrink-0
            "
          />


          <input
            type="text"

            placeholder="Search activity..."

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



        {/* =====================================
            MODULE FILTER
        ====================================== */}

        <select
          value={
            moduleFilter
          }

          className="
            h-10
            min-w-[120px]

            cursor-pointer

            rounded-lg

            border
            border-[#d9dee8]

            bg-white

            px-[11px]

            text-[13px]
            text-[#475467]

            outline-none

            transition-all
            duration-200

            focus:border-[#1683f3]
            focus:ring-[3px]
            focus:ring-[#1683f3]/10

            max-[1050px]:flex-1

            max-[700px]:w-full
            max-[700px]:min-w-0
          "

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



        {/* =====================================
            ROLE FILTER
        ====================================== */}

        <select
          value={
            roleFilter
          }

          className="
            h-10
            min-w-[120px]

            cursor-pointer

            rounded-lg

            border
            border-[#d9dee8]

            bg-white

            px-[11px]

            text-[13px]
            text-[#475467]

            outline-none

            transition-all
            duration-200

            focus:border-[#1683f3]
            focus:ring-[3px]
            focus:ring-[#1683f3]/10

            max-[1050px]:flex-1

            max-[700px]:w-full
            max-[700px]:min-w-0
          "

          onChange={(e) =>
            setRoleFilter(
              e.target.value
            )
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



        {/* =====================================
            STATUS FILTER
        ====================================== */}

        <select
          value={
            statusFilter
          }

          className="
            h-10
            min-w-[120px]

            cursor-pointer

            rounded-lg

            border
            border-[#d9dee8]

            bg-white

            px-[11px]

            text-[13px]
            text-[#475467]

            outline-none

            transition-all
            duration-200

            focus:border-[#1683f3]
            focus:ring-[3px]
            focus:ring-[#1683f3]/10

            max-[1050px]:flex-1

            max-[700px]:w-full
            max-[700px]:min-w-0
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

          <option value="Success">
            Success
          </option>

          <option value="Failed">
            Failed
          </option>

        </select>



        {/* =====================================
            DATE FILTER
        ====================================== */}

        <input
          type="date"

          value={
            dateFilter
          }

          className="
            h-10
            min-w-[135px]

            rounded-lg

            border
            border-[#d9dee8]

            bg-white

            px-[11px]

            text-[13px]
            text-[#475467]

            outline-none

            transition-all
            duration-200

            focus:border-[#1683f3]
            focus:ring-[3px]
            focus:ring-[#1683f3]/10

            max-[1050px]:flex-1

            max-[700px]:w-full
            max-[700px]:min-w-0
          "

          onChange={(e) =>
            setDateFilter(
              e.target.value
            )
          }
        />



        {/* =====================================
            CLEAR FILTER
        ====================================== */}

        <button
          type="button"

          className="
            flex
            h-10

            cursor-pointer

            items-center
            justify-center
            gap-1.5

            rounded-lg

            border
            border-[#d9dee8]

            bg-white

            px-[13px]

            text-xs
            font-semibold
            text-[#475467]

            transition-all
            duration-150

            hover:border-[#cfd5df]
            hover:bg-slate-50

            max-[700px]:w-full
          "

          onClick={
            clearFilters
          }
        >

          <RotateCcw
            size={14}
          />

          Clear

        </button>


      </section>



      {/* =====================================
          ACTIVITY TABLE CARD
      ====================================== */}

      <section
        className="
          rounded-xl

          border
          border-[#edf0f5]

          bg-white

          p-[18px]

          shadow-[0_2px_8px_rgba(15,23,42,0.04)]
        "
      >


        {/* =====================================
            TABLE HEADER
        ====================================== */}

        <div
          className="
            mb-[14px]

            flex
            items-center
            justify-between
            gap-[15px]

            max-[700px]:flex-col
            max-[700px]:items-start
          "
        >

          <div>

            <h2
              className="
                m-0

                text-base
                font-semibold
                text-[#344054]
              "
            >
              Activity History
            </h2>


            <p
              className="
                mt-1
                mb-0

                text-xs
                text-[#98a2b3]
              "
            >
              Recent activities recorded
              by the system.
            </p>

          </div>



          {/* RECORD COUNT */}

          <span
            className="
              inline-flex
              items-center

              whitespace-nowrap

              rounded-full

              bg-slate-100

              px-2.5
              py-1.5

              text-[11px]
              font-semibold
              text-[#667085]
            "
          >

            {filteredLogs.length}
            {" "}
            records

          </span>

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
              min-w-[850px]

              border-collapse
            "
          >


            {/* =====================================
                TABLE HEADER
            ====================================== */}

            <thead>

              <tr>


                <th
                  className="
                    border-b
                    border-[#e7ebf0]

                    bg-slate-50

                    px-2.5
                    py-3

                    text-left
                    text-xs
                    font-semibold
                    whitespace-nowrap
                    text-[#475467]
                  "
                >
                  User
                </th>


                <th
                  className="
                    border-b
                    border-[#e7ebf0]

                    bg-slate-50

                    px-2.5
                    py-3

                    text-left
                    text-xs
                    font-semibold
                    whitespace-nowrap
                    text-[#475467]
                  "
                >
                  Role
                </th>


                <th
                  className="
                    border-b
                    border-[#e7ebf0]

                    bg-slate-50

                    px-2.5
                    py-3

                    text-left
                    text-xs
                    font-semibold
                    whitespace-nowrap
                    text-[#475467]
                  "
                >
                  Action
                </th>


                <th
                  className="
                    border-b
                    border-[#e7ebf0]

                    bg-slate-50

                    px-2.5
                    py-3

                    text-left
                    text-xs
                    font-semibold
                    whitespace-nowrap
                    text-[#475467]
                  "
                >
                  Module
                </th>


                <th
                  className="
                    border-b
                    border-[#e7ebf0]

                    bg-slate-50

                    px-2.5
                    py-3

                    text-left
                    text-xs
                    font-semibold
                    whitespace-nowrap
                    text-[#475467]
                  "
                >
                  Description
                </th>


                <th
                  className="
                    border-b
                    border-[#e7ebf0]

                    bg-slate-50

                    px-2.5
                    py-3

                    text-left
                    text-xs
                    font-semibold
                    whitespace-nowrap
                    text-[#475467]
                  "
                >
                  Status
                </th>


                <th
                  className="
                    border-b
                    border-[#e7ebf0]

                    bg-slate-50

                    px-2.5
                    py-3

                    text-left
                    text-xs
                    font-semibold
                    whitespace-nowrap
                    text-[#475467]
                  "
                >
                  Date
                </th>


                <th
                  className="
                    border-b
                    border-[#e7ebf0]

                    bg-slate-50

                    px-2.5
                    py-3

                    text-left
                    text-xs
                    font-semibold
                    whitespace-nowrap
                    text-[#475467]
                  "
                >
                  Time
                </th>


              </tr>

            </thead>



            {/* =====================================
                TABLE BODY
            ====================================== */}

            <tbody>

              {
                filteredLogs.map(
                  (log) => (

                    <ActivityLogRow

                      key={
                        log.id
                      }

                      log={
                        log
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
            filteredLogs.length === 0 && (

              <div
                className="
                  flex
                  min-h-[150px]

                  items-center
                  justify-center

                  p-5

                  text-center

                  text-[13px]
                  text-[#98a2b3]
                "
              >

                No activity logs found.

              </div>

            )
          }


        </div>


      </section>


    </div>

  )
}


export default ActivityLogs