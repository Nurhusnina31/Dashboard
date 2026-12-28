import { Router } from "express";

import * as deviceController from "../controllers/device.controller";

import { authenticate, authorize } from "../middleware/auth.middleware";

const router = Router();

/**
 * GET /api/devices
 * Admin + User
 */
router.get("/", authenticate, deviceController.getAllDevices);

/**
 * GET /api/devices/stats
 * Admin + User
 */
router.get("/stats", authenticate, deviceController.getDeviceStats);

/**
 * GET /api/devices/:id
 * Admin + User
 */
router.get("/:id", authenticate, deviceController.getDeviceById);

/**
 * POST /api/devices
 * Admin only
 */
router.post(
  "/",
  authenticate,
  authorize(["admin"]),
  deviceController.createDevice,
);

/**
 * PUT /api/devices/:id
 * Regular users can edit assigned devices.
 */
router.put(
  "/:id",
  authenticate,
  authorize(["admin", "user"]),
  deviceController.updateDevice,
);

/**
 * DELETE /api/devices/:id
 * Admin only
 */
router.delete(
  "/:id",
  authenticate,
  authorize(["admin"]),
  deviceController.deleteDevice,
);

export default router;
