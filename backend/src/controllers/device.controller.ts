import type { Request, Response, NextFunction } from "express";

import * as deviceService from "../services/device.service";

import {
  createDeviceSchema,
  updateDeviceSchema,
  updateAssignedDeviceSchema,
  deviceQuerySchema,
} from "../utils/validation";
import { UnauthorizedError } from "../utils/errors";

import { z } from "zod";

/**
 * Get all devices
 * GET /api/devices
 */
export const getAllDevices = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const query = deviceQuerySchema.parse(req.query);

    if (!req.user) {
      throw new UnauthorizedError("Authentication required");
    }

    const result = await deviceService.getAllDevices(query, req.user);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        success: false,
        error: "Validation error",
        details: error.issues,
      });

      return;
    }

    next(error);
  }
};

/**
 * Get device by ID
 * GET /api/devices/:id
 */
export const getDeviceById = async (
  req: Request<{
    id: string;
  }>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!req.user) {
      throw new UnauthorizedError("Authentication required");
    }

    const device = await deviceService.getDeviceById(id, req.user);

    res.status(200).json({
      success: true,
      data: device,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create device
 * POST /api/devices
 */
export const createDevice = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const validatedData = createDeviceSchema.parse(req.body);

    const device = await deviceService.createDevice(validatedData);

    res.status(201).json({
      success: true,
      message: "Device created successfully",
      data: device,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        success: false,
        error: "Validation error",
        details: error.issues,
      });

      return;
    }

    next(error);
  }
};

/**
 * Update device
 * PUT /api/devices/:id
 */
export const updateDevice = async (
  req: Request<{
    id: string;
  }>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!req.user) {
      throw new UnauthorizedError("Authentication required");
    }

    // Validate the editable fields using the authenticated user's role.
    const device = req.user.role === "admin"
      ? await deviceService.updateDevice(req.user.userId, id, updateDeviceSchema.parse(req.body))
      : await deviceService.updateAssignedDevice(req.user.userId, id, updateAssignedDeviceSchema.parse(req.body));

    res.status(200).json({
      success: true,
      message: "Device updated successfully",
      data: device,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        success: false,
        error: "Validation error",
        details: error.issues,
      });

      return;
    }

    next(error);
  }
};

/**
 * Delete device
 * DELETE /api/devices/:id
 */
export const deleteDevice = async (
  req: Request<{
    id: string;
  }>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await deviceService.deleteDevice(id);

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get device statistics
 * GET /api/devices/stats
 */
export const getDeviceStats = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      throw new UnauthorizedError("Authentication required");
    }

    const stats = await deviceService.getDeviceStats(req.user);

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};
