import { z } from "zod";

/**
 * Create device validation schema
 */
export const createDeviceSchema = z.object({
  userId: z.string().uuid("A valid user ID is required"),
  /**
   * Oizom Device ID
   * Optional for now because devices
   * may still be created before
   * Oizom integration is completed.
   */
  oizomDeviceId: z
    .string()
    .min(1, "Device ID cannot be empty")
    .max(100, "Device ID must not exceed 100 characters")
    .optional(),

  /**
   * Oizom device type
   */
  deviceType: z
    .string()
    .min(1, "Device type cannot be empty")
    .max(100, "Device type must not exceed 100 characters")
    .optional(),

  name: z
    .string()
    .min(2, "Device name must be at least 2 characters")
    .max(255, "Device name must not exceed 255 characters"),

  location: z
    .string()
    .min(2, "Location must be at least 2 characters")
    .max(255, "Location must not exceed 255 characters")
    .optional(),

  latitude: z
    .number()
    .min(-90, "Latitude must be at least -90")
    .max(90, "Latitude must not exceed 90")
    .optional(),

  longitude: z
    .number()
    .min(-180, "Longitude must be at least -180")
    .max(180, "Longitude must not exceed 180")
    .optional(),

  status: z.enum(["active", "inactive"]).optional(),
});

/**
 * Update device validation schema
 */
export const updateDeviceSchema = z.object({
  /**
   * Device type can also be
   * updated or removed.
   */
  deviceType: z
    .string()
    .min(1, "Device type cannot be empty")
    .max(100, "Device type must not exceed 100 characters")
    .nullable()
    .optional(),

  name: z
    .string()
    .min(2, "Device name must be at least 2 characters")
    .max(255, "Device name must not exceed 255 characters")
    .optional(),

  location: z
    .string()
    .min(2, "Location must be at least 2 characters")
    .max(255, "Location must not exceed 255 characters")
    .nullable()
    .optional(),

  latitude: z
    .number()
    .min(-90, "Latitude must be at least -90")
    .max(90, "Latitude must not exceed 90")
    .nullable()
    .optional(),

  longitude: z
    .number()
    .min(-180, "Longitude must be at least -180")
    .max(180, "Longitude must not exceed 180")
    .nullable()
    .optional(),

  status: z.enum(["active", "inactive"]).optional(),
});

/**
 * Device query parameters
 *
 * Examples:
 * /api/devices?page=1&limit=10
 *
 * /api/devices?status=active
 *
 * /api/devices?search=AQMS
 *
 * /api/devices?search=BD01P0005
 *
 * /api/devices?search=POLLUDRONE
 */
export const deviceQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .transform((value) => (value ? parseInt(value, 10) : 1))
    .refine((value) => Number.isInteger(value) && value >= 1, {
      message: "Page must be 1 or greater",
    }),

  limit: z
    .string()
    .optional()
    .transform((value) => (value ? parseInt(value, 10) : 10))
    .refine((value) => Number.isInteger(value) && value >= 1 && value <= 100, {
      message: "Limit must be between 1 and 100",
    }),

  status: z.enum(["active", "inactive"]).optional(),

  search: z.string().optional(),
});

/**
 * TypeScript types generated
 * automatically from Zod schemas
 */
export type CreateDeviceInput = z.infer<typeof createDeviceSchema>;

// Regular users may update only the location of an assigned device.
export const updateAssignedDeviceSchema = updateDeviceSchema
  .pick({ location: true })
  .strict();

export type UpdateAssignedDeviceInput = z.infer<typeof updateAssignedDeviceSchema>;

export type UpdateDeviceInput = z.infer<typeof updateDeviceSchema>;

export type DeviceQuery = z.infer<typeof deviceQuerySchema>;
