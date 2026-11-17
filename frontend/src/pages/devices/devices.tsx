import {
  useState,
} from "react"

import {
  useNavigate,
  useLocation,
} from "react-router-dom"

import {
  Search,
  Cpu,
} from "lucide-react"



import {
  devices,
} from "../../data/mockDevices"


import DeviceListItem
  from "../../components/devices/DeviceListItem"

import DeviceDetails
  from "../../components/devices/DeviceDetails"



function Devices() {


  /*
    =====================================
    ROUTING
    =====================================
  */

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



  /*
    =====================================
    FILTER STATE
    =====================================
  */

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



  /*
    =====================================
    SELECTED DEVICE
    =====================================
  */

  const [
    selectedDeviceId,
    setSelectedDeviceId,
  ] =
    useState<string | null>(
      null
    )



  /*
    =====================================
    BACKEND / API LATER
    =====================================

    CURRENT:
    "devices" comes directly from
    mockDevices.ts.

    LATER:
    will be modify to get the device list
    from backend/service.

  */



  /*
    =====================================
    FILTER DEVICES
    =====================================
  */
  //will be modified when connect with backend....
  const filteredDevices =
    devices.filter(
      (device) => {

        const searchText =
          search.toLowerCase()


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



  /*
    =====================================
    FIND SELECTED DEVICE
    =====================================

    BACKEND / API LATER:

    Currently the selected device
    from the already-loaded mock array.

  */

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


      {/* =====================================
          FILTER AREA
      ====================================== */}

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


        {/* DEVICE TYPE */}

        <select
          value={
            deviceType
          }

          className="
            h-11
            min-w-[170px]

            cursor-pointer

            rounded-[9px]

            border
            border-[#e4e8ef]

            bg-white

            py-0
            pr-9
            pl-[14px]

            text-[13px]
            text-[#344054]

            outline-none

            transition-all
            duration-200

            focus:border-[#4169a5]
            focus:ring-[3px]
            focus:ring-[#4169a5]/10

            max-[750px]:w-full
          "

          onChange={(e) =>
            setDeviceType(
              e.target.value
            )
          }
        >

          <option value="All">
            All Device Types
          </option>

          <option value="Polludrone">
            Polludrone
          </option>

        </select>



        {/* SEARCH */}

        <div
          className="
            flex
            h-11
            w-[280px]

            items-center
            gap-[9px]

            rounded-[9px]

            border
            border-[#e4e8ef]

            bg-white

            px-[14px]

            text-[#98a2b3]

            transition-all
            duration-200

            focus-within:border-[#4169a5]
            focus-within:ring-[3px]
            focus-within:ring-[#4169a5]/10

            max-[750px]:w-full
          "
        >

          <Search
            size={18}

            className="
              shrink-0
            "
          />


          <input
            type="text"

            placeholder="Search devices..."

            value={
              search
            }

            className="
              w-full

              border-0
              bg-transparent

              text-[13px]
              text-[#344054]

              outline-none

              placeholder:text-[#98a2b3]
            "

            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>


      </div>



      {/* =====================================
          DEVICE LIST
      ====================================== */}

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


          {/* LIST HEADER */}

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



          {/* =====================================
              DEVICE ROWS
          ====================================== */}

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

                  /* =========================
                     NO DEVICES
                  ========================== */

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



        {/* =====================================
            DEVICE DETAILS
        ====================================== */}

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