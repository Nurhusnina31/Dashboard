import type { MetricKey, ReadingStatus } from "../data/mockDashboard";

import type { Reading } from "../services/reading.service";

export function toReadingNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

export function getReadingMetricValue(
  reading: Reading,
  metric: MetricKey,
): number | null {
  switch (metric) {
    case "aqi":
      return toReadingNumber(reading.aqi);

    case "co":
      return toReadingNumber(reading.co);

    case "no2":
      return toReadingNumber(reading.no2);

    case "so2":
      return toReadingNumber(reading.so2);

    case "pm25":
      return toReadingNumber(reading.pm25);

    case "pm10":
      return toReadingNumber(reading.pm10);

    /*
      These do not have dedicated fields
      in the current Reading model yet.
    */
    case "co2":
    case "nh3":
    case "h2s":
      return null;

    default:
      return null;
  }
}

export function normalizeReadingStatus(
  value: string | null | undefined,
): ReadingStatus {
  const status = value?.toLowerCase().replaceAll("_", " ").replaceAll("-", " ");

  if (status?.includes("danger")) {
    return "Dangerous";
  }

  if (status?.includes("very unhealthy")) {
    return "Very Unhealthy";
  }

  if (status?.includes("unhealthy")) {
    return "Unhealthy";
  }

  if (status?.includes("moderate")) {
    return "Moderate";
  }

  return "Good";
}

export function formatReadingDate(recordedAt: string): string {
  const date = new Date(recordedAt);

  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatReadingTime(recordedAt: string): string {
  return new Date(recordedAt).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
