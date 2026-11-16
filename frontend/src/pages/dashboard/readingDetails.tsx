import { useState } from "react"
import {useNavigate, useParams,} from "react-router-dom"
import {ArrowLeft,} from "lucide-react"
//import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,} from "recharts"

import {mockDashboardReadings, metricInformation, mockThresholds} from "../../data/mockDashboard"
import type {MetricKey, ReadingStatus,} from "../../data/mockDashboard"
import {devices,} from "../../data/mockDevices"
import RealtimeReadingCard from "../../components/widgets/realtimeReadingCard"
import ParameterTrendChart from "../../components/widgets/ParameterTrendChart"






function ReadingDetails() {

  /*
    =====================================
    NAVIGATION
    =====================================
  */

  const navigate = useNavigate()

  const { readingId } = useParams()


  /*
    =====================================
    FIND SELECTED READING
    =====================================

    Example URL:

    /dashboard/readings/4

    readingId = "4"
  */

  const reading =
    mockDashboardReadings.find(
      (item) =>
        item.id === Number(readingId)
    )


  /*
    =====================================
    SELECTED PARAMETER FOR GRAPH
    =====================================
  */

  const [
    selectedMetric,
    setSelectedMetric,
  ] = useState<MetricKey>("pm10")


  /*
    =====================================
    READING NOT FOUND
    =====================================
  */

  if (!reading) {

    return (

      <div className="min-h-screen w-full box-border bg-[#f6f8fc] px-7 pt-[22px] pb-8 max-[650px]:p-[18px]">

        <div className="mx-auto my-20 max-w-[500px] rounded-xl border border-[#edf0f5] bg-white p-[35px] text-center shadow-[0_3px_12px_rgba(15,23,42,0.06)]">

          <h2 className="mb-2 text-xl font-semibold text-[#344054]">
            Reading not found
          </h2>

          <p className="mb-[18px] text-[13px] text-[#98a2b3]">
            The selected reading could not
            be found.
          </p>

          <button
            type="button"
            className="h-10 cursor-pointer rounded-[7px] border-0 bg-[#183b70] px-[18px] text-[13px] font-medium text-white"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            Back to Dashboard
          </button>

        </div>

      </div>

    )
  }


  /*
    =====================================
    FIND DEVICE INFORMATION
    =====================================

    This lets us get latitude and longitude
    from mockDevices.ts.
  */

  const selectedDevice =
    devices.find(
      (device) =>
        device.id === reading.deviceId
    )


  /*
    =====================================
    POLLUTANTS
    =====================================
  */

  const pollutantMetrics: MetricKey[] = [
    "co",
    "no2",
    "so2",
    "pm25",
    "pm10",
    "co2",
    "nh3",
    "h2s",
  ]


  /*
    =====================================
    GRAPH DATA
    =====================================

    For now we use other readings from
    the same device.

    Later this will come from the backend.
  */

  const graphData =
    mockDashboardReadings
      .filter(
        (item) =>
          item.deviceId ===
          reading.deviceId
      )
      .map((item) => ({
        time: item.time,

        value:
          item.values[selectedMetric],
      }))


  /*
    Information about the selected metric.
  */

  const selectedMetricInfo =
    metricInformation[selectedMetric]


  /*
    =====================================
    STATUS CLASS
    =====================================
  */

  const statusStyles:
  Record<ReadingStatus, string> = {

  Good:
    "bg-[#dcfce7] text-[#16a34a]",

  Moderate:
    "bg-[#dbeafe] text-[#2563eb]",

  Unhealthy:
    "bg-[#fef3c7] text-[#d97706]",

  "Very Unhealthy":
    "bg-[#fee2e2] text-[#dc2626]",

  Dangerous:
    "bg-[#e5e7eb] text-[#111827]",
}


  return (

    <div className="min-h-screen w-full box-border bg-[#f6f8fc] px-7 pt-[22px] pb-8 max-[650px]:p-[18px]">


      {/* BACK BUTTON */}

      <div className=" mb-[14px] flex items-center">

        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-[7px] border-0 bg-transparent

          px-1
          py-1.5

          text-[13px]
          font-semibold
          text-[#475467]

          transition-all
          duration-200

          hover:-translate-x-0.5
          hover:text-blue-600"

          onClick={() =>
            navigate(-1)
          }
        >
          <ArrowLeft size={16} />

          Back to all readings
        </button>

      </div>



      {/* ===================================
          TOP SECTION
      ==================================== */}

      <div className=" mb-[18px] grid grid-cols-[minmax(300px,0.75fr)_minmax(0,2fr)] gap-[18px]  max-[900px]:grid-cols-1">


        {/* =================================
            INFORMATION
        ================================== */}

        <section className="rounded-xl border border-[#edf0f5] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">

          <h2 className="mb-4 text-base font-semibold text-[#344054]">
            Information
          </h2>


          <div className="grid min-h-[46px] grid-cols-[105px_1fr]  items-center gap-[14px] border-b border-[#eef1f5] 
          max-[650px]:grid-cols-[95px_1fr]">

            <span  className="text-xs font-medium text-[#667085]">
              Time
            </span>

            <strong className="text-[13px] font-semibold text-[#1f2937]">
              {reading.date}
              {" "}
              {reading.time}
            </strong>

          </div>


          <div className="grid min-h-[46px] grid-cols-[105px_1fr]  items-center gap-[14px] border-b border-[#eef1f5] 
          max-[650px]:grid-cols-[95px_1fr]">

            <span  className="text-xs font-medium text-[#667085]">
              Location
            </span>

            <strong className="text-[13px] font-semibold text-[#1f2937]">
              {reading.site}
            </strong>

          </div>


          <div className="grid min-h-[46px] grid-cols-[105px_1fr]  items-center gap-[14px] border-b border-[#eef1f5] 
          max-[650px]:grid-cols-[95px_1fr]">

            <span className="text-xs font-medium text-[#667085]">
              Device
            </span>

            <strong className="text-[13px] font-semibold text-[#1f2937]">
              {reading.deviceId}
            </strong>

          </div>


          <div className="grid min-h-[46px] grid-cols-[105px_1fr]  items-center gap-[14px] border-b border-[#eef1f5] 
          max-[650px]:grid-cols-[95px_1fr]">

            <span  className="text-xs font-medium text-[#667085]">
              AQI Category
            </span>

            <strong
              className={`w-fit rounded-full px-2.5 py-1.5 text-[11px] font-semibold

                ${statusStyles[reading.status]}`}>
              {reading.status}
            </strong>

          </div>


          <div className="grid min-h-[46px] grid-cols-[105px_1fr]  items-center gap-[14px] border-b border-[#eef1f5] 
          max-[650px]:grid-cols-[95px_1fr]">

            <span  className="text-xs font-medium text-[#667085]">
              Latitude
            </span>

            <strong className="text-[13px] font-semibold text-[#1f2937]">

              {
                selectedDevice
                  ? selectedDevice.latitude
                  : "-"
              }

            </strong>

          </div>


          <div className="grid min-h-[46px] grid-cols-[105px_1fr]  items-center gap-[14px] border-b border-[#eef1f5] 
          max-[650px]:grid-cols-[95px_1fr]">

            <span  className="text-xs font-medium text-[#667085]">
              Longitude
            </span>

            <strong className="text-[13px] font-semibold text-[#1f2937]">

              {
                selectedDevice
                  ? selectedDevice.longitude
                  : "-"
              }

            </strong>

          </div>

        </section>



        {/* =================================
            PARAMETER GRAPH
        ================================== */}

        <section className=" rounded-xl border border-[#edf0f5] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">

          <div className="mb-[14px]">

            <div>

              <h2 className="m-0 text-base font-semibold text-[#344054]">
                Parameter -
                {" "}
                {selectedMetricInfo.label}
              </h2>

              <p className="mt-[5px] mb-0 text-xs leading-5 text-[#98a2b3]">
                Reading trend for the selected
                parameter.
              </p>

            </div>

          </div>

          {/*Chart-dashboard.tsx + readingDetails.tsx*/}
          <ParameterTrendChart

              data={
                graphData
              }

              label={
                selectedMetricInfo.label
              }

              unit={
                selectedMetricInfo.unit
              }

              containerClassName="
                h-[270px]

                border
                border-[#f0f2f5]

                p-3

                max-[900px]:h-[240px]
                max-[650px]:h-[210px]
              "

            />

        </section>

      </div>



      {/* ===================================
          POLLUTANT READINGS
      ==================================== */}

      <section className="mb-4 rounded-xl border border-[#edf0f5] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">

        <div className="mb-[14px] flex items-center justify-between">

          <h2 className="m-0 text-base font-semibold text-[#344054]">
            Pollutant Readings
          </h2>

          <p className="mt-[5px] mb-0 text-xs leading-5 text-[#98a2b3]">
            Select a parameter to display
            it in the graph.
          </p>

        </div>

        {/*reading Card*/}
        <div className=" grid grid-cols-4 gap-3 max-[900px]:grid-cols-2 max-[650px]:grid-cols-2">

          {pollutantMetrics.map(
            (metric) => {

              const info =
                metricInformation[
                  metric
                ]


              return (

                <RealtimeReadingCard
                  key={metric}

                  metric={metric}

                  label={
                    info.label
                  }

                  unit={
                    info.unit
                  }

                  value={
                    reading.values[
                      metric
                    ]
                  }

                  thresholds={
                    mockThresholds[
                      metric
                    ] ?? []
                  }

                  selected={
                    selectedMetric ===
                    metric
                  }

                  onClick={() =>
                    setSelectedMetric(
                      metric
                    )
                  }
                />

              )

            }
          )}

        </div>

      </section>



      {/* ===================================
          ENVIRONMENTAL + NOISE
      ==================================== */}

      <div className="grid grid-cols-2 gap-4 max-[900px]:grid-cols-1">


        {/* ENVIRONMENTAL */}

        <section className="rounded-xl border border-[#edf0f5] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">

          <h2 className="mb-4 text-base font-semibold text-[#344054]">
            Environmental
          </h2>


          <div className="grid grid-cols-3 gap-2.5 max-[650px]:grid-cols-1">


            <div  className="flex min-h-[78px] flex-col justify-center gap-1.5 rounded-[9px] border border-[#f0f2f5] bg-slate-50 p-3">

              <small className="text-[11px] text-[#667085]">
                Temperature
              </small>

              <strong className="text-sm font-semibold text-[#344054]">
                -
              </strong>

            </div>


            <div className="flex min-h-[78px] flex-col justify-center gap-1.5 rounded-[9px] border border-[#f0f2f5] bg-slate-50 p-3">

              <small className="text-[11px] text-[#667085]">
                Humidity
              </small>

              <strong className="text-sm font-semibold text-[#344054]">
                -
              </strong>

            </div>


            <div className="flex min-h-[78px] flex-col justify-center gap-1.5 rounded-[9px] border border-[#f0f2f5] bg-slate-50 p-3">

              <small className="text-[11px] text-[#667085]">
                Wind Speed
              </small>

              <strong className="text-sm font-semibold text-[#344054]">
                -
              </strong>

            </div>


          </div>

        </section>



        {/* NOISE */}

        <section className="rounded-xl border border-[#edf0f5] bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">

          <h2 className="mb-4 text-base font-semibold text-[#344054]">
            Noise Measurements
          </h2>


          <div className="grid grid-cols-3 gap-2.5 max-[650px]:grid-cols-1">


            <div className="flex min-h-[78px] flex-col justify-center gap-1.5 rounded-[9px] border border-[#f0f2f5] bg-slate-50 p-3">

              <small className="text-[11px] text-[#667085]">
                Leq
              </small>

              <strong className="text-sm font-semibold text-[#344054]">
                -
              </strong>

            </div>


            <div className="flex min-h-[78px] flex-col justify-center gap-1.5 rounded-[9px] border border-[#f0f2f5] bg-slate-50 p-3">

              <small className="text-[11px] text-[#667085]">
                Lmin
              </small>

              <strong className="text-sm font-semibold text-[#344054]">
                -
              </strong>

            </div>


            <div className="flex min-h-[78px] flex-col justify-center gap-1.5 rounded-[9px] border border-[#f0f2f5] bg-slate-50 p-3">

              <small className="text-[11px] text-[#667085]">
                Lmax
              </small>

              <strong className="text-sm font-semibold text-[#344054]">
                -
              </strong>

            </div>


          </div>

        </section>

      </div>


    </div>
  )
}


export default ReadingDetails