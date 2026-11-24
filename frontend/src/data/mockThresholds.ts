import type {
  MetricKey,
} from "./mockDashboard"


export type ReadingStatus =
  | "Good"
  | "Moderate"
  | "Unhealthy"
  | "Very Unhealthy"
  | "Dangerous"


export type ThresholdLevel = {
  min: number
  max: number
  status: ReadingStatus
}


export const mockThresholds:
  Partial<
    Record<
      MetricKey,
      ThresholdLevel[]
    >
  > = {

  aqi: [
    {
      min: 0,
      max: 50,
      status: "Good",
    },
    {
      min: 51,
      max: 100,
      status: "Moderate",
    },
    {
      min: 101,
      max: 200,
      status: "Unhealthy",
    },
    {
      min: 201,
      max: 300,
      status: "Very Unhealthy",
    },
    {
      min: 301,
      max: 500,
      status: "Dangerous",
    },
  ],

  no2: [
    {
      min: 0,
      max: 80,
      status: "Good",
    },
    {
      min: 81,
      max: 200,
      status: "Moderate",
    },
    {
      min: 201,
      max: 1130,
      status: "Unhealthy",
    },
    {
      min: 1131,
      max: 2260,
      status: "Very Unhealthy",
    },
    {
      min: 2261,
      max: 3000,
      status: "Dangerous",
    },
  ],

}