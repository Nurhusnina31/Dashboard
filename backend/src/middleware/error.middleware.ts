import type { Request, Response, NextFunction } from "express";

import { AppError } from "../utils/errors";

/**
 * Global error handling middleware
 *
 * This middleware receives errors
 * passed using next(error)
 * from controllers or other middleware.
 */
export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  /**
   * Handle known application errors such as:
   *
   *
   * ValidationError
   * UnauthorizedError
   * ForbiddenError
   * NotFoundError
   * ConflictError
   */
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  /**
   * Handle unexpected errors
   */
  console.error("Unhandled error:", error);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}
