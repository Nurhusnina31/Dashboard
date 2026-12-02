import { Cpu, ChevronRight } from "lucide-react";

import type { Device } from "../../services/device.service";

type DeviceListItemProps = {
  device: Device;

  selected: boolean;

  onClick: () => void;
};

function DeviceListItem({ device, selected, onClick }: DeviceListItemProps) {
  const isActive = device.status === "active";

  const isMaintenance = device.status === "maintenance";

  const statusText =
    device.status.charAt(0).toUpperCase() + device.status.slice(1);

  return (
    <button
      type="button"
      className={`
        grid
        w-full

        cursor-pointer

        grid-cols-[68px_1fr_22px]
        items-center
        gap-3

        rounded-[10px]

        border

        p-2.5

        text-left

        transition-all
        duration-200

        max-[550px]:grid-cols-[55px_1fr_18px]

        ${
          selected
            ? `
                border-[#7594c7]
                bg-[#f4f7fd]

                shadow-[0_2px_7px_rgba(30,64,175,0.07)]
              `
            : `
                border-[#e5e7eb]
                bg-white

                hover:border-[#b8c8e5]
                hover:bg-[#f9fbff]
              `
        }
      `}
      onClick={onClick}
    >
      {/* =====================================
          DEVICE ICON
      ====================================== */}

      <div
        className="
          flex
          h-[62px]
          w-[62px]

          items-center
          justify-center

          rounded-[9px]

          bg-[#eef1f6]

          text-[#667085]

          max-[550px]:h-[52px]
          max-[550px]:w-[52px]
        "
      >
        <Cpu size={28} />
      </div>

      {/* =====================================
          DEVICE INFORMATION
      ====================================== */}

      <div
        className="
          min-w-0
        "
      >
        {/* STATUS */}

        <div
          className={`
            mb-[7px]

            flex
            items-center
            gap-[5px]

            text-[11px]
            font-semibold

            ${
              isActive
                ? "text-green-600"
                : isMaintenance
                  ? "text-amber-600"
                  : "text-red-500"
            }
          `}
        >
          <span
            className={`
              h-1.5
              w-1.5

              rounded-full

              ${
                isActive
                  ? "bg-green-500"
                  : isMaintenance
                    ? "bg-amber-500"
                    : "bg-red-500"
              }
            `}
          />

          {statusText}
        </div>

        {/* =====================================
            DEVICE DETAILS
        ====================================== */}

        <div
          className="
            grid
            grid-cols-4
            gap-4

            max-[900px]:grid-cols-2

            max-[550px]:grid-cols-1
          "
        >
          {/* DEVICE ID */}

          <div
            className="
              flex
              min-w-0
              flex-col
            "
          >
            <small
              className="
                mb-[3px]

                text-[11px]
                text-[#98a2b3]
              "
            >
              Device ID
            </small>

            <strong
              className="
                overflow-hidden

                text-[13px]
                font-semibold
                text-[#344054]

                text-ellipsis
                whitespace-nowrap
              "
            >
              {device.oizomDeviceId ?? "Not available"}
            </strong>
          </div>

          {/* DEVICE TYPE */}

          <div
            className="
              flex
              min-w-0
              flex-col
            "
          >
            <small
              className="
                mb-[3px]

                text-[11px]
                text-[#98a2b3]
              "
            >
              Device Type
            </small>

            <strong
              className="
                overflow-hidden

                text-[13px]
                font-semibold
                text-[#344054]

                text-ellipsis
                whitespace-nowrap
              "
            >
              {device.deviceType ?? "Not available"}
            </strong>
          </div>

          {/* DEVICE LABEL */}

          <div
            className="
              flex
              min-w-0
              flex-col
            "
          >
            <small
              className="
                mb-[3px]

                text-[11px]
                text-[#98a2b3]
              "
            >
              Device Label
            </small>

            <strong
              className="
                overflow-hidden

                text-[13px]
                font-semibold
                text-[#344054]

                text-ellipsis
                whitespace-nowrap
              "
            >
              {device.name}
            </strong>
          </div>

          {/* LOCATION */}

          <div
            className="
              flex
              min-w-0
              flex-col
            "
          >
            <small
              className="
                mb-[3px]

                text-[11px]
                text-[#98a2b3]
              "
            >
              Location
            </small>

            <strong
              className="
                overflow-hidden

                text-[13px]
                font-semibold
                text-[#344054]

                text-ellipsis
                whitespace-nowrap
              "
            >
              {device.location ?? "Not available"}
            </strong>
          </div>
        </div>
      </div>

      {/* =====================================
          ARROW
      ====================================== */}

      <ChevronRight
        size={20}
        className="
          text-[#98a2b3]
        "
      />
    </button>
  );
}

export default DeviceListItem;
