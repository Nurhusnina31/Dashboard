import { useState } from "react"
import {useNavigate, useParams,} from "react-router-dom"
import {ArrowLeft,} from "lucide-react"
import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,} from "recharts"

import {mockDashboardReadings, metricInformation, mockThresholds} from "../../data/mockDashboard"
import type {MetricKey,} from "../../data/mockDashboard"
import {devices,} from "../../data/mockDevices"
import RealtimeReadingCard from "../../components/widgets/realtimeReadingCard"

import "./readingDetails.css"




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

      <div className="reading-details-page">

        <div className="reading-not-found">

          <h2>
            Reading not found
          </h2>

          <p>
            The selected reading could not
            be found.
          </p>

          <button
            type="button"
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

  const statusClass =
    reading.status
      .toLowerCase()
      .replaceAll(" ", "-")


  return (

    <div className="reading-details-page">


      {/* BACK BUTTON */}

      <div className="reading-details-back-row">

        <button
          type="button"
          className="reading-back-button"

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

      <div className="reading-details-top">


        {/* =================================
            INFORMATION
        ================================== */}

        <section className="reading-info-card">

          <h2>
            Information
          </h2>


          <div className="reading-info-row">

            <span>
              Time
            </span>

            <strong>
              {reading.date}
              {" "}
              {reading.time}
            </strong>

          </div>


          <div className="reading-info-row">

            <span>
              Location
            </span>

            <strong>
              {reading.site}
            </strong>

          </div>


          <div className="reading-info-row">

            <span>
              Device
            </span>

            <strong>
              {reading.deviceId}
            </strong>

          </div>


          <div className="reading-info-row">

            <span>
              AQI Category
            </span>

            <strong
              className={
                `reading-detail-status ${statusClass}`
              }
            >
              {reading.status}
            </strong>

          </div>


          <div className="reading-info-row">

            <span>
              Latitude
            </span>

            <strong>

              {
                selectedDevice
                  ? selectedDevice.latitude
                  : "-"
              }

            </strong>

          </div>


          <div className="reading-info-row">

            <span>
              Longitude
            </span>

            <strong>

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

        <section className="reading-chart-card">

          <div className="reading-chart-heading">

            <div>

              <h2>
                Parameter -
                {" "}
                {selectedMetricInfo.label}
              </h2>

              <p>
                Reading trend for the selected
                parameter.
              </p>

            </div>

          </div>


          <div className="reading-detail-chart">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <LineChart
                data={graphData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />


                <XAxis
                  dataKey="time"
                />


                <YAxis />


                <Tooltip
                  formatter={(value) => [
                    `${value} ${selectedMetricInfo.unit}`,
                    selectedMetricInfo.label,
                  ]}
                />


                <Line
                  type="monotone"

                  dataKey="value"

                  stroke="#2563eb"

                  strokeWidth={2.5}

                  dot={{
                    r: 3,
                  }}

                  activeDot={{
                    r: 5,
                  }}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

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

      <div className="reading-extra-sections">


        {/* ENVIRONMENTAL */}

        <section className="reading-extra-card">

          <h2>
            Environmental
          </h2>


          <div className="reading-extra-grid">


            <div>

              <small>
                Temperature
              </small>

              <strong>
                -
              </strong>

            </div>


            <div>

              <small>
                Humidity
              </small>

              <strong>
                -
              </strong>

            </div>


            <div>

              <small>
                Wind Speed
              </small>

              <strong>
                -
              </strong>

            </div>


          </div>

        </section>



        {/* NOISE */}

        <section className="reading-extra-card">

          <h2>
            Noise Measurements
          </h2>


          <div className="reading-extra-grid">


            <div>

              <small>
                Leq
              </small>

              <strong>
                -
              </strong>

            </div>


            <div>

              <small>
                Lmin
              </small>

              <strong>
                -
              </strong>

            </div>


            <div>

              <small>
                Lmax
              </small>

              <strong>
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