import {
  useEffect,
  useState,
} from "react"

import {
  RotateCcw,
} from "lucide-react"

import {
  useSearchParams,
} from "react-router-dom"

import { getActivityLogs } from "../../services/activityLog.service"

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
    searchParams, setSearchParams,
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



  const parameters = new URLSearchParams()
  // Send the selected account ID to filter actions performed by that user.
  if (userFromUrl) parameters.set("user", userFromUrl)
  if (search.trim()) parameters.set("search", search.trim())
  if (roleFilter !== "All") parameters.set("role", roleFilter)
  if (moduleFilter !== "All") parameters.set("module", moduleFilter)
  if (statusFilter !== "All") parameters.set("status", statusFilter)
  if (dateFilter) parameters.set("date", dateFilter)
  const query = parameters.toString()

  const [paging, setPaging] = useState({ query, page: 1 })
  const page = paging.query === query ? paging.page : 1
  const requestKey = JSON.stringify([query, page])
  const [result, setResult] = useState<{
    key: string
    data?: Awaited<ReturnType<typeof getActivityLogs>>
    error?: string
  } | null>(null)

  // Cancel in-flight requests when filters or the page change.
  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      try {
        const data = await getActivityLogs(query, page, controller.signal)
        if (!controller.signal.aborted) setResult({ key: requestKey, data })
      } catch {
        if (!controller.signal.aborted) setResult({ key: requestKey, error: "Unable to load activity logs." })
      }
    }, 250)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [query, page, requestKey])

  const current = result?.key === requestKey ? result : null
  const filteredLogs = current?.data?.logs ?? []
  const selectedUserName = userFromUrl ? current?.data?.userName ?? "Selected account" : null

  function clearFilters() {
    setSearch("")
    setRoleFilter("All")
    setModuleFilter("All")
    setStatusFilter("All")
    setDateFilter("")
    setPaging({ query: "", page: 1 })
    if (userFromUrl) setSearchParams({}, { replace: true })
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

            Showing actions performed by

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
              value: "Devices",
              label: "Devices",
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

            {current?.data?.total ?? 0}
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

                {current?.error ?? (current ? "No activity logs found." : "Loading activity logs...")}

              </div>

            )
          }


          {(current?.data?.totalPages ?? 1) > 1 && (
            <nav aria-label="Activity log pages" className="flex items-center justify-end gap-3 pt-4 text-sm">
              <button type="button" disabled={page <= 1}
                className="rounded-md border border-slate-200 px-3 py-1 disabled:opacity-50"
                onClick={() => setPaging({ query, page: page - 1 })}>Previous</button>
              <span>Page {page} of {current?.data?.totalPages}</span>
              <button type="button" disabled={page >= (current?.data?.totalPages ?? 1)}
                className="rounded-md border border-slate-200 px-3 py-1 disabled:opacity-50"
                onClick={() => setPaging({ query, page: page + 1 })}>Next</button>
            </nav>
          )}

        </div>


      </section>


    </div>

  )
}


export default ActivityLogs