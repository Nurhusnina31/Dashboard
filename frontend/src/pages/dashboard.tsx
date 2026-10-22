import {useMemo, useState,} from "react"
import { useNavigate, useLocation } from "react-router-dom"
import "./dashboard.css"
import {Bell, ChevronDown, Wind, Activity,} from "lucide-react"
import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,} from "recharts"
import {mockDashboardReadings, metricInformation, mockThresholds, pollutionRoseData,} from "../data/mockDashboard"
import type {MetricKey, DashboardReading,} from "../data/mockDashboard"
import {devices,} from "../data/mockDevices"


function Dashboard() {

  const location = useLocation()

  const basePath =
    location.pathname.startsWith("/admin")
      ? "/admin"
      : "/user"

  const navigate = useNavigate()

  const [selectedDevice, setSelectedDevice] =
    useState("PD001")


  const [startDate, setStartDate] =
    useState("2026-09-27")


  const [endDate, setEndDate] =
    useState("2026-09-30")

  const [
    selectedMetric,
    setSelectedMetric,
  ] = useState<MetricKey>("aqi")

  const selectedThresholds =
  mockThresholds[selectedMetric] ?? []

  const selectedDeviceData =
  devices.find(
    (device) =>
      device.id === selectedDevice
  )

 
  /*
    =====================================
    FILTER STATE
    =====================================
  */

  /*
    =====================================
    FILTER MOCK READINGS
    =====================================
  */

  const filteredReadings = useMemo(() => {

    return mockDashboardReadings.filter(
      (reading) => {

        const matchesDevice =
          reading.deviceId === selectedDevice

        const matchesDate =
          reading.date >= startDate &&
          reading.date <= endDate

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



  /*
    Latest reading for Real-Time cards
  */

  const latestReading =
    filteredReadings.length > 0
      ? filteredReadings[
          filteredReadings.length - 1
        ]
      : null
  
  const dashboardReadings =
  [...filteredReadings]
    .reverse()
    .slice(0, 4)


  /*
    =====================================
    CHART DATA
    =====================================

    Recharts  needs:
    time + value

    When selectedMetric changes,
    the chart automatically changes.
  */

  const chartData = filteredReadings.map(
    (reading) => ({
      time: reading.time,

      value:
        reading.values[selectedMetric],
    })
  )



  const currentMetric =
    metricInformation[selectedMetric]



  /*
    Pollutants displayed in
    the Real-Time cards.
  */

  const realtimeMetrics: MetricKey[] = [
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
    Metrics shown above graph
  */

 /* const graphMetrics: MetricKey[] = [
    "aqi",
    "no2",
    "o3" as MetricKey,
  ]*/

  /*
    graphMetrics above is not being use yet because O3
    is not in current mock structure.
    
  */

  const selectableMetrics: MetricKey[] = [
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



  /*
    =====================================
    STATUS CLASS
    =====================================
  */

  const getStatusClass = (
    status: DashboardReading["status"]
  ) => {

    return status
      .toLowerCase()
      .replaceAll(" ", "-")
  }



  return (
    <div className="dashboard-page">


      {/* ===================================
          HEADER
      ==================================== */}

      <header className="dashboard-header">

        <div>

          <h1>
            Dashboard
          </h1>

          <p>
            Monitor air quality readings
            and historical data.
          </p>

        </div>


        <div className="dashboard-user-area">

          <button
            type="button"
            className="dashboard-notification"
          >
            <Bell size={20} />

            <span className="notification-dot">
            </span>
          </button>


          <div className="dashboard-avatar">
            U
          </div>


          <div className="dashboard-user-info">

            <strong>
              User
            </strong>

            <small>
              Monitoring User
            </small>

          </div>

        </div>

      </header>



      {/* ===================================
          FILTER BAR
      ==================================== */}

      <section className="dashboard-filter-bar">


        {/* DEVICE */}

        <div className="dashboard-filter">

          <label>
            Device
          </label>

          <select
            value={selectedDevice}

            onChange={(e) =>
              setSelectedDevice(
                e.target.value
              )
            }
          >

            {devices.map((device) => (

              <option
                key={device.id}
                value={device.id}
              >
                {device.name}
              </option>

            ))}

          </select>

        </div>
        
        {/* LOCATION */}
        <div className="dashboard-filter">
          <label>
            Location
          </label>

          <div className="dashboard-location-display">
            {selectedDeviceData?.location ?? "-"}
          </div>
        </div>



        {/* DATE RANGE */}

        <div className="dashboard-date-range">

          <div className="dashboard-filter">

            <label>
              Start Date
            </label>

            <input
              type="date"

              value={startDate}

              onChange={(e) =>
                setStartDate(
                  e.target.value
                )
              }
            />

          </div>


          <span className="date-separator">
            -
          </span>


          <div className="dashboard-filter">

            <label>
              End Date
            </label>

            <input
              type="date"

              value={endDate}

              onChange={(e) =>
                setEndDate(
                  e.target.value
                )
              }
            />

          </div>

        </div>



        {/* LAST UPDATED */}

        <div className="last-updated">

          <small>
            Last Updated
          </small>

          <strong>

            {latestReading
              ? `${latestReading.date} ${latestReading.time}`
              : "No data"
            }

          </strong>

        </div>

      </section>



      {/* ===================================
          TOP DASHBOARD
      ==================================== */}

      <section className="dashboard-top-grid">


        {/* LEFT */}

        <div className="dashboard-rose-column">


          {/* WIND ROSE */}

          <div className="dashboard-card rose-card">

            <div className="card-heading">

              <div>

                <h2>
                  Wind Rose
                </h2>

                <p>
                  Wind direction distribution
                </p>

              </div>

              <Wind size={19} />

            </div>


            {/* Temporary visual */}

            <div className="wind-rose-placeholder">

              <span className="north">
                N
              </span>

              <span className="east">
                E
              </span>

              <span className="south">
                S
              </span>

              <span className="west">
                W
              </span>

              <div className="rose-circle rose-one">
              </div>

              <div className="rose-circle rose-two">
              </div>

              <div className="rose-line">
              </div>

            </div>

          </div>



          {/* POLLUTION ROSE */}

          <div className="dashboard-card rose-card">

            <div className="card-heading">

              <div>

                <h2>
                  Pollution Rose
                </h2>

                <p>
                  Air pollution distribution
                </p>

              </div>

              <Activity size={19} />

            </div>


            <div className="pollution-content">

              <div className="pollution-rose-chart">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <RadarChart
                    data={pollutionRoseData}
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
                      angle={90}
                      tick={false}
                      axisLine={false}
                    />

                    <Radar
                      name="Pollution"
                      dataKey="value"
                      stroke="#2563eb"
                      fill="#2563eb"
                      fillOpacity={0.45}
                    />

                  </RadarChart>

                </ResponsiveContainer>

              </div>


              <div className="pollution-legend">

                <span>
                  <i className="legend-dangerous"></i>
                  Dangerous
                </span>

                <span>
                  <i className="legend-very-unhealthy"></i>
                  Very Unhealthy
                </span>

                <span>
                  <i className="legend-unhealthy"></i>
                  Unhealthy
                </span>

                <span>
                  <i className="legend-moderate"></i>
                  Moderate
                </span>

                <span>
                  <i className="legend-good"></i>
                  Good
                </span>

              </div>

            </div>

          </div>

        </div>



        {/* =================================
            REAL TIME
        ================================== */}

        <div className="dashboard-card realtime-card">

          <div className="card-heading">

            <div>

              <h2>
                Real-Time
              </h2>

              <p>
                Current readings from live data
              </p>

            </div>


            <span className="live-indicator">

              <span>
              </span>

              Live

            </span>

          </div>


          {latestReading ? (

            <div className="realtime-grid">

              {realtimeMetrics.map(
                (metric) => {

                  const info =
                    metricInformation[
                      metric
                    ]

                  return (

                    <button
                      type="button"

                      key={metric}

                      className={
                        selectedMetric === metric
                          ? "realtime-reading selected-reading"
                          : "realtime-reading"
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
                          latestReading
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

          ) : (

            <div className="dashboard-empty">

              No readings available for
              this device and date range.

            </div>

          )}

        </div>

      </section>



      {/* ===================================
          GRAPH
      ==================================== */}

      <section className="dashboard-card graph-card">


        <div className="graph-header">


          <div>

            <h2>
              Live Data - {currentMetric.label}
            </h2>

            <p>
              Historical reading trend for
              selected parameter
            </p>

          </div>



          {/* PARAMETER BUTTONS */}

          <div className="metric-selector">

            {selectableMetrics.map(
              (metric) => (

                <button
                  type="button"

                  key={metric}

                  className={
                    selectedMetric === metric
                      ? "metric-button metric-active"
                      : "metric-button"
                  }

                  onClick={() =>
                    setSelectedMetric(metric)
                  }
                >

                  {
                    metricInformation[
                      metric
                    ].label
                  }

                </button>

              )
            )}

          </div>

        </div>



        <div className="graph-content">


          {/* REAL GRAPH */}

          <div className="graph-container">

            {chartData.length > 0 ? (

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <LineChart
                  data={chartData}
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
                      `${value} ${currentMetric.unit}`,
                      currentMetric.label,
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

            ) : (

              <div className="dashboard-empty">
                No graph data available.
              </div>

            )}

          </div>



          {/* STATUS LEGEND */}

          <div className="graph-legend">

            <h3>
              Threshold
            </h3>


            {selectedThresholds.length > 0 ? (

              [...selectedThresholds]
                .reverse()
                .map((threshold) => (

                  <span
                    key={threshold.status}
                  >

                    <i
                      className={
                        `legend-${
                          threshold.status
                            .toLowerCase()
                            .replaceAll(" ", "-")
                        }`
                      }
                    >
                    </i>


                    <strong>
                      {threshold.min} - {threshold.max}
                    </strong>


                    <small>
                      {threshold.status}
                    </small>

                  </span>

                ))

            ) : (

              <p className="threshold-unavailable">
                Threshold information will be
                available from parameter data.
              </p>

            )}

          </div>

        </div>

      </section>



      {/* ===================================
          READINGS LIST
      ==================================== */}

      <section className="dashboard-card readings-card">


        <div className="readings-header">

          <div>

            <h2>
              Recent Readings
            </h2>

            <p>
              Latest recorded sensor readings
            </p>

          </div>


          <button
            type="button"
            className="view-all-readings-button"
            onClick={() =>
              navigate(
                `${basePath}/dashboard/readings?device=${selectedDevice}&date=${endDate}`
              )
            }
          >
            View all readings
            <span>→</span>
          </button>

        </div>



        <div className="readings-list">


          {dashboardReadings.map((reading) => (

              <div
                key={reading.id}
                className="reading-wrapper"
              >


                <div className="reading-row">


                  {/* TIME */}

                  <div className="reading-time">

                    <strong>
                      {reading.time}
                    </strong>

                    <small>
                      {reading.date}
                    </small>

                  </div>



                  {/* SITE */}

                  <div className="reading-site">

                    <strong>
                      {reading.site}
                    </strong>

                    <small>
                      {reading.deviceId}
                    </small>

                  </div>



                  {/* STATUS */}

                  <span
                    className={`
                      reading-status
                      ${getStatusClass(
                        reading.status
                      )}
                    `}
                  >
                    {reading.status}
                  </span>



                  {/* VALUES */}

                  <div className="reading-value">

                    <small>
                      CO
                    </small>

                    <strong>
                      {reading.values.co}
                    </strong>

                  </div>


                  <div className="reading-value">

                    <small>
                      NO2
                    </small>

                    <strong>
                      {reading.values.no2}
                    </strong>

                  </div>


                  <div className="reading-value">

                    <small>
                      PM2.5
                    </small>

                    <strong>
                      {reading.values.pm25}
                    </strong>

                  </div>


                  <div className="reading-value">

                    <small>
                      PM10
                    </small>

                    <strong>
                      {reading.values.pm10}
                    </strong>

                  </div>



                  {/* DETAILS */}

                  <button
                    type="button"
                    className="view-reading-button"

                    onClick={() =>
                      navigate(
                        `${basePath}/dashboard/readings/${reading.id}`
                      )
                    }
                  >
                    View details

                    <ChevronDown size={15} />
                  </button>

                </div>


              </div>

            ))}


          {filteredReadings.length === 0 && (

            <div className="dashboard-empty">

              No readings found.

            </div>

          )}

        </div>

      </section>

    </div>
  )
}


export default Dashboard