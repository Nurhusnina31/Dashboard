export type MetricKey =
  | "aqi"
  | "co"
  | "no2"
  | "so2"
  | "pm25"
  | "pm10"
  | "co2"
  | "nh3"
  | "h2s"
  | "temperature"
  | "o3"
  | "no"
  | "ch4"
  | "tvoc"
  | "pm1"
  | "pm100"
  | "humidity"
  | "pressure"
  | "windSpeed"
  | "windDirection"
  | "rain"
  | "uvIndex"
  | "light"
  | "leq"
  | "lmin"
  | "lmax"
  | "batteryLevel";

export type ReadingStatus =
  | "Good"
  | "Moderate"
  | "Unhealthy"
  | "Very Unhealthy"
  | "Dangerous";

export type DashboardReading = {
  id: string | number;

  deviceId: string;

  site: string;

  date: string;

  time: string;

  status: ReadingStatus;

  values: Partial<Record<MetricKey, number | null>>;
};

export const metricInformation: Record<
  MetricKey,
  {
    label: string;
    unit: string;
  }
> = {
  o3: { label: "O₃", unit: "µg/m³" },
  no: { label: "NO", unit: "µg/m³" },
  ch4: { label: "CH₄", unit: "µg/m³" },
  tvoc: { label: "TVOC", unit: "µg/m³" },
  pm1: { label: "PM₁", unit: "µg/m³" },
  pm100: { label: "PM₁₀₀", unit: "µg/m³" },
  humidity: { label: "Relative Humidity", unit: "%" },
  pressure: { label: "Pressure", unit: "hPa" },
  windSpeed: { label: "Wind Speed", unit: "m/s" },
  windDirection: { label: "Wind Direction", unit: "°" },
  rain: { label: "Rain", unit: "in" },
  uvIndex: { label: "UV", unit: "index" },
  light: { label: "Light", unit: "lux" },
  leq: { label: "Leq", unit: "dB" },
  lmin: { label: "Lmin", unit: "dB" },
  lmax: { label: "Lmax", unit: "dB" },
  batteryLevel: { label: "Battery", unit: "%" },
  aqi: {
    label: "ISPU / AQI",
    unit: "index",
  },

  co: {
    label: "CO",
    unit: "ppm",
  },

  no2: {
    label: "NO2",
    unit: "ppm",
  },

  so2: {
    label: "SO2",
    unit: "ppm",
  },

  pm25: {
    label: "PM2.5",
    unit: "µg/m³",
  },

  pm10: {
    label: "PM10",
    unit: "µg/m³",
  },

  co2: {
    label: "CO2",
    unit: "ppm",
  },

  nh3: {
    label: "NH3",
    unit: "ppm",
  },

  h2s: {
    label: "H2S",
    unit: "ppb",
  },

  temperature: {
    label: "Temperature",
    unit: "°C",
  },
};

/*
 * TEMPORARY:
 * Still used by pages that have not yet
 * been connected to backend readings.
 */

const roundToTwo = (value: number) => {
  return Math.round((value + Number.EPSILON) * 100) / 100;
};

const hourlyMockValues = [
  3.25, 3.18, 3.12, 3.2, 3.41, 3.92, 4.03, 4.18, 3.96, 4.08, 4.15, 4.24, 4.31,
  4.28, 4.19, 4.11, 4.05, 4.16, 4.32, 4.39, 4.22, 4.01, 3.87, 3.64,
];

export const mockDashboardReadings: DashboardReading[] = hourlyMockValues.map(
  (coValue, hour) => {
    const time = `${hour.toString().padStart(2, "0")}:00`;

    return {
      id: 100 + hour,

      deviceId: "PD001",

      site: "Site A",

      date: "2026-09-30",

      time,

      status: hour >= 8 && hour <= 10 ? "Unhealthy" : "Moderate",

      values: {
        aqi: hour >= 8 && hour <= 10 ? 108 : 72,

        co: roundToTwo(coValue),

        no2: roundToTwo(20 + hour * 0.7),

        so2: roundToTwo(12 + hour * 0.3),

        pm25: roundToTwo(35 + hour * 1.2),

        pm10: roundToTwo(60 + hour * 1.8),

        co2: roundToTwo(350 + hour * 1.1),

        nh3: roundToTwo(1.1 + hour * 0.02),

        h2s: roundToTwo(0.4 + hour * 0.01),
        temperature: roundToTwo(20 + hour * 0.5),
      },
    };
  },
);
