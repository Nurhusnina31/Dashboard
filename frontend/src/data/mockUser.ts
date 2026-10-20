export type UserRole =
  | "Admin"
  | "User"

export type UserStatus =
  | "Active"
  | "Inactive"


export type SystemUser = {
  id: number
  name: string
  companyName: string
  email: string
  contact: string
  role: UserRole
  status: UserStatus
  lastActivity: string
  lastLogin: string
  createdAt: string
}

export const mockUsers: SystemUser[] = [
  {
    id: 1,
    name: "ENVIRO EXCELTECH",
    companyName: "ENVIRO EXCELTECH",
    email: "sales@eetsb.com",
    contact: "+60 12-345 6789",
    role: "Admin",
    status: "Active",
    lastActivity: "20/10/2026 10:00 AM",
    lastLogin: "20/10/2026 9:30 AM",
    createdAt: "27/09/2026 11:00 AM",
  },
]