import api from "./api";

export interface Reading {
  id: string;
  deviceId: string;
  recordedAt: string;

  pm25?: number | string | null;
  pm10?: number | string | null;
  co?: number | string | null;
  no2?: number | string | null;
  o3?: number | string | null;
  so2?: number | string | null;
  no?: number | string | null;
  ch4?: number | string | null;
  tvoc?: number | string | null;
  pm1?: number | string | null;
  pm100?: number | string | null;
  rain?: number | string | null;
  uvIndex?: number | string | null;
  light?: number | string | null;
  leq?: number | string | null;
  lmin?: number | string | null;
  lmax?: number | string | null;
  batteryLevel?: number | string | null;
  co2?: number | string | null;
  h2s?: number | string | null;
  temperature?: number | string | null;
  humidity?: number | string | null;
  pressure?: number | string | null;
  windSpeed?: number | string | null;
  windDirection?: number | string | null;

  aqi?: number | string | null;
  aqiKey?: string | null;
  aqiMessage?: string | null;

  rawValues?: Record<string, unknown> | null;

  createdAt?: string;
  updatedAt?: string;
}

interface GetReadingsResponse {
  success: boolean;
  data: Reading[];
}

interface SyncReadingResponse {
  success: boolean;
  message: string;
  data: Reading;
}

// ---------------------------------------------------------
// Get readings from PostgreSQL
// PostgreSQL -> Backend -> Frontend
// ---------------------------------------------------------

export async function getDeviceReadings(deviceId: string): Promise<Reading[]> {
  const response = await api.get<GetReadingsResponse>(
    `/readings/device/${deviceId}`,
  );

  return response.data.data;
}

// ---------------------------------------------------------
// Synchronize one device reading
// Oizom / Mock -> Backend -> PostgreSQL
// ---------------------------------------------------------

export async function syncDeviceReading(
  deviceId: string,
  period: string = "latest",
): Promise<Reading> {
  const response = await api.post<SyncReadingResponse>(
    `/readings/sync/${deviceId}`,
    null,
    {
      params: {
        period,
      },
    },
  );

  return response.data.data;
}
