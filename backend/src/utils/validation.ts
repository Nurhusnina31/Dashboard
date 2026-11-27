import { z } from "zod";

/**
 * Create device validation schema
 */
export const createDeviceSchema = z.object({
  deviceCode: z
    .string()
    .min(1, "Device code is required")
    .max(50, "Device code must not exceed 50 characters"),

  name: z
    .string()
    .min(2, "Device name must be at least 2 characters")
    .max(255, "Device name must not exceed 255 characters"),

  location: z
    .string()
    .min(2, "Location must be at least 2 characters")
    .max(255, "Location must not exceed 255 characters")
    .optional(),

  latitude: z.number().min(-90).max(90).optional(),

  longitude: z.number().min(-180).max(180).optional(),

  status: z.enum(["active", "inactive", "maintenance"]).optional(),
});

/**
 * Update device validation schema
 */
export const updateDeviceSchema = z.object({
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

  latitude: z.number().min(-90).max(90).nullable().optional(),

  longitude: z.number().min(-180).max(180).nullable().optional(),

  status: z.enum(["active", "inactive", "maintenance"]).optional(),
});

/**
 * Device query parameters
 *
 * Example:
 * /api/devices?page=1&limit=10
 * /api/devices?status=active
 * /api/devices?search=AQMS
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

  status: z.enum(["active", "inactive", "maintenance"]).optional(),

  search: z.string().optional(),
});

/**
 * TypeScript types generated
 * automatically from Zod schemas
 */
export type CreateDeviceInput = z.infer<typeof createDeviceSchema>;

export type UpdateDeviceInput = z.infer<typeof updateDeviceSchema>;

export type DeviceQuery = z.infer<typeof deviceQuerySchema>;
