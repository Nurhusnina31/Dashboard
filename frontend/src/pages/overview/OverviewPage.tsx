import {
  useState,
} from "react"

import {
  useSearchParams,
} from "react-router-dom"

import {
  Bell,
  RadioTower,
  MonitorCheck,
  TriangleAlert,
  MapPin,
  X,
} from "lucide-react"

import {
  devices,
} from "../../data/mockDevices"

import SummaryCard
  from "../../components/overview/SummaryCard"

import MapDeviceMarker
  from "../../components/overview/MapDeviceMarker"

import SearchInput
  from "../../components/widgets/filters/SearchInput"

import SelectFilter
  from "../../components/widgets/filters/SelectFilter"


function Overview() {


  {/*URL Parameter: /overview?device=PD001 - backend later*/}

  const [
    searchParams,
    setSearchParams,
  ] =
    useSearchParams()



  const selectedDeviceId =
    searchParams.get(
      "device"
    )


  /*Search -BACKEND / API LATER
    CURRENT:
    Filters mock devices shown on map.*/
  const [
    search,
    setSearch,
  ] =
    useState("")



  {/*Device Filter*/}

  const [
    deviceFilter,
    setDeviceFilter,
  ] =
    useState("All")



  /*Selected Device- BACKEND / API LATER*/

  const selectedDevice =
    devices.find(
      (device) =>
        device.id ===
        selectedDeviceId
    )



  {/*Filter Devices- The devices are used for markers
    shown on the temporary map.*/}

  const visibleDevices =
    devices.filter(
      (device) => {

        const searchText =
          search
            .trim()
            .toLowerCase()


        const matchesSearch =
          searchText === "" ||

          device.id
            .toLowerCase()
            .includes(
              searchText
            ) ||

          device.name
            .toLowerCase()
            .includes(
              searchText
            ) ||

          device.location
            .toLowerCase()
            .includes(
              searchText
            )


        const matchesDevice =
          deviceFilter === "All" ||
          device.id ===
            deviceFilter


        return (
          matchesSearch &&
          matchesDevice
        )

      }
    )



  /*Device summary - BACKEND / API LATER */

  const totalDevices =
    devices.length


  const activeDevices =
    devices.filter(
      (device) =>
        device.status ===
        "Online"
    ).length



  {/*Temporary alert count - BACKEND / API LATER*/}

  const activeAlerts =
    1


  const recentAlerts =
    2



  {/*Clear Selected Devices*/}

  const clearSelectedDevice = () => {

    const newParams =
      new URLSearchParams(
        searchParams
      )


    newParams.delete(
      "device"
    )


    setSearchParams(
      newParams,
      {
        replace: true,
      }
    )

  }



  {/*Select Device on Map*/}

  const selectDevice = (
    deviceId: string
  ) => {

    const newParams =
      new URLSearchParams(
        searchParams
      )


    newParams.set(
      "device",
      deviceId
    )


    setSearchParams(
      newParams,
      {
        replace: true,
      }
    )

  }



  {/*Device Filter Change*/}

  const handleDeviceFilterChange = (
    value: string
  ) => {

    setDeviceFilter(
      value
    )


    if (
      value !== "All"
    ) {

      selectDevice(
        value
      )

    }

  }



  /*Temporary marker position- BACKEND / REAL MAP LATER*/

  const markerPositions = [

    `
      top-[23%]
      left-[40%]

      max-[650px]:left-[32%]
    `,

    `
      bottom-[25%]
      left-[22%]

      max-[650px]:left-[10%]
    `,

    `
      right-[18%]
      bottom-[28%]

      max-[650px]:right-[8%]
    `,

  ]



  return (

    <div
      className="
        min-h-screen
        w-full

        box-border

        bg-[#f6f8fc]

        px-7
        py-6

        max-[650px]:p-[18px]
      "
    >


      {/* Overview Control*/}

      <div
        className="
          mb-[26px]

          flex
          items-center
          justify-between

          gap-5

          max-[800px]:flex-col
          max-[800px]:items-stretch
        "
      >


        {/*Search part*/}

        <SearchInput

          value={
            search
          }

          onChange={
            setSearch
          }

          placeholder="Search devices or sites..."

          size="lg"

          className="
            max-w-[620px]
            flex-1

            max-[800px]:max-w-none
          "

        />



        {/* Device Filter*/}

        <div
          className="
            flex
            items-center
            gap-3

            max-[800px]:flex-wrap
          "
        >

          {/*BACKEND / API LATER:*/}

          <SelectFilter

            value={
              deviceFilter
            }

            onChange={
              handleDeviceFilterChange
            }

            options={[
              {
                value: "All",
                label: "All Devices",
              },

              ...devices.map(
                (device) => ({
                  value:
                    device.id,

                  label:
                    device.name,
                })
              ),
            ]}

            size="lg"

            ariaLabel="Filter by device"

            className="
              min-w-[145px]

              max-[650px]:w-full
            "

          />

        </div>


      </div>



      {/* Summary Card*/}

      <section
        className="
          mb-[18px]

          grid
          grid-cols-4

          gap-4

          max-[1100px]:grid-cols-2

          max-[650px]:grid-cols-1
        "
      >


        <SummaryCard

          title="Total Devices"

          value={
            totalDevices
          }

          description="All registered devices"

          icon={
            RadioTower
          }

          variant="blue"

        />



        <SummaryCard

          title="Active Devices"

          value={
            activeDevices
          }

          description="All systems operational"

          icon={
            MonitorCheck
          }

          variant="green"

          showStatusDot

        />



        <SummaryCard

          title="Alerts"

          value={
            activeAlerts
          }

          description="Requires attention"

          icon={
            TriangleAlert
          }

          variant="red"

        />



        <SummaryCard

          title="Recent Alerts"

          value={
            recentAlerts
          }

          description="In the last 7 days"

          icon={
            Bell
          }

          variant="violet"

        />


      </section>



      {/* Map*/}

      <section
        className="
          w-full
        "
      >

        <div
          className="
            w-full

            rounded-xl

            border
            border-[#edf0f5]

            bg-white

            p-4

            shadow-[0_2px_8px_rgba(15,23,42,0.04)]
          "
        >


          {/*Map Header */}

          <div
            className="
              mb-[14px]

              flex
              items-center
              justify-between

              gap-3

              max-[500px]:items-start
            "
          >

            <div
              className="
                flex
                items-center

                gap-2.5
              "
            >

              <div
                className="
                  flex
                  h-9
                  w-9
                  shrink-0

                  items-center
                  justify-center

                  rounded-[9px]

                  bg-blue-50
                  text-blue-600
                "
              >

                <MapPin
                  size={20}
                />

              </div>


              <div>

                <h3
                  className="
                    m-0

                    text-[15px]
                    font-semibold
                    text-[#344054]
                  "
                >
                  Map View
                </h3>


                <p
                  className="
                    mt-[3px]
                    mb-0

                    text-[11px]
                    text-[#98a2b3]
                  "
                >
                  Live Sensor Data Overview
                </p>

              </div>

            </div>



            {/* Real time badge */}

            <div
              className="
                flex
                shrink-0

                items-center
                gap-1.5

                rounded-lg

                bg-green-50

                px-[11px]
                py-[7px]

                text-[11px]
                font-medium
                text-green-600
              "
            >

              <span
                className="
                  h-[7px]
                  w-[7px]

                  rounded-full

                  bg-green-600
                "
              />

              Real-Time

            </div>

          </div>



          {/*Selected Device Information*/}

          {
            selectedDevice && (

              <div
                className="
                  mb-3

                  flex
                  items-center
                  justify-between

                  gap-3

                  rounded-lg

                  border
                  border-blue-200

                  bg-blue-50

                  px-3
                  py-2.5

                  text-xs
                  text-slate-600

                  max-[600px]:items-start
                "
              >

                <div
                  className="
                    flex
                    min-w-0

                    flex-wrap
                    items-center

                    gap-x-3
                    gap-y-1
                  "
                >

                  <strong
                    className="
                      text-blue-700
                    "
                  >
                    {selectedDevice.name}
                  </strong>


                  <span
                    className="
                      text-slate-500
                    "
                  >

                    {selectedDevice.id}

                    {" • "}

                    {selectedDevice.location}

                  </span>


                  <span
                    className={
                      selectedDevice.status ===
                      "Online"

                        ? `
                            font-medium
                            text-green-600
                          `

                        : `
                            font-medium
                            text-red-500
                          `
                    }
                  >

                    {selectedDevice.status}

                  </span>

                </div>



                <button
                  type="button"

                  title="Clear selected device"

                  aria-label="Clear selected device"

                  onClick={
                    clearSelectedDevice
                  }

                  className="
                    flex
                    h-[30px]
                    w-[30px]
                    shrink-0

                    cursor-pointer

                    items-center
                    justify-center

                    rounded-md

                    border-0

                    bg-transparent

                    text-slate-500

                    transition-colors
                    duration-200

                    hover:bg-blue-100
                    hover:text-blue-800
                  "
                >

                  <X
                    size={17}
                  />

                </button>

              </div>

            )
          }



          {/* Temporary map- BACKEND / REAL MAP LATER*/}

          <div
            className="
              relative

              flex
              h-[500px]

              items-center
              justify-center

              overflow-hidden

              rounded-[10px]

              bg-gradient-to-br
              from-slate-100
              to-slate-200

              max-[900px]:h-[420px]

              max-[650px]:h-[320px]
            "
          >

            <p
              className="
                text-[26px]
                font-medium
                text-slate-400
              "
            >
              Map
            </p>



            {/* Device marker */}

            {
              visibleDevices.map(
                (
                  device,
                  index
                ) => {


                  {/*BACKEND / REAL MAP LATER*/}

                  const position =
                    markerPositions[
                      index %
                      markerPositions.length
                    ]


                  return (

                    <MapDeviceMarker

                      key={
                        device.id
                      }

                      device={
                        device
                      }

                      selected={
                        selectedDeviceId ===
                        device.id
                      }

                      positionClassName={
                        position
                      }

                      onClick={() =>
                        selectDevice(
                          device.id
                        )
                      }

                    />

                  )

                }
              )
            }



            {/* Search empty state */}

            {
              visibleDevices.length === 0 && (

                <div
                  className="
                    absolute

                    bottom-6
                    left-1/2

                    -translate-x-1/2

                    rounded-lg

                    border
                    border-slate-200

                    bg-white

                    px-4
                    py-2

                    text-xs
                    text-slate-500

                    shadow-sm
                  "
                >
                  No matching devices found.
                </div>

              )
            }


          </div>


        </div>

      </section>


    </div>

  )
}


export default Overview