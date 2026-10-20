import { useState } from "react"
import {useNavigate, useParams,} from "react-router-dom"
import {ArrowLeft,} from "lucide-react"
import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,} from "recharts"
import {mockDashboardReadings, metricInformation,} from "../data/mockDashboard"
import type {MetricKey,} from "../data/mockDashboard"
import {devices,} from "../data/mockDevices"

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


      {/* ===================================
          HEADER
      ==================================== */}

      <div className="reading-details-header">

        <div className="reading-details-title">

          <button
            type="button"
            className="reading-back-button"
            onClick={() =>
              navigate(-1)
            }
          >
            <ArrowLeft size={17} />
          </button>


          <div>

            <h1>
              Reading Details
            </h1>

            <p>
              Detailed air quality and
              environmental reading information.
            </p>

          </div>

        </div>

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

      <section className="reading-pollutants-card">

        <div className="reading-section-heading">

          <h2>
            Pollutant Readings
          </h2>

          <p>
            Select a parameter to display
            it in the graph.
          </p>

        </div>


        <div className="reading-pollutants-grid">

          {pollutantMetrics.map(
            (metric) => {

              const info =
                metricInformation[metric]

              const isSelected =
                selectedMetric === metric


              return (

                <button
                  type="button"

                  key={metric}

                  className={
                    isSelected
                      ? "reading-pollutant selected-pollutant"
                      : "reading-pollutant"
                  }

                  onClick={() =>
                    setSelectedMetric(metric)
                  }
                >

                  <strong>
                    {info.label}
                  </strong>


                  <span>
                    {
                      reading
                        .values[metric]
                    }
                  </span>


                  <small>
                    {info.unit}
                  </small>

                </button>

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