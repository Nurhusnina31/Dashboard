import type {
  Request,
  Response,
  NextFunction,
} from "express"

import jwt from "jsonwebtoken"

import prisma from "../config/prisma"

type AuthUser = {
  userId: string
  email: string
  role: string
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser
    }
  }
}

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authorizationHeader =
      req.headers.authorization

    if (
      !authorizationHeader ||
      !authorizationHeader.startsWith(
        "Bearer "
      )
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication token is required",
      })
    }

    const token =
      authorizationHeader.split(" ")[1]

    if (!token) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication token is required",
      })
    }

    const jwtSecret =
      process.env.JWT_SECRET

    if (!jwtSecret) {
      throw new Error(
        "JWT_SECRET is not defined"
      )
    }

    const decoded = jwt.verify(
      token,
      jwtSecret
    )

    if (
      typeof decoded === "string" ||
      !decoded.userId
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid authentication token",
      })
    }

    const user =
      await prisma.user.findUnique({
        where: {
          id: decoded.userId,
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
      return res.status(401).json({
        success: false,
        message:
          "User account not found",
      })
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message:
          "This account is inactive",
      })
    }

    if (!user.userRole) {
      return res.status(403).json({
        success: false,
        message:
          "User role is not assigned",
      })
    }

    req.user = {
      userId: user.id,
      email: user.email,
      role:
        user.userRole.role.roleId,
    }

    next()
  } catch (error) {
    if (
      error instanceof
      jwt.TokenExpiredError
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication token has expired",
      })
    }

    if (
      error instanceof
      jwt.JsonWebTokenError
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid authentication token",
      })
    }

    console.error(
      "Authentication middleware error:",
      error
    )

    return res.status(500).json({
      success: false,
      message:
        "Internal server error",
    })
  }
}

export function authorize(
  allowedRoles: string[]
) {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication is required",
      })
    }

    if (
      !allowedRoles.includes(
        req.user.role
      )
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You do not have permission to access this resource",
      })
    }

    next()
  }
}