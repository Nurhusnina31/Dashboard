import api from "./api";

export interface Device {
  id: string;

  deviceCode: string;

  oizomDeviceId: string | null;

  deviceType: string | null;

  name: string;

  location: string | null;

  latitude: string | null;

  longitude: string | null;

  status: string;

  createdAt: string;

  updatedAt: string;
}

export interface DeviceListResponse {
  devices: Device[];

  pagination: {
    page: number;

    limit: number;

    total: number;

    totalPages: number;
  };
}

/**
 * Data that can be updated
 * for a device.
 *
 * deviceCode is not included
 * because the backend currently
 * does not allow it to be changed.
 */
export interface UpdateDeviceInput {
  deviceType?: string | null;

  name?: string;

  location?: string | null;

  latitude?: number | null;

  longitude?: number | null;

  status?: string;
}

/**
 * Get all devices
 */
export const getDevices = async (params?: {
  page?: number;

  limit?: number;

  status?: string;

  search?: string;
}): Promise<DeviceListResponse> => {
  const response = await api.get("/devices", {
    params,
  });

  return response.data.data;
};

/**
 * Get device by ID
 */
export const getDeviceById = async (id: string): Promise<Device> => {
  const response = await api.get(`/devices/${id}`);

  return response.data.data;
};

/**
 * Update device
 *
 * PUT /api/devices/:id
 */
export const updateDevice = async (
  id: string,
  data: UpdateDeviceInput,
): Promise<Device> => {
  const response = await api.put(`/devices/${id}`, data);

  return response.data.data;
};

/**
 * Get device statistics
 */
export const getDeviceStats = async () => {
  const response = await api.get("/devices/stats");

  return response.data.data;
};
