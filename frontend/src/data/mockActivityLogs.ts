export type ActivityStatus =
  | "Success"
  | "Failed"

  export type ActivityRole =
  | "Admin"
  | "User"

export type ActivityLog = {
  id: number

  // Connect the log to a user
  userId: number

  user: string
  role: ActivityRole
  action: string
  module: string
  description: string
  status: ActivityStatus
  date: string
  time: string
}


export const mockActivityLogs: ActivityLog[] = [
  {
    id: 1,
    userId: 1,
    user: "Admin User",
    role: "Admin",
    action: "Create User",
    module: "User Management",
    description:
      "Admin created a new user account.",
    status: "Success",
    date: "2026-10-20",
    time: "09:15",
  },

  {
    id: 2,
    userId: 2,
    user: "Sample User",
    role: "User",
    action: "Download Report",
    module: "Report",
    description:
      "User downloaded an air quality report.",
    status: "Success",
    date: "2026-10-20",
    time: "10:20",
  },

  {
    id: 3,
    userId: 1,
    user: "Admin User",
    role: "Admin",
    action: "Disable User",
    module: "User Management",
    description:
      "Admin disabled a user account.",
    status: "Success",
    date: "2026-10-20",
    time: "11:00",
  },

  {
    id: 4,
    userId: 2,
    user: "Sample User",
    role: "User",
    action: "Update Profile",
    module: "Profile",
    description:
      "User updated profile information.",
    status: "Success",
    date: "2026-10-20",
    time: "11:30",
  },
]