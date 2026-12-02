import { useState, type FormEvent } from "react";

import { Save, X } from "lucide-react";

import Drawer from "../widgets/DrawerPanel";

import {
  updateDevice,
  type Device,
  type UpdateDeviceInput,
} from "../../services/device.service";

type EditDeviceFormProps = {
  device: Device;

  onClose: () => void;

  onUpdated: (device: Device) => void;
};

function EditDeviceForm({ device, onClose, onUpdated }: EditDeviceFormProps) {
  /**
   * =====================================
   * FORM STATE
   * =====================================
   */

  const [deviceType, setDeviceType] = useState(device.deviceType ?? "");

  const [name, setName] = useState(device.name);

  const [location, setLocation] = useState(device.location ?? "");

  const [latitude, setLatitude] = useState(device.latitude ?? "");

  const [longitude, setLongitude] = useState(device.longitude ?? "");

  const [status, setStatus] = useState(device.status);

  const [isSaving, setIsSaving] = useState(false);

  const [error, setError] = useState("");

  /**
   * =====================================
   * SUBMIT FORM
   * =====================================
   */

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSaving(true);

      setError("");

      /**
       * Convert form values to the
       * format expected by backend.
       */

      const updateData: UpdateDeviceInput = {
        deviceType: deviceType.trim() === "" ? null : deviceType.trim(),

        name: name.trim(),

        location: location.trim() === "" ? null : location.trim(),

        latitude: latitude.trim() === "" ? null : Number(latitude),

        longitude: longitude.trim() === "" ? null : Number(longitude),

        status,
      };

      const updatedDevice = await updateDevice(device.id, updateData);

      /**
       * Tell DevicesPage that the
       * update succeeded.
       */
      onUpdated(updatedDevice);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to update device";

      setError(message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Drawer
      isOpen={true}
      onClose={onClose}
      title="Edit Device"
      description="Update selected device information"
      widthClassName="
        max-w-[500px]
      "
      footer={
        <div
          className="
            grid
            w-full
            grid-cols-2
            gap-2
          "
        >
          {/* CANCEL */}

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
            onClick={onClose}
          >
            <X size={16} />
            Cancel
          </button>

          {/* SAVE */}

          <button
            type="submit"
            form="edit-device-form"
            disabled={isSaving}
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

              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            <Save size={16} />

            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      }
    >
      <form
        id="edit-device-form"
        onSubmit={handleSubmit}
        className="
          flex
          flex-col
          gap-4
        "
      >
        {/* ERROR */}

        {error && (
          <div
            className="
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

        {/* DEVICE CODE */}

        <div
          className="
            flex
            flex-col
            gap-1.5
          "
        >
          <label
            className="
              text-xs
              font-medium
              text-[#475467]
            "
          >
            Device Code
          </label>

          <input
            type="text"
            value={device.deviceCode}
            disabled
            className="
              h-[42px]

              rounded-lg

              border
              border-[#e4e7ec]

              bg-[#f8fafc]

              px-3

              text-[13px]
              text-[#98a2b3]

              outline-none

              cursor-not-allowed
            "
          />

          <span
            className="
              text-[11px]
              text-[#98a2b3]
            "
          >
            Device code cannot be changed.
          </span>
        </div>

        {/* OIZOM DEVICE ID */}

        <div
          className="
            flex
            flex-col
            gap-1.5
          "
        >
          <label
            className="
              text-xs
              font-medium
              text-[#475467]
            "
          >
            Device ID
          </label>

          <input
            type="text"
            value={device.oizomDeviceId ?? ""}
            disabled
            className="
              h-[42px]

              rounded-lg

              border
              border-[#d0d5dd]

              bg-white

              px-3

              text-[13px]
              text-[#344054]

              outline-none

              focus:border-[#7594c7]
              focus:ring-2
              focus:ring-[#7594c7]/20
            "
          />
        </div>

        {/* DEVICE TYPE */}

        <div
          className="
            flex
            flex-col
            gap-1.5
          "
        >
          <label
            className="
              text-xs
              font-medium
              text-[#475467]
            "
          >
            Device Type
          </label>

          <input
            type="text"
            value={deviceType}
            onChange={(event) => setDeviceType(event.target.value)}
            placeholder="Example: POLLUDRONE"
            className="
              h-[42px]

              rounded-lg

              border
              border-[#d0d5dd]

              bg-white

              px-3

              text-[13px]
              text-[#344054]

              outline-none

              focus:border-[#7594c7]
              focus:ring-2
              focus:ring-[#7594c7]/20
            "
          />
        </div>

        {/* DEVICE LABEL */}

        <div
          className="
            flex
            flex-col
            gap-1.5
          "
        >
          <label
            className="
              text-xs
              font-medium
              text-[#475467]
            "
          >
            Device Label
          </label>

          <input
            type="text"
            value={name}
            required
            onChange={(event) => setName(event.target.value)}
            className="
              h-[42px]

              rounded-lg

              border
              border-[#d0d5dd]

              bg-white

              px-3

              text-[13px]
              text-[#344054]

              outline-none

              focus:border-[#7594c7]
              focus:ring-2
              focus:ring-[#7594c7]/20
            "
          />
        </div>

        {/* LOCATION */}

        <div
          className="
            flex
            flex-col
            gap-1.5
          "
        >
          <label
            className="
              text-xs
              font-medium
              text-[#475467]
            "
          >
            Location
          </label>

          <input
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            className="
              h-[42px]

              rounded-lg

              border
              border-[#d0d5dd]

              bg-white

              px-3

              text-[13px]
              text-[#344054]

              outline-none

              focus:border-[#7594c7]
              focus:ring-2
              focus:ring-[#7594c7]/20
            "
          />
        </div>

        {/* LATITUDE / LONGITUDE */}

        <div
          className="
            grid
            grid-cols-2
            gap-3

            max-[500px]:grid-cols-1
          "
        >
          {/* LATITUDE */}

          <div
            className="
              flex
              flex-col
              gap-1.5
            "
          >
            <label
              className="
                text-xs
                font-medium
                text-[#475467]
              "
            >
              Latitude
            </label>

            <input
              type="number"
              step="any"
              min="-90"
              max="90"
              value={latitude}
              onChange={(event) => setLatitude(event.target.value)}
              className="
                h-[42px]

                rounded-lg

                border
                border-[#d0d5dd]

                bg-white

                px-3

                text-[13px]
                text-[#344054]

                outline-none

                focus:border-[#7594c7]
                focus:ring-2
                focus:ring-[#7594c7]/20
              "
            />
          </div>

          {/* LONGITUDE */}

          <div
            className="
              flex
              flex-col
              gap-1.5
            "
          >
            <label
              className="
                text-xs
                font-medium
                text-[#475467]
              "
            >
              Longitude
            </label>

            <input
              type="number"
              step="any"
              min="-180"
              max="180"
              value={longitude}
              onChange={(event) => setLongitude(event.target.value)}
              className="
                h-[42px]

                rounded-lg

                border
                border-[#d0d5dd]

                bg-white

                px-3

                text-[13px]
                text-[#344054]

                outline-none

                focus:border-[#7594c7]
                focus:ring-2
                focus:ring-[#7594c7]/20
              "
            />
          </div>
        </div>

        {/* STATUS */}

        <div
          className="
            flex
            flex-col
            gap-1.5
          "
        >
          <label
            className="
              text-xs
              font-medium
              text-[#475467]
            "
          >
            Status
          </label>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="
              h-[42px]

              cursor-pointer

              rounded-lg

              border
              border-[#d0d5dd]

              bg-white

              px-3

              text-[13px]
              text-[#344054]

              outline-none

              focus:border-[#7594c7]
              focus:ring-2
              focus:ring-[#7594c7]/20
            "
          >
            <option value="active">Active</option>

            <option value="inactive">Inactive</option>

            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </form>
    </Drawer>
  );
}

export default EditDeviceForm;
