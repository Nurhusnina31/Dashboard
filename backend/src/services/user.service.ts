import { changedProfileFields, recordActivity } from "./activityLog.service";
import bcrypt from "bcrypt";
import { Prisma } from "../../generated/prisma/client";
import prisma from "../config/prisma";
import { ConflictError, NotFoundError } from "../utils/errors";

const userSelect = {
  id: true,
  fullName: true,
  email: true,
  companyName: true,
  organizationName: true,
  contact: true,
  isActive: true,
  lastLogin: true,
  createdAt: true,
  userRole: { select: { role: { select: { roleName: true } } } },
} satisfies Prisma.UserSelect;

type UserRecord = Prisma.UserGetPayload<{ select: typeof userSelect }>;
type UserUpdate = Pick<UserRecord, "fullName" | "companyName" | "organizationName" | "contact">;

function formatUser({ userRole, ...user }: UserRecord) {
  return { ...user, role: userRole?.role.roleName ?? null };
}

type UserListQuery = {
  search: string;
  status?: "active" | "inactive";
  page: number;
};

export async function getUsers({ search, status, page }: UserListQuery) {
  const pageSize = 25;
  const where: Prisma.UserWhereInput = {};
  if (status) where.isActive = status === "active";
  if (search) {
    const match = { contains: search, mode: "insensitive" } as const;
    where.OR = [{ fullName: match }, { email: match }, { companyName: match }];
  }

  // Summary counts cover every account, regardless of the current filters.
  const [users, matching, active, inactive] = await prisma.$transaction([
    prisma.user.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: [{ fullName: "asc" }, { id: "asc" }],
      select: userSelect,
    }),
    prisma.user.count({ where }),
    prisma.user.count({ where: { isActive: true } }),
    prisma.user.count({ where: { isActive: false } }),
  ]);

  return {
    users: users.map(formatUser),
    summary: { total: active + inactive, active, inactive },
    pagination: { page, totalPages: Math.max(1, Math.ceil(matching / pageSize)) },
  };
}

export async function updateUser(userId: string, id: string, data: UserUpdate) {
  try {
    return await prisma.$transaction(async (tx) => {
      const before = await tx.user.findUniqueOrThrow({ where: { id }, select: userSelect });
      const fields = changedProfileFields(before, data);
      if (!fields.length) return formatUser(before);

      const saved = await tx.user.update({ where: { id }, data, select: userSelect });
      await recordActivity(tx, userId, saved, "Edit User", fields);
      return formatUser(saved);
    }, { isolationLevel: "Serializable" });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      throw new NotFoundError("User not found.");
    }
    throw error;
  }
}

export async function createUser(userId: string, { email, password, role, ...profile }: UserUpdate & {
  email: string;
  password: string;
  role: "user" | "admin";
}) {
  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(password, 10);

  try {
    return await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          ...profile,
          email: normalizedEmail,
          passwordHash,
          userRole: { create: { role: { connect: { roleId: role } } } },
        },
        select: userSelect,
      });
      await recordActivity(tx, userId, user, "Create User");
      return formatUser(user);
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new ConflictError("An account already uses this email.");
    }
    throw error;
  }
}
