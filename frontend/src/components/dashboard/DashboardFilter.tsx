import SelectFilter from "../widgets/filters/SelectFilter";

type DeviceOption = {
  id: string;
  name: string;
};

type DashboardFilterProps = {
  devices: DeviceOption[];

  selectedDevice: string;
  onDeviceChange: (value: string) => void;

  location: string;

  lastUpdated: string;
};

function DashboardFilter({
  devices,
  selectedDevice,
  onDeviceChange,
  location,

  lastUpdated,
}: DashboardFilterProps) {
  const labelClass = "text-xs font-semibold text-slate-600";

  return (
    <section
      className="mb-[18px] flex items-end gap-[18px] rounded-[14px] border border-slate-200 bg-white
      px-[18px] py-4 shadow-sm

        max-[850px]:flex-wrap

        max-[650px]:flex-col
        max-[650px]:items-stretch
      "
    >
      {/* DEVICE */}

      <SelectFilter
        label="Device"
        value={selectedDevice}
        onChange={onDeviceChange}
        options={devices.map((device) => ({
          value: device.id,

          label: device.name,
        }))}
        size="lg"
        ariaLabel="Filter by device"
        className="
          min-w-[165px]

          max-[650px]:w-full
        "
      />

      {/* LOCATION */}

      <div className="flex flex-col gap-[5px]">
        <label className={labelClass}>Location</label>

        <div
          className="
            flex
            h-[42px]
            min-w-[140px]
            items-center
            rounded-lg
            border
            border-slate-300
            bg-slate-50
            px-3
            text-[13px]
            font-medium
            text-slate-700

            max-[650px]:w-full
          "
        >
          {location}
        </div>
      </div>

      {/* LAST UPDATED */}

      <div
        className="
          ml-auto
          flex
          flex-col
          gap-1

          max-[850px]:ml-0
        "
      >
        <small className="text-[11px] text-slate-400">Last Updated</small>

        <strong
          className="
            text-[13px]
            font-semibold
            text-slate-600
          "
        >
          {lastUpdated}
        </strong>
      </div>
    </section>
  );
}

export default DashboardFilter;
