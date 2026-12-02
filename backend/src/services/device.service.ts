import prisma from "../config/prisma";

import { ConflictError, NotFoundError } from "../utils/errors";

/**
 * Get all devices with pagination
 * and filtering
 */
export const getAllDevices = async (options: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}) => {
  const { page = 1, limit = 10, status, search } = options;

  const skip = (page - 1) * limit;

  const where: any = {};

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
   * - AQMS device code
   * - Oizom device ID
   * - Device name
   * - Device type
   * - Location
   */
  if (search) {
    where.OR = [
      {
        deviceCode: {
          contains: search,
          mode: "insensitive",
        },
      },

      {
        oizomDeviceId: {
          contains: search,
          mode: "insensitive",
        },
      },

      {
        name: {
          contains: search,
          mode: "insensitive",
        },
      },

      {
        deviceType: {
          contains: search,
          mode: "insensitive",
        },
      },

      {
        location: {
          contains: search,
          mode: "insensitive",
        },
      },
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
export const getDeviceById = async (deviceId: string) => {
  const device = await prisma.device.findUnique({
    where: {
      id: deviceId,
    },
  });

  if (!device) {
    throw new NotFoundError("Device not found");
  }

  return device;
};

/**
 * Get device by AQMS device code
 */
export const getDeviceByCode = async (deviceCode: string) => {
  const device = await prisma.device.findUnique({
    where: {
      deviceCode,
    },
  });

  if (!device) {
    throw new NotFoundError("Device not found");
  }

  return device;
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
  deviceCode: string;

  oizomDeviceId?: string;

  deviceType?: string;

  name: string;

  location?: string;

  latitude?: number;

  longitude?: number;

  status?: string;
}) => {
  /**
   * Check whether AQMS
   * device code already exists
   */
  const existingCode = await prisma.device.findUnique({
    where: {
      deviceCode: data.deviceCode,
    },
  });

  if (existingCode) {
    throw new ConflictError(
      `Device with code ${data.deviceCode} already exists`,
    );
  }

  /**
   * Check whether Oizom Device ID
   * already exists
   *
   * Only check when one has
   * been provided.
   */
  if (data.oizomDeviceId) {
    const existingOizomDevice = await prisma.device.findUnique({
      where: {
        oizomDeviceId: data.oizomDeviceId,
      },
    });

    if (existingOizomDevice) {
      throw new ConflictError(
        `Oizom device ${data.oizomDeviceId} already exists`,
      );
    }
  }

  const device = await prisma.device.create({
    data: {
      deviceCode: data.deviceCode,

      oizomDeviceId: data.oizomDeviceId,

      deviceType: data.deviceType,

      name: data.name,

      location: data.location,

      latitude: data.latitude,

      longitude: data.longitude,

      status: data.status ?? "active",
    },
  });

  return device;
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
  await getDeviceById(deviceId);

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
  await getDeviceById(deviceId);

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
export const getDeviceStats = async () => {
  const [total, active, inactive, maintenance] = await Promise.all([
    prisma.device.count(),

    prisma.device.count({
      where: {
        status: "active",
      },
    }),

    prisma.device.count({
      where: {
        status: "inactive",
      },
    }),

    prisma.device.count({
      where: {
        status: "maintenance",
      },
    }),
  ]);

  return {
    total,
    active,
    inactive,
    maintenance,
  };
};
