import {
  useMemo,
  useState,
} from "react"

import {
  useNavigate,
  useLocation,
} from "react-router-dom"

import {
  Wind,
  Activity,
} from "lucide-react"

import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts"


import {
  mockDashboardReadings,
  metricInformation,
  pollutionRoseData,
} from "../../data/mockDashboard"

import {
  mockThresholds,
} from "../../data/mockThresholds"

import type {
  MetricKey,
  DashboardReading,
} from "../../data/mockDashboard"


import {
  devices,
} from "../../data/mockDevices"


import DashboardFilter
  from "../../components/dashboard/DashboardFilter"

import RecentReadings
  from "../../components/dashboard/RecentReadings"

import DashboardRealtimeSection
  from "../../components/dashboard/DashboardRealTimeSection"

import ParameterTrendChart
  from "../../components/widgets/ParameterTrendChart"



/*BACKEND / API LATER*/

function Dashboard() {



  const location =
    useLocation()


  const basePath =
    location.pathname.startsWith(
      "/admin"
    )

      ? "/admin"

      : "/user"


  const navigate =
    useNavigate()



  const [
    selectedDevice,
    setSelectedDevice,
  ] =
    useState(
      "PD001"
    )


  const [
    startDate,
    setStartDate,
  ] =
    useState(
      "2026-09-27"
    )


  const [
    endDate,
    setEndDate,
  ] =
    useState(
      "2026-09-30"
    )


  const [
    selectedMetric,
    setSelectedMetric,
  ] =
    useState<MetricKey>(
      "aqi"
    )



  const selectedThresholds =
    mockThresholds[
      selectedMetric
    ] ?? []


  const selectedDeviceData =
    devices.find(
      (device) =>
        device.id ===
        selectedDevice
    )


  const filteredReadings =
    useMemo(() => {

      return mockDashboardReadings.filter(
        (reading) => {

          const matchesDevice =
            reading.deviceId ===
            selectedDevice


          const matchesDate =
            reading.date >=
              startDate &&

            reading.date <=
              endDate


          return (
            matchesDevice &&
            matchesDate
          )

        }
      )

    }, [
      selectedDevice,
      startDate,
      endDate,
    ])



  const latestReading =
    filteredReadings.length > 0

      ? filteredReadings[
          filteredReadings.length - 1
        ]

      : null



  const dashboardReadings =
    [
      ...filteredReadings,
    ]
      .reverse()
      .slice(
        0,
        4
      )



  const chartData =
    filteredReadings.map(
      (reading) => ({

        time:
          reading.time,

        value:
          reading.values[
            selectedMetric
          ],

      })
    )


  const currentMetric =
    metricInformation[
      selectedMetric
    ]



  /*Selectable metric- BACKEND / API LATER*/

  const selectableMetrics:
    MetricKey[] = [

    "aqi",
    "co",
    "no2",
    "so2",
    "pm25",
    "pm10",
    "co2",
    "nh3",
    "h2s",

  ]



  /*threshold status color*/

  const thresholdDotStyles:
    Record<
      DashboardReading["status"],
      string
    > = {

    Good:
      "bg-[#22c55e]",

    Moderate:
      "bg-[#6366f1]",

    Unhealthy:
      "bg-[#f59e0b]",

    "Very Unhealthy":
      "bg-[#ef4444]",

    Dangerous:
      "bg-[#111827]",

  }



  return (

    <div
      className="
        min-h-screen
        w-full
        box-border

        bg-[#f6f8fc]

        px-7
        pt-6
        pb-9

        max-[650px]:p-[18px]
      "
    >



      {/* Dashboard Filter-BACKEND / API LATER */}

      <DashboardFilter

        devices={
          devices
        }

        selectedDevice={
          selectedDevice
        }

        onDeviceChange={
          setSelectedDevice
        }

        location={
          selectedDeviceData
            ?.location ?? "-"
        }

        startDate={
          startDate
        }

        onStartDateChange={
          setStartDate
        }

        endDate={
          endDate
        }

        onEndDateChange={
          setEndDate
        }


        /*BACKEND / API LATER:*/

        lastUpdated={
          latestReading

            ? `${latestReading.date} ${latestReading.time}`

            : "No data"
        }

      />



      {/* Realtime + recent readings*/}

      <section
        className="
          mb-[18px]
          w-full
        "
      >

        <div
          className="
            grid

            grid-cols-[minmax(400px,0.9fr)_minmax(600px,1.35fr)]

            items-stretch

            gap-[18px]

            max-[1150px]:grid-cols-1
          "
        >


          {/* Realtime reading - BACKEND / API LATER*/}

          <DashboardRealtimeSection

            reading={
              latestReading
            }

            selectedMetric={
              selectedMetric
            }

            onMetricSelect={
              setSelectedMetric
            }

          />



          {/* recent readings- BACKEND / API LATER*/}

          <RecentReadings

            readings={
              dashboardReadings
            }



            onViewAll={() =>
              navigate(
                `${basePath}/dashboard/readings?device=${selectedDevice}&date=${endDate}`
              )
            }

          />


        </div>

      </section>



      {/* graph section */}

      <section
        className="
          mb-[18px]

          rounded-xl

          border
          border-[#edf0f5]

          bg-white

          p-5

          shadow-[0_2px_8px_rgba(15,23,42,0.04)]
        "
      >


        <div
          className="
            mb-4

            flex
            items-start
            justify-between

            gap-5

            max-[900px]:flex-col
          "
        >


          <div>

            <h2
              className="
                m-0

                text-base
                font-semibold
                text-[#344054]
              "
            >
              Live Data - {currentMetric.label}
            </h2>


            <p
              className="
                mt-[5px]
                mb-0

                text-xs
                leading-5
                text-[#98a2b3]
              "
            >
              Historical reading trend for
              selected parameter
            </p>

          </div>



          {/* Parameter button*/}

          <div
            className="
              flex

              max-w-[520px]

              flex-wrap
              justify-end

              gap-[5px]

              max-[900px]:max-w-none
              max-[900px]:justify-start
            "
          >

            {
              selectableMetrics.map(
                (metric) => (

                  <button
                    type="button"

                    key={
                      metric
                    }

                    className={`
                      cursor-pointer

                      rounded-md

                      border
                      border-transparent

                      px-[11px]
                      py-[7px]

                      text-[11px]
                      font-medium

                      transition-colors
                      duration-200

                      ${
                        selectedMetric ===
                        metric

                          ? `
                              bg-[#183b70]
                              text-white
                            `

                          : `
                              bg-[#f1f4f8]
                              text-[#667085]

                              hover:text-[#183b70]
                            `
                      }
                    `}

                    onClick={() =>
                      setSelectedMetric(
                        metric
                      )
                    }
                  >

                    {
                      metricInformation[
                        metric
                      ].label
                    }

                  </button>

                )
              )
            }

          </div>

        </div>



        <div
          className="
            grid

            grid-cols-[minmax(0,1fr)_170px]

            gap-5

            max-[900px]:grid-cols-1
          "
        >


          {/* Parameter trend chart- BACKEND / API LATER */}

          <ParameterTrendChart

            data={
              chartData
            }

            label={
              currentMetric.label
            }

            unit={
              currentMetric.unit
            }

            containerClassName="
              h-[280px]
              p-[14px]
            "

          />



          {/* Status legend- BACKEND / API LATER */}

          <div
            className="
              flex
              flex-col

              px-2
              py-3
            "
          >

            <h3
              className="
                mb-[14px]

                text-xs
                font-semibold
                text-[#475467]
              "
            >
              Threshold
            </h3>


            {
              selectedThresholds.length > 0

                ? (

                  [
                    ...selectedThresholds,
                  ]
                    .reverse()
                    .map(
                      (threshold) => (

                        <span
                          key={
                            threshold.status
                          }

                          className="
                            mb-[7px]

                            grid

                            grid-cols-[8px_78px_1fr]

                            items-center

                            gap-2
                          "
                        >

                          <i
                            className={`
                              h-[7px]
                              w-[7px]

                              rounded-full

                              ${
                                thresholdDotStyles[
                                  threshold.status
                                ]
                              }
                            `}
                          />


                          <strong
                            className="
                              text-[11px]
                              font-semibold
                              text-[#344054]
                            "
                          >
                            {threshold.min}
                            {" - "}
                            {threshold.max}
                          </strong>


                          <small
                            className="
                              text-[11px]
                              text-[#667085]
                            "
                          >
                            {threshold.status}
                          </small>

                        </span>

                      )
                    )

                )

                : (

                  <p
                    className="
                      m-0

                      text-[11px]
                      leading-5
                      text-[#98a2b3]
                    "
                  >
                    Threshold information will be
                    available from parameter data.
                  </p>

                )
            }

          </div>


        </div>

      </section>



      {/* supporting visualizations */}

      <section
        className="
          mt-[18px]

          grid
          grid-cols-2

          gap-[18px]

          max-[650px]:grid-cols-1
        "
      >


        {/* Wind rose visual- BACKEND / API LATER*/}

        <div
          className="
            min-w-0

            rounded-xl

            border
            border-[#edf0f5]

            bg-white

            p-5

            shadow-[0_2px_8px_rgba(15,23,42,0.04)]
          "
        >

          <div
            className="
              mb-[14px]

              flex
              items-center
              justify-between
            "
          >

            <div>

              <h2
                className="
                  m-0

                  text-base
                  font-semibold
                  text-[#344054]
                "
              >
                Wind Rose
              </h2>


              <p
                className="
                  mt-[5px]
                  mb-0

                  text-xs
                  leading-5
                  text-[#98a2b3]
                "
              >
                Wind direction distribution
              </p>

            </div>


            <Wind
              size={19}
            />

          </div>



          {/* temporary wind rose - BACKEND / REAL DATA LATER */}

          <div
            className="
              relative

              mx-auto
              my-[18px]

              h-[175px]
              w-[175px]

              rounded-full

              border
              border-[#e5e7eb]

              bg-slate-50
            "
          >

            <span
              className="
                absolute

                top-[5px]
                left-1/2

                -translate-x-1/2

                text-[9px]
                font-semibold
                text-[#667085]
              "
            >
              N
            </span>


            <span
              className="
                absolute

                top-1/2
                right-[7px]

                text-[9px]
                font-semibold
                text-[#667085]
              "
            >
              E
            </span>


            <span
              className="
                absolute

                bottom-[5px]
                left-1/2

                -translate-x-1/2

                text-[9px]
                font-semibold
                text-[#667085]
              "
            >
              S
            </span>


            <span
              className="
                absolute

                top-1/2
                left-[7px]

                text-[9px]
                font-semibold
                text-[#667085]
              "
            >
              W
            </span>


            <div
              className="
                absolute

                top-1/2
                left-1/2

                h-[95px]
                w-[95px]

                -translate-x-1/2
                -translate-y-1/2

                rounded-full

                border
                border-[#dbe2ea]
              "
            />


            <div
              className="
                absolute

                top-1/2
                left-1/2

                h-[50px]
                w-[50px]

                -translate-x-1/2
                -translate-y-1/2

                rounded-full

                border
                border-[#dbe2ea]
              "
            />


            <div
              className="
                absolute

                top-[22px]
                left-[70px]

                h-[65px]
                w-1

                origin-bottom

                rotate-[25deg]

                rounded-[10px]

                bg-blue-600
              "
            />

          </div>

        </div>



        {/* pollution rose- BACKEND / API LATER */}

        <div
          className="
            min-w-0

            rounded-xl

            border
            border-[#edf0f5]

            bg-white

            p-5

            shadow-[0_2px_8px_rgba(15,23,42,0.04)]
          "
        >

          <div
            className="
              mb-[14px]

              flex
              items-center
              justify-between
            "
          >

            <div>

              <h2
                className="
                  m-0

                  text-base
                  font-semibold
                  text-[#344054]
                "
              >
                Pollution Rose
              </h2>


              <p
                className="
                  mt-[5px]
                  mb-0

                  text-xs
                  leading-5
                  text-[#98a2b3]
                "
              >
                Air pollution distribution
              </p>

            </div>


            <Activity
              size={19}
            />

          </div>



          <div
            className="
              flex
              items-center

              gap-5

              max-[650px]:flex-col
            "
          >

            <div
              className="
                h-[210px]
                w-[210px]
                shrink-0

                rounded-full

                bg-[#fafcff]
              "
            >

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <RadarChart
                  data={
                    pollutionRoseData
                  }

                  outerRadius="70%"
                >

                  <PolarGrid />


                  <PolarAngleAxis

                    dataKey="direction"

                    tick={{
                      fontSize: 9,
                    }}

                  />


                  <PolarRadiusAxis

                    angle={
                      90
                    }

                    tick={
                      false
                    }

                    axisLine={
                      false
                    }

                  />


                  <Radar

                    name="Pollution"

                    dataKey="value"

                    stroke="#2563eb"

                    fill="#2563eb"

                    fillOpacity={
                      0.45
                    }

                  />

                </RadarChart>

              </ResponsiveContainer>

            </div>



            {/* pollution status legend */}

            <div
              className="
                flex
                flex-col

                gap-[9px]
              "
            >

              <span
                className="
                  flex
                  items-center

                  gap-2

                  text-[11px]
                  text-[#667085]
                "
              >

                <i
                  className="
                    h-2
                    w-2
                    shrink-0

                    rounded-full

                    bg-[#111827]
                  "
                />

                Dangerous

              </span>


              <span
                className="
                  flex
                  items-center

                  gap-2

                  text-[11px]
                  text-[#667085]
                "
              >

                <i
                  className="
                    h-2
                    w-2
                    shrink-0

                    rounded-full

                    bg-[#ef4444]
                  "
                />

                Very Unhealthy

              </span>


              <span
                className="
                  flex
                  items-center

                  gap-2

                  text-[11px]
                  text-[#667085]
                "
              >

                <i
                  className="
                    h-2
                    w-2
                    shrink-0

                    rounded-full

                    bg-[#f59e0b]
                  "
                />

                Unhealthy

              </span>


              <span
                className="
                  flex
                  items-center

                  gap-2

                  text-[11px]
                  text-[#667085]
                "
              >

                <i
                  className="
                    h-2
                    w-2
                    shrink-0

                    rounded-full

                    bg-[#6366f1]
                  "
                />

                Moderate

              </span>


              <span
                className="
                  flex
                  items-center

                  gap-2

                  text-[11px]
                  text-[#667085]
                "
              >

                <i
                  className="
                    h-2
                    w-2
                    shrink-0

                    rounded-full

                    bg-[#22c55e]
                  "
                />

                Good

              </span>

            </div>

          </div>

        </div>


      </section>


    </div>

  )

}


export default Dashboard