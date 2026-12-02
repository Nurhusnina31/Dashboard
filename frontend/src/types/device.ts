export interface DeviceData {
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
