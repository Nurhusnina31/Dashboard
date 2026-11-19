import {
  useState,
} from "react"

import {
  useNavigate,
  useLocation,
} from "react-router-dom"

import {
  Cpu,
} from "lucide-react"


import {
  devices,
} from "../../data/mockDevices"


import DeviceListItem
  from "../../components/devices/DeviceListItem"

import DeviceDetails
  from "../../components/devices/DeviceDetails"

import SearchInput
  from "../../components/widgets/filters/SearchInput"

import SelectFilter
  from "../../components/widgets/filters/SelectFilter"



{/*BACKEND / API LATER
  CURRENT:
  Device data comes directly from mockDevices.ts*/}


function Devices() {


  {/*Routing - UI/ Routing Logic only*/}

  const location =
    useLocation()


  const navigate =
    useNavigate()


  const basePath =
    location.pathname.startsWith(
      "/admin"
    )

      ? "/admin"

      : "/user"



  {/*Filter State*/}

  const [
    search,
    setSearch,
  ] =
    useState("")


  const [
    deviceType,
    setDeviceType,
  ] =
    useState("All")



  {/*Selected Device*/}

  const [
    selectedDeviceId,
    setSelectedDeviceId,
  ] =
    useState<string | null>(
      null
    )



  {/*Filter Devices - BACKEND / API LATER
    CURRENT:
    Filtering is done entirely in the
    frontend using the mock device array.*/}

  const filteredDevices =
    devices.filter(
      (device) => {

        const searchText =
          search
            .trim()
            .toLowerCase()


        const matchesSearch =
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


        const matchesType =
          deviceType === "All" ||

          device.deviceType ===
            deviceType


        return (
          matchesSearch &&
          matchesType
        )

      }
    )



  {/*Find Selected Devices*/}

  const selectedDevice =
    selectedDeviceId === null

      ? null

      : devices.find(
          (device) =>
            device.id ===
            selectedDeviceId
        ) ?? null



  return (

    <div
      className="
        min-h-screen
        w-full
        box-border

        bg-[#f6f8fc]

        px-7
        py-6

        max-[750px]:p-[18px]
      "
    >


      {/* Filter area*/}

      <div
        className="
          mb-4

          flex
          items-center
          justify-between

          gap-[15px]

          max-[750px]:flex-col
          max-[750px]:items-stretch
        "
      >


        {/*Device Type Filter - BACKEND / API LATER*/}

        <SelectFilter
          value={
            deviceType
          }

          onChange={
            setDeviceType
          }

          options={[
            {
              value: "All",
              label: "All Device Types",
            },
            {
              value: "Polludrone",
              label: "Polludrone",
            },
          ]}

          size="lg"

          ariaLabel="Filter by device type"

          className="
            min-w-[170px]

            max-[750px]:w-full
          "
        />



        {/* Search State - BACKEND / API LATER */}

        <SearchInput
          value={
            search
          }

          onChange={
            setSearch
          }

          placeholder="Search devices..."

          size="lg"

          className="
            w-[280px]

            max-[750px]:w-full
          "
        />


      </div>



      {/* Device List*/}

      <section
        className="
          w-full
        "
      >

        <div
          className="
            rounded-xl

            border
            border-[#edf0f5]

            bg-white

            p-5

            shadow-[0_2px_8px_rgba(15,23,42,0.04)]
          "
        >


          {/* List Header */}

          <div
            className="
              mb-4
            "
          >

            <h2
              className="
                m-0

                text-[17px]
                font-semibold
                text-[#344054]
              "
            >
              Device List
            </h2>


            <p
              className="
                mt-1
                mb-0

                text-[11px]
                text-[#98a2b3]
              "
            >

              {
                filteredDevices.length
              }{" "}

              devices

            </p>

          </div>



          {/* Device Rows */}

          <div
            className="
              flex
              flex-col
              gap-2.5
            "
          >

            {
              filteredDevices.length > 0

                ? (

                  filteredDevices.map(
                    (device) => (

                      <DeviceListItem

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

                        onClick={() =>
                          setSelectedDeviceId(
                            device.id
                          )
                        }

                      />

                    )
                  )

                )

                : (

                  /* No Devices*/

                  <div
                    className="
                      flex
                      min-h-[180px]
                      flex-col

                      items-center
                      justify-center

                      text-[#98a2b3]
                    "
                  >

                    <Cpu
                      size={30}
                    />


                    <p
                      className="
                        mt-2
                        mb-0

                        text-xs
                      "
                    >
                      No devices found
                    </p>

                  </div>

                )
            }

          </div>


        </div>



        {/*Device Details- BACKEND / API LATER
            CURRENT:
            DeviceDetails receives the selected mock device. */}

        {
          selectedDevice && (

            <DeviceDetails

              device={
                selectedDevice
              }

              onClose={() =>
                setSelectedDeviceId(
                  null
                )
              }


              /*View Device on Map*/

              onViewMap={() =>
                navigate(
                  `${basePath}/overview?device=${selectedDevice.id}`
                )
              }

            />

          )
        }


      </section>


    </div>

  )

}


export default Devices