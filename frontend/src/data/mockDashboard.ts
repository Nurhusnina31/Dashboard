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

  export type ThresholdLevel = {
  min: number
  max: number
  status: ReadingStatus
}


export type DashboardReading = {
  id: number
  deviceId: string
  site: string
  date: string
  time: string
  status: ReadingStatus

  values: Record<MetricKey, number>
}

//partial- not every MetricKey has threshold data yet.
export const mockThresholds:
Partial<Record<MetricKey, ThresholdLevel[]>> = {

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


/*
  Temporary parameter metadata.

  The units below are placeholders for UI development.
  Later use the actual metadata returned by your API.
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


/*
  These are MOCK READINGS.

  Later this array will be replaced by
  readings returned from backend.
*/

/*export const mockDashboardReadings: DashboardReading[] = [

  {
    id: 1,
    deviceId: "PD001",
    site: "Site A",
    date: "2026-09-30",
    time: "05:00",
    status: "Moderate",

    values: {
      aqi: 72,
      co: 3.92,
      no2: 33.51,
      so2: 15.22,
      pm25: 45.77,
      pm10: 78.2,
      co2: 368.15,
      nh3: 1.42,
      h2s: 0.64,
    },
  },

  {
    id: 2,
    deviceId: "PD001",
    site: "Site A",
    date: "2026-09-30",
    time: "06:00",
    status: "Moderate",

    values: {
      aqi: 76,
      co: 4.03,
      no2: 33.19,
      so2: 16.08,
      pm25: 47.84,
      pm10: 81.27,
      co2: 370.11,
      nh3: 1.5,
      h2s: 0.67,
    },
  },

  {
    id: 3,
    deviceId: "PD001",
    site: "Site A",
    date: "2026-09-30",
    time: "07:00",
    status: "Moderate",

    values: {
      aqi: 81,
      co: 4.18,
      no2: 24.36,
      so2: 16.94,
      pm25: 54.61,
      pm10: 94.73,
      co2: 372.3,
      nh3: 1.63,
      h2s: 0.69,
    },
  },

  {
    id: 4,
    deviceId: "PD001",
    site: "Site A",
    date: "2026-09-30",
    time: "08:00",
    status: "Unhealthy",

    values: {
      aqi: 108,
      co: 3.96,
      no2: 24.91,
      so2: 17.91,
      pm25: 56.6,
      pm10: 99.94,
      co2: 374.14,
      nh3: 1.74,
      h2s: 0.71,
    },
  },*/


  /* DEVICE 2 */

  /*{
    id: 5,
    deviceId: "PD002",
    site: "Site B",
    date: "2026-09-30",
    time: "05:00",
    status: "Good",

    values: {
      aqi: 42,
      co: 2.8,
      no2: 18.3,
      so2: 11.5,
      pm25: 25.4,
      pm10: 46.7,
      co2: 350.2,
      nh3: 1.1,
      h2s: 0.4,
    },
  },

  {
    id: 6,
    deviceId: "PD002",
    site: "Site B",
    date: "2026-09-30",
    time: "06:00",
    status: "Good",

    values: {
      aqi: 46,
      co: 2.9,
      no2: 19.2,
      so2: 12.1,
      pm25: 27.8,
      pm10: 49.1,
      co2: 352.8,
      nh3: 1.15,
      h2s: 0.43,
    },
  },

  {
    id: 7,
    deviceId: "PD002",
    site: "Site B",
    date: "2026-09-30",
    time: "07:00",
    status: "Moderate",

    values: {
      aqi: 54,
      co: 3.05,
      no2: 20.1,
      so2: 12.9,
      pm25: 31.4,
      pm10: 54.6,
      co2: 355.7,
      nh3: 1.19,
      h2s: 0.46,
    },
  },

  {
    id: 8,
    deviceId: "PD002",
    site: "Site B",
    date: "2026-09-30",
    time: "08:00",
    status: "Moderate",

    values: {
      aqi: 61,
      co: 3.18,
      no2: 21.4,
      so2: 13.5,
      pm25: 34.9,
      pm10: 58.2,
      co2: 359.1,
      nh3: 1.25,
      h2s: 0.49,
    },
  },
]*/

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

        id: 100 + hour,

        deviceId: "PD001",

        site: "Site A",

        date: "2026-09-30",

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

            co: roundToTwo(
              coValue
            ),

            no2: roundToTwo(
              20 + hour * 0.7
            ),

            so2: roundToTwo(
              12 + hour * 0.3
            ),

            pm25: roundToTwo(
              35 + hour * 1.2
            ),

            pm10: roundToTwo(
              60 + hour * 1.8
            ),

            co2: roundToTwo(
              350 + hour * 1.1
            ),

            nh3: roundToTwo(
              1.1 + hour * 0.02
            ),

            h2s: roundToTwo(
              0.4 + hour * 0.01
            ),
          },
      }
    }
  )

  