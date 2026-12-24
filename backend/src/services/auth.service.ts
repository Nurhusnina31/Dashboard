import type { Prisma } from "../../generated/prisma/client"
import { changedProfileFields, recordActivity } from "./activityLog.service"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

import prisma from "../config/prisma"


type LoginInput = {
  email: string
  password: string
}


/**
 * Login user
 */
export async function loginUser({
  email,
  password,
}: LoginInput) {

  const normalizedEmail = email
    .trim()
    .toLowerCase()

  const user =
    await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
      include: {
        userRole: {
          include: {
            role: true,
          },
        },
      },
    })


  // Check if user exists
  if (!user) {
    throw new Error(
      "Invalid email or password"
    )
  }


  // Check if account is active
  if (!user.isActive) {
    throw new Error(
      "This account is inactive"
    )
  }


  const now = new Date()


  // Check if account is temporarily locked
  if (
    user.lockUntil &&
    user.lockUntil > now
  ) {
    throw new Error(
      "Account is temporarily locked. Please try again later."
    )
  }


  // Compare entered password
  // with hashed password in database
  const passwordMatches =
    await bcrypt.compare(
      password,
      user.passwordHash
    )


  // Handle wrong password
  if (!passwordMatches) {

    const loginAttempts =
      user.loginAttempts + 1

    let lockUntil: Date | null =
      null


    // Lock account after 8 failed attempts
    if (loginAttempts >= 8) {

      lockUntil = new Date(
        Date.now() +
          15 * 60 * 1000
      )

    }


    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        loginAttempts,
        lockUntil,
      },
    })


    throw new Error(
      "Invalid email or password"
    )
  }


  // Check if user has a role
  if (!user.userRole) {
    throw new Error(
      "User role is not assigned"
    )
  }


  // Get JWT secret
  const jwtSecret =
    process.env.JWT_SECRET


  if (!jwtSecret) {
    throw new Error(
      "JWT_SECRET is not defined"
    )
  }


  const role =
    user.userRole.role.roleId


  // Generate JWT token
  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role,
    },
    jwtSecret,
    {
      expiresIn: "1h",
    }
  )


  // Reset login attempts
  // and update last login
  const updatedUser =
    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        loginAttempts: 0,
        lockUntil: null,
        lastLogin: now,
      },
    })


  // Return token and user data
  return {
    token,

    user: {
      id: updatedUser.id,
      email: updatedUser.email,
      fullName:
        updatedUser.fullName,
      role,
      isActive:
        updatedUser.isActive,
      lastLogin:
        updatedUser.lastLogin,
    },
  }
}


/**
 * Get currently authenticated user
 */
export async function getCurrentUser(
  userId: string,
  db: Prisma.TransactionClient = prisma
) {

  const user =
    await db.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        userRole: {
          include: {
            role: true,
          },
        },
      },
    })


  // User no longer exists
  if (!user) {
    throw new Error(
      "User not found"
    )
  }


  // User has been deactivated
  if (!user.isActive) {
    throw new Error(
      "This account is inactive"
    )
  }


  // User must have a role
  if (!user.userRole) {
    throw new Error(
      "User role is not assigned"
    )
  }


  // Return current user information
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    companyName: user.companyName,
    organizationName: user.organizationName,
    contact: user.contact,
    location: user.location,
    city: user.city,
    state: user.state,
    country: user.country,

    role:
      user.userRole.role.roleId,

    isActive:
      user.isActive,

    lastLogin:
      user.lastLogin,
  }
}

// The authenticated user's ID is supplied by the controller.
export async function updateCurrentUser(
  userId: string,
  data: {
    fullName: string
    companyName: string | null
    organizationName: string | null
    contact: string | null
    location: string | null
    city: string | null
    state: string | null
    country: string | null
  }
) {
  return prisma.$transaction(async (tx) => {
    const before = await tx.user.findUniqueOrThrow({ where: { id: userId } })
    const fields = changedProfileFields(before, data)
    if (fields.length) {
      const saved = await tx.user.update({ where: { id: userId }, data })
      await recordActivity(tx, userId, saved, "Update Profile", fields)
    }
    return getCurrentUser(userId, tx)
  }, { isolationLevel: "Serializable" })
}
