import { Cpu, MapPin, Wifi, WifiOff, Map, Pencil } from "lucide-react";

import Drawer from "../widgets/DrawerPanel";

import type { Device } from "../../services/device.service";

type DeviceDetailsProps = {
  device: Device;
  isAdmin: boolean;
  onClose: () => void;
  onViewMap: () => void;
  onEdit: () => void;
};

function DeviceDetails({
  device,
  isAdmin,
  onClose,
  onViewMap,
  onEdit,
}: DeviceDetailsProps) {
  const isActive = device.status === "active";

  const statusText =
    device.status.charAt(0).toUpperCase() + device.status.slice(1);

  return (
    <Drawer
      isOpen={true}
      onClose={onClose}
      title="Device Details"
      description="Selected device information"
      widthClassName="
        max-w-[430px]
      "
      footer={
        isAdmin ? (
          /* =====================================
              ADMIN FOOTER
          ====================================== */

          <div
            className="
              grid
              w-full
              grid-cols-2
              gap-2
            "
          >
            {/* EDIT DEVICE */}

            <button
              type="button"
              onClick={onEdit}
              className="
                flex
                h-[42px]
                w-full

                cursor-pointer

                items-center
                justify-center
                gap-[7px]

                rounded-lg

                border
                border-[#d0d5dd]

                bg-white

                px-4

                text-[13px]
                font-semibold
                text-[#344054]

                transition-colors
                duration-200

                hover:bg-[#f8fafc]
              "
            >
              <Pencil size={16} />
              Edit Device
            </button>

            {/* VIEW ON MAP */}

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
              onClick={onViewMap}
            >
              <Map size={17} />
              View on Map
            </button>
          </div>
        ) : (
          /* =====================================
              USER FOOTER
          ====================================== */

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
            onClick={onViewMap}
          >
            <Map size={17} />
            View on Map
          </button>
        )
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
        <Cpu size={55} />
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
            isActive
              ? "text-green-600"
              : device.status === "maintenance"
                ? "text-amber-600"
                : "text-red-500"
          }
        `}
      >
        {isActive ? <Wifi size={15} /> : <WifiOff size={15} />}

        {statusText}
      </div>

      {/* =====================================
          DEVICE LABEL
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
          {device.deviceCode}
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
        {/* DEVICE CODE */}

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
            Device Code
          </span>

          <strong
            className="
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {device.deviceCode}
          </strong>
        </div>

        {/* OIZOM DEVICE ID */}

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
              text-right
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {device.oizomDeviceId ?? "Not available"}
          </strong>
        </div>

        {/* DEVICE TYPE */}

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
            Device Type
          </span>

          <strong
            className="
              text-right
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {device.deviceType ?? "Not available"}
          </strong>
        </div>

        {/* DEVICE LABEL */}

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
            Device Label
          </span>

          <strong
            className="
              max-w-[230px]

              text-right
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {device.name}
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
            <MapPin size={15} />
            Location
          </span>

          <strong
            className="
              max-w-[230px]

              text-right
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {device.location ?? "Not available"}
          </strong>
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
            {device.latitude ?? "Not available"}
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
            {device.longitude ?? "Not available"}
          </strong>
        </div>

        {/* CREATED AT */}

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
            Created At
          </span>

          <strong
            className="
              text-right
              text-[13px]
              font-semibold
              text-[#344054]
            "
          >
            {new Date(device.createdAt).toLocaleString()}
          </strong>
        </div>
      </div>
    </Drawer>
  );
}

export default DeviceDetails;
