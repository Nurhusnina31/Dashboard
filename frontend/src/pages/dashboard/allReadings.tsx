import {useMemo, useState,} from "react"
import {useNavigate, useSearchParams, useLocation} from "react-router-dom"
import {ArrowLeft, ChevronRight, Download,} from "lucide-react"
import {mockDashboardReadings,} from "../../data/mockDashboard"
import {devices,} from "../../data/mockDevices"
 
import "./allReadings.css"

import {downloadCsv,} from "../../utils/downloadCsv"



function AllReadings() {

  const location = useLocation()

  const basePath =
    location.pathname.startsWith("/admin")
      ? "/admin"
      : "/user"

  const navigate = useNavigate()

  const [searchParams] =
    useSearchParams()


  /*
    =====================================
    GET VALUES FROM DASHBOARD URL
    =====================================
  */

  const deviceFromUrl =
    searchParams.get("device") ?? "PD001"

  const dateFromUrl =
    searchParams.get("date") ?? "2026-09-30"


  /*
    =====================================
    FILTER READINGS FOR SELECTED DEVICE AND DATE
    =====================================
  */

  const [
    selectedDevice,
    setSelectedDevice,
  ] = useState(deviceFromUrl)


  const [
    selectedDate,
    setSelectedDate,
  ] = useState(dateFromUrl)

  const [
    selectedInterval,
    setSelectedInterval,
  ] = useState("60")


  /*
    =====================================
    FILTER ALL READINGS FOR ONE DAY
    =====================================
  */

  const dailyReadings =
    useMemo(() => {

      return mockDashboardReadings
        .filter((reading) => {

          return (
            reading.deviceId ===
              selectedDevice &&
            reading.date ===
              selectedDate
          )

        })
        .sort((a, b) =>
          b.time.localeCompare(a.time)
        )

    }, [
      selectedDevice,
      selectedDate,
    ])

    /*
        =====================================
        FILTER READINGS - selected average time
        =====================================
      */

    const intervalReadings =
      useMemo(() => {

        const intervalMinutes =
          Number(selectedInterval)


        return dailyReadings.filter(
          (reading) => {

            const [
              hour,
              minute,
            ] =
              reading.time
                .split(":")
                .map(Number)


            const totalMinutes =
              hour * 60 + minute


            return (
              totalMinutes %
                intervalMinutes ===
              0
            )
          }
        )

      }, [
        dailyReadings,
        selectedInterval,
      ])

    /*
      =====================================
      EXPORT READINGS TO CSV
      =====================================
    */

    const handleExportReadings = () => {

      if (
        intervalReadings.length === 0
      ) {
        return
      }


      const headers = [
        "Date",
        "Time",
        "Device ID",
        "Location",
        "Status",
        "AQI",
        "CO",
        "NO2",
        "SO2",
        "PM2.5",
        "PM10",
        "CO2",
        "NH3",
        "H2S",
      ]


      const rows =
        intervalReadings.map(
          (reading) => [

            reading.date,
            reading.time,

            reading.deviceId,
            reading.site,

            reading.status,

            reading.values.aqi,
            reading.values.co,
            reading.values.no2,
            reading.values.so2,
            reading.values.pm25,
            reading.values.pm10,
            reading.values.co2,
            reading.values.nh3,
            reading.values.h2s,
          ]
        )


      downloadCsv(
        `air-quality-${selectedDevice}-${selectedDate}-${selectedInterval}min`,
        headers,
        rows
      )
    }


  /*
    =====================================
    STATUS CLASS
    =====================================
  */

  const getStatusClass = (
    status: string
  ) => {

    return status
      .toLowerCase()
      .replaceAll(" ", "-")
  }


  return (

    <div className="all-readings-page">


    {/* BACK TO DASHBOARD */}

    <div className="all-readings-back-row">

      <button
        type="button"
        className="all-readings-back"

        onClick={() =>
          navigate(`${basePath}/dashboard`)
        }
      >
        <ArrowLeft size={16} />

        Back to Dashboard
      </button>

    </div>


      {/* ===================================
          FILTER
      ==================================== */}

      <section className="all-readings-filter">


        {/* DEVICE */}

        <div className="all-readings-filter-item">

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



        {/* DATE */}

        <div className="all-readings-filter-item">

          <label>
            Date
          </label>

          <input
            type="date"

            value={selectedDate}

            onChange={(e) =>
              setSelectedDate(
                e.target.value
              )
            }
          />

        </div>

        {/* INTERVAL */}

        <div className="all-readings-filter-item">

          <label>
            Reading Frequency
          </label>

          <select
            value={selectedInterval}

            onChange={(e) =>
              setSelectedInterval(
                e.target.value
              )
            }
          >

            <option value="15">
              15 minutes avg
            </option>

            <option value="30">
              30 minutes avg
            </option>

            <option value="60">
              1 hour avg
            </option>

            <option value="480">
              8 hours avg
            </option>

          </select>

        </div>



        {/* RECORD COUNT */}

        <div className="all-readings-count">

          <small>
            Total Readings
          </small>

          <strong>
            {intervalReadings.length}
          </strong>

        </div>

        {/* EXPORT CSV */}

        <button
          type="button"
          className="all-readings-export-button"

          onClick={
            handleExportReadings
          }

          disabled={
            intervalReadings.length === 0
          }
        >

          <Download size={16} />

          Download

        </button>

      </section>



      {/* ===================================
          READINGS
      ==================================== */}

      <section className="all-readings-card">


        <div className="all-readings-card-header">

          <div>

            <h2>
              Readings
            </h2>

            <p>
              {selectedDate}
            </p>

          </div>


          <span>
            {intervalReadings.length}
            {" "}records
          </span>

        </div>



        <div className="all-readings-list">


          {intervalReadings.map(
            (reading) => (

              <div
                key={reading.id}
                className="all-reading-row"
              >


                {/* TIME */}

                <div className="all-reading-time">

                  <strong>
                    {reading.time}
                  </strong>

                  <small>
                    {reading.date}
                  </small>

                </div>



                {/* SITE */}

                <div className="all-reading-site">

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



                {/* CO */}

                <div className="all-reading-value">

                  <small>
                    CO
                  </small>

                  <strong>
                    {reading.values.co}
                  </strong>

                </div>



                {/* NO2 */}

                <div className="all-reading-value">

                  <small>
                    NO2
                  </small>

                  <strong>
                    {reading.values.no2}
                  </strong>

                </div>



                {/* PM2.5 */}

                <div className="all-reading-value">

                  <small>
                    PM2.5
                  </small>

                  <strong>
                    {reading.values.pm25}
                  </strong>

                </div>



                {/* PM10 */}

                <div className="all-reading-value">

                  <small>
                    PM10
                  </small>

                  <strong>
                    {reading.values.pm10}
                  </strong>

                </div>



                {/* VIEW DETAILS */}

                <button
                  type="button"
                  className="all-reading-details-button"

                  onClick={() =>
                    navigate(
                      `${basePath}/dashboard/readings/${reading.id}`
                    )
                  }
                >

                  View details

                  <ChevronRight
                    size={14}
                  />

                </button>

              </div>

            )
          )}



          {/* EMPTY */}

          {intervalReadings.length === 0 && (

            <div className="all-readings-empty">

              No readings were found for
              this device and date.

            </div>

          )}

        </div>

      </section>

    </div>
  )
}


export default AllReadings