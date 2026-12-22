import { z } from "zod"
import type {
  NextFunction,
  Request,
  Response,
} from "express"

import {
  loginUser,
  getCurrentUser,
  updateCurrentUser,
} from "../services/auth.service"


/**
 * Login user
 */
export async function login(
  req: Request,
  res: Response
) {
  try {

    const {
      email,
      password,
    } = req.body


    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Email and password are required",
      })
    }


    // Login user
    const result =
      await loginUser({
        email,
        password,
      })


    return res.status(200).json({
      success: true,
      message:
        "Login successful",
      data: result,
    })

  } catch (error) {

    const message =
      error instanceof Error
        ? error.message
        : "Login failed...try again"


    // Invalid email or password
    if (
      message ===
      "Invalid email or password"
    ) {
      return res.status(401).json({
        success: false,
        message,
      })
    }


    // Inactive account
    if (
      message ===
      "This account is inactive"
    ) {
      return res.status(403).json({
        success: false,
        message,
      })
    }


    // Temporarily locked account
    if (
      message ===
      "Account is temporarily locked. Please try again later."
    ) {
      return res.status(423).json({
        success: false,
        message,
      })
    }


    // Role is missing
    if (
      message ===
      "User role is not assigned"
    ) {
      return res.status(403).json({
        success: false,
        message,
      })
    }


    console.error(
      "Login controller error:",
      error
    )


    return res.status(500).json({
      success: false,
      message:
        "Internal server error",
    })
  }
}


/**
 * Get currently authenticated user
 */
export async function getMe(
  req: Request,
  res: Response
) {
  try {

    // The authenticate middleware
    // should place the authenticated
    // user information in req.user
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication is required",
      })
    }


    // Get latest user information
    // from the database
    const user =
      await getCurrentUser(
        req.user.userId
      )


    return res.status(200).json({
      success: true,
      message:
        "User retrieved successfully",
      data: {
        user,
      },
    })

  } catch (error) {

    const message =
      error instanceof Error
        ? error.message
        : "Failed to get user"


    // User no longer exists
    if (
      message ===
      "User not found"
    ) {
      return res.status(404).json({
        success: false,
        message,
      })
    }


    // User has been deactivated
    if (
      message ===
      "This account is inactive"
    ) {
      return res.status(403).json({
        success: false,
        message,
      })
    }


    // User does not have a role
    if (
      message ===
      "User role is not assigned"
    ) {
      return res.status(403).json({
        success: false,
        message,
      })
    }


    console.error(
      "Get current user controller error:",
      error
    )


    return res.status(500).json({
      success: false,
      message:
        "Internal server error",
    })
  }
}
const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(1).max(255),
  companyName: z.string().trim().max(255).transform((value) => value || null),
  organizationName: z.string().trim().max(255).transform((value) => value || null),
  contact: z.string().trim().max(64).transform((value) => value || null),
  location: z.string().trim().max(255).transform((value) => value || null),
  city: z.string().trim().max(100).transform((value) => value || null),
  state: z.string().trim().max(100).transform((value) => value || null),
  country: z.string().trim().max(100).transform((value) => value || null),
}).strict()

export async function updateMe(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    res.status(401).json({ success: false, message: "Authentication is required" })
    return
  }

  const result = profileUpdateSchema.safeParse(req.body)
  if (!result.success) {
    const issue = result.error.issues[0]
    const field = issue.path.join(".")
    const message = field ? `${field}: ${issue.message}` : issue.message
    res.status(400).json({ success: false, message })
    return
  }

  try {
    const user = await updateCurrentUser(req.user.userId, result.data)
    res.json({ success: true, data: { user } })
  } catch (error) {
    next(error)
  }
}
