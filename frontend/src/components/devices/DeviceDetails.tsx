import {
  Cpu,
  MapPin,
  BatteryMedium,
  Wifi,
  WifiOff,
  Map,
} from "lucide-react"

import Drawer
  from "../widgets/DrawerPanel"

import type {
  DeviceData,
} from "../../types/device"


type DeviceDetailsProps = {

  device:
    DeviceData

  onClose:
    () => void

  onViewMap:
    () => void

}


function DeviceDetails({
  device,
  onClose,
  onViewMap,
}: DeviceDetailsProps) {


  /*Note:
    BACKEND / API LATER....

    Devices.tsx may receive/fetch the
    device data and pass the selected
    device 

    change this component if:

    - API fields are displayed differently
    - new device information is added
    - battery/status presentation changes
  */


  const isOnline =
    device.status === "Online"



  return (

    <Drawer

      isOpen={true}

      onClose={
        onClose
      }

      title="Device Details"

      description="Selected device information"

      widthClassName="
        max-w-[430px]
      "


      footer={

        <button
          type="button"

          className="
            flex
            h-[42px]
            w-full

            cursor-pointer

            items-center
            justify-center
            gap-[7px]

            rounded-lg

            border-0

            bg-[#183b70]

            px-4

            text-[13px]
            font-semibold
            text-white

            transition-colors
            duration-200

            hover:bg-[#122f5b]
          "

          onClick={
            onViewMap
          }
        >

          <Map
            size={17}
          />

          View on Map

        </button>

      }

    >


      {/* =====================================
          DEVICE IMAGE
      ====================================== */}

      <div
        className="
          flex
          h-[140px]
          w-full

          items-center
          justify-center

          rounded-[10px]

          bg-[#eef1f6]

          text-[#667085]
        "
      >

        <Cpu
          size={55}
        />

      </div>



      {/* =====================================
          STATUS
      ====================================== */}

      <div
        className={`
          mt-2

          flex
          items-center
          justify-end
          gap-[5px]

          text-xs
          font-semibold

          ${
            isOnline
              ? "text-green-600"
              : "text-red-500"
          }
        `}
      >

        {
          isOnline

            ? (
              <Wifi
                size={15}
              />
            )

            : (
              <WifiOff
                size={15}
              />
            )
        }

        {device.status}

      </div>



      {/* =====================================
          DEVICE NAME
      ====================================== */}

      <div
        className="
          mt-4

          border-b
          border-[#edf0f5]

          pb-[14px]
        "
      >

        <h3
          className="
            m-0

            text-[17px]
            font-semibold
            text-[#344054]
          "
        >
          {device.name}
        </h3>


        <span
          className="
            mt-1
            block

            text-xs
            text-[#98a2b3]
          "
        >
          {device.deviceType}
        </span>

      </div>



      {/* =====================================
          DEVICE INFORMATION
      ====================================== */}

      <div
        className="
          flex
          flex-col
        "
      >


        {/* DEVICE ID */}

        <div
          className="
            flex
            min-h-12

            items-center
            justify-between
            gap-[15px]

            border-b
            border-[#f1f3f6]
          "
        >

          <span
            className="
              text-xs
              text-[#667085]
            "
          >
            Device ID
          </span>


          <strong
            className="
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {device.id}
          </strong>

        </div>



        {/* LOCATION */}

        <div
          className="
            flex
            min-h-12

            items-center
            justify-between
            gap-[15px]

            border-b
            border-[#f1f3f6]
          "
        >

          <span
            className="
              flex
              items-center
              gap-[7px]

              text-xs
              text-[#667085]
            "
          >

            <MapPin
              size={15}
            />

            Location

          </span>


          <strong
            className="
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {device.location}
          </strong>

        </div>



        {/* BATTERY */}

        <div
          className="
            flex
            min-h-12

            items-center
            justify-between
            gap-[15px]

            border-b
            border-[#f1f3f6]
          "
        >

          <span
            className="
              flex
              items-center
              gap-[7px]

              text-xs
              text-[#667085]
            "
          >

            <BatteryMedium
              size={16}
            />

            Battery

          </span>



          <div
            className="
              flex
              items-center
              gap-[7px]
            "
          >

            <strong
              className="
                text-[13px]
                font-semibold
                text-green-600
              "
            >
              {device.battery}%
            </strong>



            {/* BATTERY BAR */}

            <div
              className="
                h-1.5
                w-[60px]

                overflow-hidden

                rounded-full

                bg-[#e5e7eb]
              "
            >

              <div
                className="
                  h-full

                  rounded-full

                  bg-green-500
                "

                /*
                  Dynamic value.

                 device data received from mock data now and
                 later from the backend/API.
                */

                style={{
                  width:
                    `${device.battery}%`,
                }}
              />

            </div>


          </div>


        </div>



        {/* LATITUDE */}

        <div
          className="
            flex
            min-h-12

            items-center
            justify-between
            gap-[15px]

            border-b
            border-[#f1f3f6]
          "
        >

          <span
            className="
              text-xs
              text-[#667085]
            "
          >
            Latitude
          </span>


          <strong
            className="
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {device.latitude}
          </strong>

        </div>



        {/* LONGITUDE */}

        <div
          className="
            flex
            min-h-12

            items-center
            justify-between
            gap-[15px]

            border-b
            border-[#f1f3f6]
          "
        >

          <span
            className="
              text-xs
              text-[#667085]
            "
          >
            Longitude
          </span>


          <strong
            className="
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {device.longitude}
          </strong>

        </div>


      </div>


    </Drawer>

  )
}


export default DeviceDetails