import { useEffect, useState } from "react";

import { useNavigate, useLocation } from "react-router-dom";

import { Cpu } from "lucide-react";

import { getDevices } from "../../services/device.service";

import type { DeviceData } from "../../types/device";

import DeviceListItem from "../../components/devices/DeviceListItem";

import DeviceDetails from "../../components/devices/DeviceDetails";

import SearchInput from "../../components/widgets/filters/SearchInput";

import SelectFilter from "../../components/widgets/filters/SelectFilter";

function Devices() {
  /**
   * Routing
   */

  const location = useLocation();

  const navigate = useNavigate();

  const basePath = location.pathname.startsWith("/admin") ? "/admin" : "/user";

  const isAdmin = location.pathname.startsWith("/admin");

  /**
   * Device data from backend
   */

  const [devices, setDevices] = useState<DeviceData[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState("");

  /**
   * Filter state
   */

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("All");

  /**
   * Selected device
   */

  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);

  /**
   * Load devices from backend
   *
   * GET /api/devices
   */

  useEffect(() => {
    const loadDevices = async () => {
      try {
        setIsLoading(true);

        setError("");

        const result = await getDevices({
          page: 1,

          /**
           * For now we do not have
           * frontend pagination.
           *
           * Load up to 100 devices.
           */
          limit: 100,
        });

        setDevices(result.devices);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Failed to load devices";

        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    loadDevices();
  }, []);

  /**
   * Filter devices
   *
   * For now filtering happens
   * in the frontend after data
   * has been received from backend.
   */

  const filteredDevices = devices.filter((device) => {
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      device.deviceCode.toLowerCase().includes(searchText) ||
      device.name.toLowerCase().includes(searchText) ||
      (device.location ?? "").toLowerCase().includes(searchText);

    const matchesStatus =
      status === "All" || device.status === status.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  /**
   * Find selected device
   */

  const selectedDevice =
    selectedDeviceId === null
      ? null
      : (devices.find((device) => device.id === selectedDeviceId) ?? null);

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
        {/* STATUS FILTER */}

        <SelectFilter
          value={status}
          onChange={setStatus}
          options={[
            {
              value: "All",
              label: "All Status",
            },
            {
              value: "Active",
              label: "Active",
            },
            {
              value: "Inactive",
              label: "Inactive",
            },
            {
              value: "Maintenance",
              label: "Maintenance",
            },
          ]}
          size="lg"
          ariaLabel="Filter by device status"
          className="
            min-w-[170px]

            max-[750px]:w-full
          "
        />

        {/* SEARCH */}

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search devices..."
          size="lg"
          className="
            w-[280px]

            max-[750px]:w-full
          "
        />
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
              {isAdmin ? "Device Management" : "Device List"}
            </h2>

            <p
              className="
                mt-1
                mb-0

                text-[11px]
                text-[#98a2b3]
              "
            >
              {isLoading
                ? "Loading devices..."
                : isAdmin
                  ? `${filteredDevices.length} devices available for management`
                  : `${filteredDevices.length} devices`}
            </p>
          </div>

          {/* =====================================
              ERROR STATE
          ====================================== */}

          {error && (
            <div
              className="
                  mb-4

                  rounded-lg

                  border
                  border-red-200

                  bg-red-50

                  px-4
                  py-3

                  text-sm
                  text-red-700
                "
            >
              {error}
            </div>
          )}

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
            {isLoading ? (
              <div
                className="
                    flex
                    min-h-[180px]

                    items-center
                    justify-center

                    text-xs
                    text-[#98a2b3]
                  "
              >
                Loading devices...
              </div>
            ) : filteredDevices.length > 0 ? (
              filteredDevices.map((device) => (
                <DeviceListItem
                  key={device.id}
                  device={device}
                  selected={selectedDeviceId === device.id}
                  onClick={() => setSelectedDeviceId(device.id)}
                />
              ))
            ) : (
              /* NO DEVICES */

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
                <Cpu size={30} />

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
            )}
          </div>
        </div>

        {/* =====================================
            DEVICE DETAILS
        ====================================== */}

        {selectedDevice && (
          <DeviceDetails
            device={selectedDevice}
            isAdmin={isAdmin}
            onClose={() => setSelectedDeviceId(null)}
            onViewMap={() =>
              navigate(`${basePath}/overview?device=${selectedDevice.id}`)
            }
          />
        )}
      </section>
    </div>
  );
}

export default Devices;
