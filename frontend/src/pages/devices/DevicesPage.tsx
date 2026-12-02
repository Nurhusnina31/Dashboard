import { useEffect, useState } from "react";

import { useNavigate, useLocation } from "react-router-dom";

import { Cpu } from "lucide-react";

import { getDevices, type Device } from "../../services/device.service";

import DeviceListItem from "../../components/devices/DeviceListItem";

import DeviceDetails from "../../components/devices/DeviceDetails";

import SelectFilter from "../../components/widgets/filters/SelectFilter";

import EditDeviceForm from "../../components/devices/EditDeviceForm";

function Devices() {
  /**
   * =====================================
   * ROUTING
   * =====================================
   */

  const location = useLocation();

  const navigate = useNavigate();

  const basePath = location.pathname.startsWith("/admin") ? "/admin" : "/user";

  const isAdmin = location.pathname.startsWith("/admin");

  /**
   * =====================================
   * DEVICE DATA FROM BACKEND
   * =====================================
   */

  const [devices, setDevices] = useState<Device[]>([]);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState("");

  /**
   * =====================================
   * DEVICE TYPE FILTER
   * =====================================
   */

  const [deviceType, setDeviceType] = useState("All");

  /**
   * =====================================
   * SELECTED DEVICE
   * =====================================
   */

  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);

  /**
   * =====================================
   * EDIT DEVICE STATE
   * =====================================
   */

  const [isEditing, setIsEditing] = useState(false);

  /**
   * =====================================
   * LOAD DEVICES FROM BACKEND
   * =====================================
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
           * Frontend pagination has not
           * been implemented yet.
           *
           * For now load up to
           * 100 devices.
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
   * =====================================
   * GET DEVICE TYPES FROM BACKEND DATA
   * =====================================
   */

  const deviceTypes = Array.from(
    new Set(
      devices
        .map((device) => device.deviceType)
        .filter((type): type is string => type !== null && type.trim() !== ""),
    ),
  );

  /**
   * =====================================
   * FILTER DEVICES BY DEVICE TYPE
   * =====================================
   */

  const filteredDevices = devices.filter((device) => {
    /**
     * If "All" is selected,
     * show every device.
     */
    if (deviceType === "All") {
      return true;
    }

    /**
     * Otherwise show devices
     * matching the selected type.
     */
    return device.deviceType?.toLowerCase() === deviceType.toLowerCase();
  });

  /**
   * =====================================
   * FIND SELECTED DEVICE
   * =====================================
   */

  const selectedDevice =
    selectedDeviceId === null
      ? null
      : (devices.find((device) => device.id === selectedDeviceId) ?? null);

  /**
   * =====================================
   * HANDLE UPDATED DEVICE
   * =====================================
   *
   * This runs after EditDeviceForm
   * successfully updates the device
   * through:
   *
   * PUT /api/devices/:id
   *
   * The backend returns the updated
   * device and replace the old
   * device inside React state.
   */

  const handleDeviceUpdated = (updatedDevice: Device) => {
    setDevices((currentDevices) =>
      currentDevices.map((device) =>
        device.id === updatedDevice.id ? updatedDevice : device,
      ),
    );

    /**
     * Close the edit form after
     * update succeeds.
     */
    setIsEditing(false);
  };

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
          justify-start

          max-[750px]:items-stretch
        "
      >
        {/* DEVICE TYPE FILTER */}

        <SelectFilter
          value={deviceType}
          onChange={setDeviceType}
          options={[
            {
              value: "All",
              label: "All Device Types",
            },

            ...deviceTypes.map((type) => ({
              value: type,
              label: type,
            })),
          ]}
          size="lg"
          ariaLabel="Filter by device type"
          className="
            min-w-[190px]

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
          {/* =====================================
              LIST HEADER
          ====================================== */}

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
              /**
               * LOADING
               */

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
              /**
               * DEVICES
               */

              filteredDevices.map((device) => (
                <DeviceListItem
                  key={device.id}
                  device={device}
                  selected={selectedDeviceId === device.id}
                  onClick={() => {
                    setSelectedDeviceId(device.id);

                    /**
                     * If another device
                     * is selected while
                     * editing, return to
                     * details mode.
                     */
                    setIsEditing(false);
                  }}
                />
              ))
            ) : (
              /**
               * NO DEVICES
               */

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
            DEVICE DETAILS / EDIT FORM
        ====================================== */}

        {selectedDevice &&
          (isEditing ? (
            /**
             * ADMIN EDIT FORM
             */
            <EditDeviceForm
              device={selectedDevice}
              onClose={() => setIsEditing(false)}
              onUpdated={handleDeviceUpdated}
            />
          ) : (
            /**
             * DEVICE DETAILS
             */
            <DeviceDetails
              device={selectedDevice}
              isAdmin={isAdmin}
              onClose={() => {
                setSelectedDeviceId(null);

                setIsEditing(false);
              }}
              onEdit={() => setIsEditing(true)}
              onViewMap={() =>
                navigate(`${basePath}/overview?device=${selectedDevice.id}`)
              }
            />
          ))}
      </section>
    </div>
  );
}

export default Devices;
