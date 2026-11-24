import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

import prisma from "../config/prisma"

type LoginInput = {
  email: string
  password: string
}

export async function loginUser({
  email,
  password,
}: LoginInput) {
  const normalizedEmail = email
    .trim()
    .toLowerCase()

  const user = await prisma.user.findUnique({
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

  if (!user) {
    throw new Error(
      "Invalid email or password"
    )
  }

  if (!user.isActive) {
    throw new Error(
      "This account is inactive"
    )
  }

  const now = new Date()

  if (
    user.lockUntil &&
    user.lockUntil > now
  ) {
    throw new Error(
      "Account is temporarily locked. Please try again later."
    )
  }

  const passwordMatches =
    await bcrypt.compare(
      password,
      user.passwordHash
    )

  if (!passwordMatches) {
    const loginAttempts =
      user.loginAttempts + 1

    let lockUntil: Date | null = null

    if (loginAttempts >= 5) {
      lockUntil = new Date(
        Date.now() + 15 * 60 * 1000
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

  if (!user.userRole) {
    throw new Error(
      "User role is not assigned"
    )
  }

  const jwtSecret =
    process.env.JWT_SECRET

  if (!jwtSecret) {
    throw new Error(
      "JWT_SECRET is not defined"
    )
  }

  const role =
    user.userRole.role.roleId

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

  return {
    token,
    user: {
      id: updatedUser.id,
      email: updatedUser.email,
      fullName: updatedUser.fullName,
      role,
      isActive: updatedUser.isActive,
      lastLogin: updatedUser.lastLogin,
    },
  }
}