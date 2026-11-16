import {useMemo, useState,} from "react"
import {useNavigate, useSearchParams, useLocation} from "react-router-dom"
import {ArrowLeft, Download,} from "lucide-react"
import {mockDashboardReadings,} from "../../data/mockDashboard"
import {devices,} from "../../data/mockDevices"
 
import ReadingRow from "../../components/readings/ReadingRow"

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


  return (

    <div className="min-h-screen w-full box-border bg-[#f6f8fc] px-7 py-6 max-[650px]:p-[18px]">


    {/* BACK TO DASHBOARD */}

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

      <section className="mb-4 flex items-end gap-4 rounded-[10px] border border-[#edf0f5] bg-white
        px-4
        py-[14px]

        shadow-[0_2px_8px_rgba(15,23,42,0.04)]

        max-[850px]:flex-wrap

        max-[650px]:flex-col
        max-[650px]:items-stretch">


        {/* DEVICE */}

        <div className="flex flex-col gap-[5px]">

          <label className="text-xs font-semibold text-[#475467]">
            Device
          </label>

          <select className="h-[42px] min-w-[180px] box-border rounded-lg border
              border-[#d9dee8]
              bg-white

              px-[13px]

              text-[13px]
              text-[#344054]

              outline-none

              focus:border-blue-600
              focus:ring-[3px]
              focus:ring-blue-600/10

              max-[650px]:w-full
            "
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

        <div className="flex flex-col gap-[5px]">

          <label className="text-xs font-semibold text-[#475467]">
            Date
          </label>

          <input
            type="date"
            className="h-[42px] min-w-[160px] box-border rounded-lg border border-[#d9dee8] bg-white

              px-[13px]

              text-[13px]
              text-[#344054]

              outline-none

              focus:border-blue-600
              focus:ring-[3px]
              focus:ring-blue-600/10

              max-[650px]:w-full
            "

            value={selectedDate}

            onChange={(e) =>
              setSelectedDate(
                e.target.value
              )
            }
          />

        </div>

        {/* INTERVAL */}

        <div className="flex flex-col gap-[5px]">

          <label className="text-xs font-semibold text-[#475467]">
            Reading Frequency
          </label>

          <select className="h-[42px] min-w-[180px] box-border rounded-lg border border-[#d9dee8]
            bg-white
            px-[13px]

            text-[13px]
            text-[#344054]
            outline-none

            focus:border-blue-600
            focus:ring-[3px]
            focus:ring-blue-600/10

            max-[650px]:w-full"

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

        <div className="ml-auto flex flex-col gap-[3px] rounded-lg border border-[#edf0f5] bg-slate-50
        px-[14px]
        py-[7px]

        max-[850px]:ml-0

        max-[650px]:w-full
        max-[650px]:box-border">

          <small className="text-[11px] text-[#98a2b3]">
            Total Readings
          </small>

          <strong className="text-lg font-bold text-[#183b70]">
            {intervalReadings.length}
          </strong>

        </div>

        {/* EXPORT CSV */}

        <button
          type="button"
          className="flex h-[42px] cursor-pointer items-center justify-center gap-[7px] rounded-lg border
            border-[#183b70]
            bg-[#183b70]

            px-[15px]

            text-xs
            font-semibold
            text-white

            transition-colors
            duration-200

            hover:border-[#102f5c]
            hover:bg-[#102f5c]

            disabled:cursor-not-allowed
            disabled:border-[#e5e7eb]
            disabled:bg-[#e5e7eb]
            disabled:text-[#98a2b3]"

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

      <section className="rounded-[10px] border border-[#edf0f5] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">


        <div className="mb-[14px] flex items-center justify-between">

          <div>

            <h2 className="m-0 text-base font-semibold text-[#344054]">
              Readings
            </h2>

            <p className="mt-1 mb-0 text-xs leading-5 text-[#98a2b3]">
              {selectedDate}
            </p>

          </div>


          <span className="rounded-full bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium text-[#667085]">
            {intervalReadings.length}
            {" "}records
          </span>

        </div>



        <div className="flex flex-col gap-[7px]">


          {intervalReadings.map(
            (reading) => (

              <ReadingRow
                key={reading.id}

                reading={reading}

                variant="full"

                showDetailsButton

                onViewDetails={() =>
                  navigate(
                    `${basePath}/dashboard/readings/${reading.id}`
                  )
                }
              />

            )
          )}



          {/* EMPTY */}

          {intervalReadings.length === 0 && (

            <div className="flex min-h-[160px] items-center justify-center text-center text-[11px] text-[#98a2b3]">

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