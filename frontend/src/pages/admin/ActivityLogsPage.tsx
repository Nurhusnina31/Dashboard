import {
  useMemo,
  useState,
} from "react"

import {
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

import SearchInput
  from "../../components/widgets/filters/SearchInput"

import SelectFilter
  from "../../components/widgets/filters/SelectFilter"

import DateFilter
  from "../../components/widgets/filters/DateFilter"


function ActivityLogs() {


  {/*Get User ID froom URL- /admin/activity-logs?user=2*/}

  const [
    searchParams,
  ] =
    useSearchParams()


  const userFromUrl =
    searchParams.get(
      "user"
    )



  {/*Filter States*/}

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



  {/*Filter Activity Logs- BACKEND / API LATER:

    CURRENT:
    Filtering is performed on mockActivityLogs.*/}

  const filteredLogs =
    useMemo(() => {

      return mockActivityLogs.filter(
        (log) => {


          {/*Search*/}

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



          {/*Role*/}

          const matchesRole =
            roleFilter === "All" ||
            log.role ===
              roleFilter



          {/*Module*/}

          const matchesModule =
            moduleFilter === "All" ||
            log.module ===
              moduleFilter



          {/*Status*/}

          const matchesStatus =
            statusFilter === "All" ||
            log.status ===
              statusFilter



          {/*Date*/}

          const matchesDate =
            dateFilter === "" ||
            log.date ===
              dateFilter



          /*User From URL*/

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



  /*Clear Filters*/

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



  {/*Get selected user name - BACKEND / API LATER
    Used when Activity Logs is opened from User Management.*/}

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


      {/* Selected User Context */}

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



      {/* Filter Card*/}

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


        {/* Search*/}

        <SearchInput

          value={
            search
          }

          onChange={
            setSearch
          }

          placeholder="Search activity..."

          size="md"

          className="
            flex-1

            max-[1050px]:basis-full

            max-[700px]:w-full
          "

        />



        {/* Module Filter */}

        <SelectFilter

          value={
            moduleFilter
          }

          onChange={
            setModuleFilter
          }

          options={[
            {
              value: "All",
              label: "All Modules",
            },
            {
              value: "Authentication",
              label: "Authentication",
            },
            {
              value: "Profile",
              label: "Profile",
            },
            {
              value: "User Management",
              label: "User Management",
            },
            {
              value: "Report",
              label: "Report",
            },
          ]}

          size="md"

          ariaLabel="Filter by module"

          className="
            min-w-[120px]

            max-[1050px]:flex-1

            max-[700px]:w-full
            max-[700px]:min-w-0
          "

        />



        {/* Role Filter*/}

        <SelectFilter

          value={
            roleFilter
          }

          onChange={
            setRoleFilter
          }

          options={[
            {
              value: "All",
              label: "All Roles",
            },
            {
              value: "Admin",
              label: "Admin",
            },
            {
              value: "User",
              label: "User",
            },
          ]}

          size="md"

          ariaLabel="Filter by role"

          className="
            min-w-[120px]

            max-[1050px]:flex-1

            max-[700px]:w-full
            max-[700px]:min-w-0
          "

        />



        {/* Status Filter*/}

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
              value: "Success",
              label: "Success",
            },
            {
              value: "Failed",
              label: "Failed",
            },
          ]}

          size="md"

          ariaLabel="Filter by status"

          className="
            min-w-[120px]

            max-[1050px]:flex-1

            max-[700px]:w-full
            max-[700px]:min-w-0
          "

        />



        {/* Date Filter*/}

        <DateFilter

          value={
            dateFilter
          }

          onChange={
            setDateFilter
          }

          size="md"

          className="
            min-w-[135px]

            max-[1050px]:flex-1

            max-[700px]:w-full
            max-[700px]:min-w-0
          "

        />



        {/* Clear Filter*/}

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



      {/* Activity Table Card */}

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


        {/*Table Header*/}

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



          {/* Record Count */}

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



        {/* Table */}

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


            {/* Table Header */}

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



            {/* Table Body */}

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



          {/* Empty State */}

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