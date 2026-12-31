import { isAxiosError } from "axios";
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
  isAdmin: boolean;

  onClose: () => void;

  onUpdated: (device: Device) => void;
};

function EditDeviceForm({
  device,
  isAdmin,
  onClose,
  onUpdated,
}: EditDeviceFormProps) {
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
    if (isSaving) return;

    try {
      setIsSaving(true);

      setError("");

      // Regular users send only Location to the shared device update endpoint.
      const updateData: UpdateDeviceInput = {
        location: location.trim() || null,
        ...(isAdmin && {
          name: name.trim(),
          deviceType: deviceType.trim() || null,
          latitude: latitude.trim() ? Number(latitude) : null,
          longitude: longitude.trim() ? Number(longitude) : null,
          status,
        }),
      };

      // The shared client sends PUT /api/devices/:id with the signed-in user's token.
      const updatedDevice = await updateDevice(device.id, updateData);
      onUpdated(updatedDevice);
    } catch (error) {
      const message = isAxiosError<{ message?: string; error?: string }>(error)
        ? (error.response?.data?.message ?? error.response?.data?.error)
        : undefined;

      setError(message ?? "Failed to update device.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Drawer
      isOpen={true}
      onClose={() => {
        if (!isSaving) onClose();
      }}
      title="Edit Device"
      description={
        isAdmin
          ? "Update selected device information"
          : "Update the location of your assigned device"
      }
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
            disabled={isSaving}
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
            readOnly={!isAdmin}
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
            readOnly={!isAdmin}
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
              readOnly={!isAdmin}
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
              readOnly={!isAdmin}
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

        {isAdmin && (
          <>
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
                {/* Keep the existing status values in API requests. */}
                <option value="active">Enable</option>

                <option value="inactive">Disable</option>
              </select>
            </div>
          </>
        )}
      </form>
    </Drawer>
  );
}

export default EditDeviceForm;
