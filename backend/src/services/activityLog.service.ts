import type { Prisma } from "../../generated/prisma/client";
import prisma from "../config/prisma";

type Action = "Create User" | "Edit User" | "Update Profile" | "Edit Device";

export function changedProfileFields<T extends object>(previous: T, next: Partial<T>) {
  return (Object.keys(next) as (keyof T)[])
    .filter((field) => previous[field] !== next[field])
    .map(String);
}

export async function recordActivity(
  tx: Prisma.TransactionClient,
  userId: string,
  target: { id: string | null; fullName: string },
  action: Action,
  changedFields: string[] = [],
) {
  const module = action === "Edit Device" ? "Devices"
    : action === "Update Profile" ? "Profile" : "User Management";
  const user = await tx.user.findUniqueOrThrow({
    where: { id: userId },
    select: { fullName: true, userRole: { select: { roleId: true } } },
  });

  // Keep the event readable after accounts change, and store field names only.
  await tx.activityLog.create({
    data: {
      userId,
      targetUserId: target.id,
      userName: user.fullName,
      userRole: user.userRole?.roleId === "admin" ? "Admin" : "User",
      targetName: target.fullName,
      action,
      module,
      changedFields,
    },
  });
}

type ActivityQuery = {
  search?: string; role?: string; module?: string; status?: string;
  date?: string; user?: string; page: number;
};

export async function getActivityLogs(query: ActivityQuery) {
  const limit = 25;
  const where: Prisma.ActivityLogWhereInput = {
    userRole: query.role,
    module: query.module,
    status: query.status,
  };

  if (query.date) {
    // The date filter uses the same Malaysia day as the UI.
    const start = new Date(`${query.date}T00:00:00+08:00`);
    where.createdAt = { gte: start, lt: new Date(start.getTime() + 86_400_000) };
  }
  // View Activity filters by the user who performed the action.
  if (query.user) where.userId = query.user;
  if (query.search) {
    const match = { contains: query.search, mode: "insensitive" } as const;
    where.AND = [{ OR: [{ userName: match }, { targetName: match }, { action: match }, { module: match }] }];
  }

  const [logs, total, user] = await prisma.$transaction([
    prisma.activityLog.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip: (query.page - 1) * limit,
      take: limit,
    }),
    prisma.activityLog.count({ where }),
    prisma.user.findFirst({ where: { id: { in: query.user ? [query.user] : [] } }, select: { fullName: true } }),
  ]);
  return { logs, total, totalPages: Math.max(1, Math.ceil(total / limit)), userName: user?.fullName ?? null };
}
