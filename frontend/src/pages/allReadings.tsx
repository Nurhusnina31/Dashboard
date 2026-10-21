import {useMemo, useState,} from "react"
import {useNavigate, useSearchParams, useLocation} from "react-router-dom"
import {ArrowLeft, ChevronRight,} from "lucide-react"
import {mockDashboardReadings,} from "../data/mockDashboard"
import {devices,} from "../data/mockDevices"

import "./allReadings.css"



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
    FILTER STATES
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


      {/* ===================================
          HEADER
      ==================================== */}

      <div className="all-readings-header">

        <div className="all-readings-title">

          <button
            type="button"
            className="all-readings-back"
            onClick={() =>
              navigate(`${basePath}/dashboard`)
            }
          >
            <ArrowLeft size={17} />
          </button>


          <div>

            <h1>
              All Readings
            </h1>

            <p>
              View recorded readings for
              a selected device and date.
            </p>

          </div>

        </div>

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



        {/* RECORD COUNT */}

        <div className="all-readings-count">

          <small>
            Total Readings
          </small>

          <strong>
            {dailyReadings.length}
          </strong>

        </div>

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
            {dailyReadings.length}
            {" "}records
          </span>

        </div>



        <div className="all-readings-list">


          {dailyReadings.map(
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

          {dailyReadings.length === 0 && (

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