import { isAxiosError } from "axios"
import {
  useEffect,
  useState,
} from "react"

import {
  Plus,
} from "lucide-react"

import { createUser, getUsers, updateUser, type NewUser } from "../../services/user.service"
import type { SystemUser, UserEdit } from "../../types/user"

import UserTableRow
  from "../../components/admin/UserTableRow"

import AddUser from "../../components/admin/AddUser"
import EditUser from "../../components/admin/editUser"
import UserDetails
  from "../../components/admin/UserDetails"

import SearchInput
  from "../../components/widgets/filters/SearchInput"

import SelectFilter
  from "../../components/widgets/filters/SelectFilter"


function UserManagement() {
  const [isAddingUser, setIsAddingUser] = useState(false)
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [revision, setRevision] = useState(0)
  const [users, setUsers] = useState<SystemUser[]>([])
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [summary, setSummary] = useState<{ total: number; active: number; inactive: number } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Debounce search and cancel requests for filters the user has already changed.
  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      try {
        const result = await getUsers({
          search,
          status: statusFilter === "All" ? undefined : statusFilter.toLowerCase(),
          page,
        }, controller.signal)
        if (controller.signal.aborted) return

        setUsers(result.users)
        setSummary(result.summary)
        setTotalPages(result.pagination.totalPages)
      } catch {
        if (!controller.signal.aborted) setError("Unable to load users.")
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }, 250)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [page, search, statusFilter, revision])

  const selectedUser = users.find((user) => user.id === selectedUserId)

  async function saveUser(draft: UserEdit) {
    if (!editingUser || isSaving) return
    setSaveError(null)
    setIsSaving(true)

    try {
      const saved = await updateUser(editingUser.id, draft)
      setUsers((current) => current.map((user) => user.id === saved.id ? saved : user))
      setEditingUser(null)
      setRevision((current) => current + 1)
    } catch {
      setSaveError("Unable to save this user. Check the details and try again.")
    } finally {
      setIsSaving(false)
    }
  }

  async function addUser(draft: NewUser) {
    if (isSaving) return
    setSaveError(null)
    setIsSaving(true)
    try {
      // Reload the unfiltered list and summary after creating the account.
      await createUser(draft)
      prepareListRequest()
      setPage(1)
      setSearch("")
      setStatusFilter("All")
      setRevision((current) => current + 1)
      setIsAddingUser(false)
    } catch (error) {
      const message = isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined
      setSaveError(message || "Unable to create the account. Check your details and try again.")
    } finally {
      setIsSaving(false)
    }
  }

  function prepareListRequest() {
    setSelectedUserId(null)
    setIsLoading(true)
    setError(null)
  }

  function changeSearch(value: string) {
    if (value === search) return
    prepareListRequest()
    setSearch(value)
    setPage(1)
  }

  function changeStatus(value: string) {
    if (value === statusFilter) return
    prepareListRequest()
    setStatusFilter(value)
    setPage(1)
  }

  function changePage(value: number) {
    prepareListRequest()
    setPage(value)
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


      {/* SUMMARY */}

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
            {summary?.total ?? "—"}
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
            {summary?.active ?? "—"}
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
            {summary?.inactive ?? "—"}
          </strong>

        </div>


      </div>



      {/* USER TABLE CARD */}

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
              changeSearch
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
              changeStatus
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


            onClick={() => {
              setSaveError(null)
              setIsAddingUser(true)
            }}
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
                (!isLoading && !error ? users : []).map(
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
            (isLoading || error || users.length === 0) && (

              <div
                className="
                  p-[35px]

                  text-center

                  text-[10px]
                  text-[#98a2b3]
                "
                role="status"
              >

                {error ?? (isLoading ? "Loading users..." : "No users found.")}

              </div>

            )
          }

          {totalPages > 1 && (
            <nav aria-label="User list pages" className="flex items-center justify-end gap-3 pt-4 text-sm">
              <button type="button" disabled={isLoading || page === 1} onClick={() => changePage(page - 1)}
                className="rounded-md border border-slate-200 px-3 py-1 disabled:opacity-50">
                Previous
              </button>
              <span className="text-slate-600">Page {page} of {totalPages}</span>
              <button type="button" disabled={isLoading || page >= totalPages} onClick={() => changePage(page + 1)}
                className="rounded-md border border-slate-200 px-3 py-1 disabled:opacity-50">
                Next
              </button>
            </nav>
          )}

        </div>


      </section>



      {selectedUser && !editingUser && (
        <UserDetails
          user={selectedUser}
          onClose={() => setSelectedUserId(null)}
          onEdit={() => {
            setSaveError(null)
            setEditingUser(selectedUser)
          }}
        />
      )}

      {isAddingUser && (
        <AddUser
          isSaving={isSaving}
          error={saveError}
          onClose={() => {
            if (!isSaving) setIsAddingUser(false)
          }}
          onSave={addUser}
        />
      )}

      {editingUser && (
        <EditUser
          key={editingUser.id}
          user={editingUser}
          isSaving={isSaving}
          error={saveError}
          onClose={() => {
            if (!isSaving) setEditingUser(null)
          }}
          onSave={saveUser}
        />
      )}

    </div>

  )
}


export default UserManagement