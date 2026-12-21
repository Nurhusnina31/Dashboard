import type { Device } from "../../services/device.service";

type MapDeviceMarkerProps = {
  device: Pick<Device, "name" | "location" | "status">;

  /*true when this device is currently selected from:
        - Devices -> View on Map*/

  selected: boolean;

  /*Temporary Positioning - BACKEND / REAL MAP LATER*/

  positionClassName: string;

  onClick: () => void;
};

function MapDeviceMarker({
  device,
  selected,
  positionClassName,
  onClick,
}: MapDeviceMarkerProps) {
  /*Device Status - BACKEND / API LATER*/

  const isActive = device.status === "active";
  const location = device.location ?? "No location";

  return (
    <button
      type="button"
      onClick={onClick}
      title={`${device.name} - ${location}`}
      className={`
        absolute

        flex
        items-center

        gap-[7px]

        rounded-lg

        border

        bg-white

        px-[9px]
        py-[7px]

        text-left

        shadow-[0_3px_10px_rgba(0,0,0,0.08)]

        transition-all
        duration-200

        hover:-translate-y-0.5
        hover:shadow-[0_5px_15px_rgba(0,0,0,0.12)]


        ${
          selected
            ? `
                border-blue-500
                ring-4
                ring-blue-500/15

                scale-105

                z-20
              `
            : `
                border-slate-200

                z-10
              `
        }


        ${positionClassName}
      `}
    >
      {/* Online/Offline Dot */}

      <span
        className={`
          h-2.5
          w-2.5
          shrink-0

          rounded-full

          ${
            isActive
              ? `
                  bg-green-600

                  shadow-[0_0_0_4px_rgba(22,163,74,0.15)]
                `
              : `
                  bg-red-500

                  shadow-[0_0_0_4px_rgba(239,68,68,0.15)]
                `
          }
        `}
      />

      {/*Device Information*/}

      <div
        className="
          min-w-0
        "
      >
        <strong
          className="
            block

            max-w-[110px]

            truncate

            text-[10px]
            font-semibold

            text-[#344054]
          "
        >
          {device.name}
        </strong>

        <small
          className="
            mt-px
            block

            max-w-[110px]

            truncate

            text-[9px]
            text-[#98a2b3]
          "
        >
          {location}
        </small>
      </div>
    </button>
  );
}

export default MapDeviceMarker;
