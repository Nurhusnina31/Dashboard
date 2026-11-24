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


export type ReadingStatus =
  | "Good"
  | "Moderate"
  | "Unhealthy"
  | "Very Unhealthy"
  | "Dangerous"


export type DashboardReading = {
  id: number
  deviceId: string
  site: string
  date: string
  time: string
  status: ReadingStatus

  values: Record<MetricKey, number>
}


/*
  Temporary parameter metadata.

  The units below are placeholders for UI development.
  Later use the actual metadata returned by  API.
*/

export const metricInformation: Record<
  MetricKey,
  {
    label: string
    unit: string
  }
> = {

  aqi: {
    label: "ISPU / AQI",
    unit: "index",
  },

  co: {
    label: "CO",
    unit: "unit",
  },

  no2: {
    label: "NO2",
    unit: "unit",
  },

  so2: {
    label: "SO2",
    unit: "unit",
  },

  pm25: {
    label: "PM2.5",
    unit: "unit",
  },

  pm10: {
    label: "PM10",
    unit: "unit",
  },

  co2: {
    label: "CO2",
    unit: "unit",
  },

  nh3: {
    label: "NH3",
    unit: "unit",
  },

  h2s: {
    label: "H2S",
    unit: "unit",
  },
}


//mock data for pollution Rose.
export const pollutionRoseData = [
  {
    direction: "N",
    value: 70,
  },
  {
    direction: "NE",
    value: 48,
  },
  {
    direction: "E",
    value: 35,
  },
  {
    direction: "SE",
    value: 55,
  },
  {
    direction: "S",
    value: 30,
  },
  {
    direction: "SW",
    value: 45,
  },
  {
    direction: "W",
    value: 40,
  },
  {
    direction: "NW",
    value: 60,
  },
]


const roundToTwo = (
  value: number
) => {

  return Math.round(
    (value + Number.EPSILON) * 100
  ) / 100

}


const hourlyMockValues = [
  3.25,
  3.18,
  3.12,
  3.2,
  3.41,
  3.92,
  4.03,
  4.18,
  3.96,
  4.08,
  4.15,
  4.24,
  4.31,
  4.28,
  4.19,
  4.11,
  4.05,
  4.16,
  4.32,
  4.39,
  4.22,
  4.01,
  3.87,
  3.64,
]


export const mockDashboardReadings:
DashboardReading[] =
  hourlyMockValues.map(
    (coValue, hour) => {

      const time =
        `${hour
          .toString()
          .padStart(2, "0")}:00`


      return {

        id:
          100 + hour,

        deviceId:
          "PD001",

        site:
          "Site A",

        date:
          "2026-09-30",

        time,

        status:
          hour >= 8 &&
          hour <= 10

            ? "Unhealthy"

            : "Moderate",

        values: {

          aqi:
            hour >= 8 &&
            hour <= 10

              ? 108

              : 72,

          co:
            roundToTwo(
              coValue
            ),

          no2:
            roundToTwo(
              20 + hour * 0.7
            ),

          so2:
            roundToTwo(
              12 + hour * 0.3
            ),

          pm25:
            roundToTwo(
              35 + hour * 1.2
            ),

          pm10:
            roundToTwo(
              60 + hour * 1.8
            ),

          co2:
            roundToTwo(
              350 + hour * 1.1
            ),

          nh3:
            roundToTwo(
              1.1 + hour * 0.02
            ),

          h2s:
            roundToTwo(
              0.4 + hour * 0.01
            ),

        },

      }

    }
  )