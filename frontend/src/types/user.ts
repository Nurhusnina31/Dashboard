export type UserRole =
  | "Admin"
  | "User"

export type UserStatus =
  | "Active"
  | "Inactive"


export type SystemUser = {
  id: string
  name: string
  companyName: string
  organizationName: string
  email: string
  contact: string
  role: string
  status: UserStatus
  lastActivity: string
  lastLogin: string
  createdAt: string
}

export type UserEdit = Pick<SystemUser, "name" | "companyName" | "organizationName" | "contact">
