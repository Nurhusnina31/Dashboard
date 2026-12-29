import type { SystemUser, UserEdit } from "../types/user";
import api from "./api";

type UserAccount = {
  id: string;
  fullName: string;
  email: string;
  companyName: string | null;
  organizationName: string | null;
  contact: string | null;
  role: string | null;
  isActive: boolean;
  lastLogin: string | null;
  createdAt: string;
};

type UserList = {
  users: UserAccount[];
  summary: { total: number; active: number; inactive: number };
  pagination: { page: number; totalPages: number };
};

const dateTime = new Intl.DateTimeFormat("en-MY", {
  dateStyle: "short",
  timeStyle: "short",
});

function toSystemUser(user: UserAccount): SystemUser {
  return {
    id: user.id,
    name: user.fullName,
    email: user.email,
    companyName: user.companyName ?? "",
    organizationName: user.organizationName ?? "",
    contact: user.contact ?? "",
    role: user.role ?? "—",
    status: user.isActive ? "Active" : "Inactive",
    lastActivity: "—",
    lastLogin: user.lastLogin ? dateTime.format(new Date(user.lastLogin)) : "—",
    createdAt: dateTime.format(new Date(user.createdAt)),
  };
}

export async function getUsers(
  params: { search: string; status?: string; page: number },
  signal: AbortSignal,
) {
  const { data: { data } } = await api.get<{ data: UserList }>("/users", { params, signal });
  return { ...data, users: data.users.map(toSystemUser) };
}

export async function updateUser(id: string, draft: UserEdit) {
  const { data: { data } } = await api.patch<{ data: UserAccount }>(`/users/${id}`, {
    fullName: draft.name,
    companyName: draft.companyName,
    organizationName: draft.organizationName,
    contact: draft.contact,
  });
  return toSystemUser(data);
}

export type NewUser = {
  fullName: string;
  email: string;
  password: string;
  role: "user" | "admin";
  companyName: string;
  organizationName: string;
  contact: string;
};

export async function createUser(draft: NewUser) {
  await api.post("/users", draft);
}
