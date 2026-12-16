import prisma from "../config/prisma";

import { ConflictError, NotFoundError } from "../utils/errors";
import type { Prisma } from "../../generated/prisma/client";

type DeviceViewer = {
  userId: string;
  role: string;
};

function getDeviceScope(user: DeviceViewer): Prisma.DeviceWhereInput {
  return user.role === "admin" ? {} : { userId: user.userId };
}

/**
 * Get all devices with pagination
 * and filtering
 */
export const getAllDevices = async (
  options: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
  },
  user: DeviceViewer,
) => {
  const { page = 1, limit = 10, status, search } = options;
  const skip = (page - 1) * limit;
  const where = getDeviceScope(user);

  /**
   * Filter by device status
   */
  if (status) {
    where.status = status;
  }

  /**
   * Search device
   *
   * Can search using:
   * - Oizom device ID
   * - Device name
   * - Device type
   * - Location
   */
  if (search) {
    where.OR = [
      { oizomDeviceId: { contains: search, mode: "insensitive" } },
      { name: { contains: search, mode: "insensitive" } },
      { deviceType: { contains: search, mode: "insensitive" } },
      { location: { contains: search, mode: "insensitive" } },
    ];
  }

  const [devices, total] = await Promise.all([
    prisma.device.findMany({
      where,

      skip,

      take: limit,

      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.device.count({
      where,
    }),
  ]);

  return {
    devices,

    pagination: {
      page,

      limit,

      total,

      totalPages: Math.ceil(total / limit),
    },
  };
};

/**
 * Get device by database ID
 */
async function findDeviceOrThrow(where: Prisma.DeviceWhereInput) {
  const device = await prisma.device.findFirst({ where });

  if (!device) {
    throw new NotFoundError("Device not found");
  }

  return device;
}

export const getDeviceById = async (deviceId: string, user: DeviceViewer) => {
  return findDeviceOrThrow({ id: deviceId, ...getDeviceScope(user) });
};

/**
 * Get device by Oizom Device ID
 */
export const getDeviceByOizomId = async (oizomDeviceId: string) => {
  const device = await prisma.device.findUnique({
    where: {
      oizomDeviceId,
    },
  });

  if (!device) {
    throw new NotFoundError("Device not found");
  }

  return device;
};

/**
 * Create a new device
 */
export const createDevice = async (data: {
  userId: string;
  oizomDeviceId?: string;
  deviceType?: string;
  name: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  status?: string;
}) => {
  const assignedUser = await prisma.user.findUnique({
    where: { id: data.userId },
    select: { id: true },
  });

  if (!assignedUser) {
    throw new NotFoundError("The selected user does not exist");
  }

  if (data.oizomDeviceId) {
    const existingDevice = await prisma.device.findUnique({
      where: { oizomDeviceId: data.oizomDeviceId },
    });

    if (existingDevice) {
      throw new ConflictError(
        `Oizom device ${data.oizomDeviceId} already exists`,
      );
    }
  }

  return prisma.device.create({
    data: {
      userId: assignedUser.id,
      oizomDeviceId: data.oizomDeviceId,
      deviceType: data.deviceType,
      name: data.name,
      location: data.location,
      latitude: data.latitude,
      longitude: data.longitude,
      status: data.status ?? "active",
    },
  });
};

/**
 * Update device
 */
export const updateDevice = async (
  deviceId: string,

  data: {
    oizomDeviceId?: string | null;

    deviceType?: string | null;

    name?: string;

    location?: string | null;

    latitude?: number | null;

    longitude?: number | null;

    status?: string;
  },
) => {
  /**
   * Make sure device exists
   */
  await findDeviceOrThrow({ id: deviceId });

  /**
   * If Oizom Device ID is changed,
   * make sure another device is not
   * already using it.
   */
  if (data.oizomDeviceId) {
    const existingOizomDevice = await prisma.device.findUnique({
      where: {
        oizomDeviceId: data.oizomDeviceId,
      },
    });

    if (existingOizomDevice && existingOizomDevice.id !== deviceId) {
      throw new ConflictError(
        `Oizom device ${data.oizomDeviceId} already exists`,
      );
    }
  }

  const device = await prisma.device.update({
    where: {
      id: deviceId,
    },

    data: {
      oizomDeviceId: data.oizomDeviceId,

      deviceType: data.deviceType,

      name: data.name,

      location: data.location,

      latitude: data.latitude,

      longitude: data.longitude,

      status: data.status,
    },
  });

  return device;
};

/**
 * Delete device
 *
 * Currently performs a
 * permanent delete.
 *
 * Later replace this
 * with device deactivation
 * after Reading and Alert
 * relations are implemented.
 */
export const deleteDevice = async (deviceId: string) => {
  /**
   * Make sure device exists
   */
  await findDeviceOrThrow({ id: deviceId });

  await prisma.device.delete({
    where: {
      id: deviceId,
    },
  });

  return {
    message: "Device deleted successfully",

    deviceId,
  };
};

/**
 * Get device statistics
 */
export const getDeviceStats = async (user: DeviceViewer) => {
  const scope = getDeviceScope(user);

  const [total, active, inactive, maintenance] = await Promise.all([
    prisma.device.count({ where: scope }),
    prisma.device.count({ where: { ...scope, status: "active" } }),
    prisma.device.count({ where: { ...scope, status: "inactive" } }),
    prisma.device.count({ where: { ...scope, status: "maintenance" } }),
  ]);

  return { total, active, inactive, maintenance };
};
