export interface DeviceData {
  id: string;
  deviceCode: string;
  name: string;
  location: string | null;
  latitude: string | null;
  longitude: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}
