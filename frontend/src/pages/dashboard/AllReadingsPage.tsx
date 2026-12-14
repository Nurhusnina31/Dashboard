import { useEffect, useMemo, useState } from "react";

import { useNavigate, useSearchParams, useLocation } from "react-router-dom";

import { ArrowLeft, Download } from "lucide-react";

import { getDevices, type Device } from "../../services/device.service";

import {
  getDeviceReadings,
  type Reading,
} from "../../services/reading.service";

import ReadingRow from "../../components/readings/ReadingRow";

import { downloadCsv } from "../../utils/downloadCsv";

import {
  formatReadingDate,
  formatReadingTime,
  getReadingMetricValue,
  normalizeReadingStatus,
} from "../../utils/reading.utils";

import SelectFilter from "../../components/widgets/filters/SelectFilter";

import DateFilter from "../../components/widgets/filters/DateFilter";

function formatDateForInput(date: Date): string {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function csvValue(value: number | null): number | string {
  return value ?? "";
}

function AllReadings() {
  const location = useLocation();

  const basePath = location.pathname.startsWith("/admin") ? "/admin" : "/user";

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const deviceFromUrl = searchParams.get("device") ?? "";

  const startDateFromUrl =
    searchParams.get("startDate") ?? formatDateForInput(new Date());

  const endDateFromUrl =
    searchParams.get("endDate") ?? formatDateForInput(new Date());

  /* =====================================
     FILTER STATE
  ===================================== */

  const [selectedDevice, setSelectedDevice] = useState(deviceFromUrl);

  const [selectedStartDate, setSelectedStartDate] = useState(startDateFromUrl);

  const [selectedEndDate, setSelectedEndDate] = useState(endDateFromUrl);

  const [selectedInterval, setSelectedInterval] = useState("all");

  /* =====================================
     BACKEND DATA STATE
  ===================================== */

  const [devices, setDevices] = useState<Device[]>([]);

  const [readings, setReadings] = useState<Reading[]>([]);

  const [isLoadingDevices, setIsLoadingDevices] = useState(false);

  const [isLoadingReadings, setIsLoadingReadings] = useState(false);

  const [deviceError, setDeviceError] = useState<string | null>(null);

  const [readingError, setReadingError] = useState<string | null>(null);

  const selectedDeviceData = devices.find(
    (device) => device.id === selectedDevice,
  );

  /* =====================================
     LOAD DEVICES FROM BACKEND
  ===================================== */

  useEffect(() => {
    let cancelled = false;

    async function loadDevices() {
      try {
        setIsLoadingDevices(true);
        setDeviceError(null);

        const result = await getDevices({
          page: 1,
          limit: 100,
          status: "active",
        });

        if (cancelled) {
          return;
        }

        setDevices(result.devices);

        if (result.devices.length > 0) {
          const urlDeviceExists = result.devices.some(
            (device) => device.id === deviceFromUrl,
          );

          setSelectedDevice(
            urlDeviceExists ? deviceFromUrl : result.devices[0].id,
          );
        }
      } catch (error) {
        if (cancelled) {
          return;
        }

        console.error("Failed to load devices:", error);

        setDeviceError(
          error instanceof Error ? error.message : "Unable to load devices",
        );
      } finally {
        if (!cancelled) {
          setIsLoadingDevices(false);
        }
      }
    }

    loadDevices();

    return () => {
      cancelled = true;
    };
  }, [deviceFromUrl]);

  /* =====================================
     LOAD READINGS FROM BACKEND

     GET /api/readings/device/:deviceId
  ===================================== */

  useEffect(() => {
    let cancelled = false;

    async function loadReadings() {
      if (!selectedDevice) {
        setReadings([]);
        return;
      }

      try {
        setIsLoadingReadings(true);
        setReadingError(null);

        const backendReadings = await getDeviceReadings(selectedDevice);

        if (cancelled) {
          return;
        }

        setReadings(backendReadings);
      } catch (error) {
        if (cancelled) {
          return;
        }

        console.error("Failed to load readings:", error);

        setReadingError(
          error instanceof Error ? error.message : "Unable to load readings",
        );

        setReadings([]);
      } finally {
        if (!cancelled) {
          setIsLoadingReadings(false);
        }
      }
    }

    loadReadings();

    return () => {
      cancelled = true;
    };
  }, [selectedDevice]);

  /* =====================================
     READINGS FOR SELECTED DATE
  ===================================== */

  const dailyReadings = useMemo(() => {
    return [...readings]
      .filter((reading) => {
        return (
          formatReadingDate(reading.recordedAt) >= selectedStartDate &&
          formatReadingDate(reading.recordedAt) <= selectedEndDate
        );
      })
      .sort((a, b) => {
        return (
          new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime()
        );
      });
  }, [readings, selectedStartDate, selectedEndDate]);

  /* =====================================
     READING FREQUENCY

     This keeps the previous frontend
     interval-filter behaviour. It selects
     readings that fall on the requested
     minute interval; it does not calculate
     a true average yet.
  ===================================== */

  const intervalReadings = useMemo(() => {
    /*
    Show every reading by default.
  */
    if (selectedInterval === "all") {
      return dailyReadings;
    }

    const intervalMinutes = Number(selectedInterval);

    if (!Number.isFinite(intervalMinutes) || intervalMinutes <= 0) {
      return dailyReadings;
    }

    /*
    Temporary interval sampling.

    True 15-minute / 1-hour averages
    should eventually be calculated
    in the backend/database.
  */

    const sortedReadings = [...dailyReadings].sort(
      (a, b) =>
        new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime(),
    );

    const result: Reading[] = [];

    let lastSelectedTime: number | null = null;

    for (const reading of sortedReadings) {
      const currentTime = new Date(reading.recordedAt).getTime();

      if (
        lastSelectedTime === null ||
        currentTime - lastSelectedTime >= intervalMinutes * 60 * 1000
      ) {
        result.push(reading);

        lastSelectedTime = currentTime;
      }
    }

    return result.reverse();
  }, [dailyReadings, selectedInterval]);

  /* =====================================
     EXPORT REAL BACKEND READINGS TO CSV
  ===================================== */

  const handleExportReadings = () => {
    if (intervalReadings.length === 0) {
      return;
    }

    const headers = [
      "Date",
      "Time",
      "Device ID",
      "Device Name",
      "Location",
      "Status",
      "AQI",
      "CO",
      "NO2",
      "SO2",
      "PM2.5",
      "PM10",
      "CO2",
      "NH3",
      "H2S",
      "Temperature",
      "Humidity",
      "Pressure",
      "Wind Speed",
      "Wind Direction",
    ];

    const rows = intervalReadings.map((reading) => [
      formatReadingDate(reading.recordedAt),

      formatReadingTime(reading.recordedAt),

      reading.deviceId,

      selectedDeviceData?.name ?? "",

      selectedDeviceData?.location ?? "",

      normalizeReadingStatus(reading.aqiKey),

      csvValue(getReadingMetricValue(reading, "aqi")),

      csvValue(getReadingMetricValue(reading, "co")),

      csvValue(getReadingMetricValue(reading, "no2")),

      csvValue(getReadingMetricValue(reading, "so2")),

      csvValue(getReadingMetricValue(reading, "pm25")),

      csvValue(getReadingMetricValue(reading, "pm10")),

      csvValue(getReadingMetricValue(reading, "co2")),

      csvValue(getReadingMetricValue(reading, "nh3")),

      csvValue(getReadingMetricValue(reading, "h2s")),

      reading.temperature ?? "",
      reading.humidity ?? "",
      reading.pressure ?? "",
      reading.windSpeed ?? "",
      reading.windDirection ?? "",
    ]);

    downloadCsv(
      `air-quality-${selectedDevice}-${selectedStartDate}-${selectedEndDate}-${selectedInterval}min`,
      headers,
      rows,
    );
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

        max-[650px]:p-[18px]
      "
    >
      {/* API STATUS */}

      {isLoadingDevices && (
        <div className="mb-3 rounded-lg border border-[#e5e7eb] bg-white px-4 py-3 text-xs text-[#667085]">
          Loading devices...
        </div>
      )}

      {deviceError && (
        <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
          Unable to load devices: {deviceError}
        </div>
      )}

      {readingError && (
        <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
          Unable to load readings: {readingError}
        </div>
      )}

      {/* GO BACK TO DASHBOARD */}

      <div
        className="
          mb-[14px]
          flex
          items-center
        "
      >
        <button
          type="button"
          className="
            inline-flex
            cursor-pointer

            items-center
            gap-[7px]

            border-0
            bg-transparent

            px-1
            py-1.5

            text-[13px]
            font-semibold
            text-[#475467]

            transition-all
            duration-200

            hover:-translate-x-0.5
            hover:text-blue-600
          "
          onClick={() => navigate(`${basePath}/dashboard`)}
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>
      </div>

      {/* FILTER */}

      <section
        className="
          mb-4

          flex
          items-end

          gap-4

          rounded-[10px]

          border
          border-[#edf0f5]

          bg-white

          px-4
          py-[14px]

          shadow-[0_2px_8px_rgba(15,23,42,0.04)]

          max-[850px]:flex-wrap

          max-[650px]:flex-col
          max-[650px]:items-stretch
        "
      >
        <SelectFilter
          label="Device"
          value={selectedDevice}
          onChange={setSelectedDevice}
          options={devices.map((device) => ({
            value: device.id,
            label: device.name,
          }))}
          size="lg"
          ariaLabel="Filter by device"
          className="
            min-w-[180px]
            max-[650px]:w-full
          "
        />

        <DateFilter
          label="Start Date"
          value={selectedStartDate}
          onChange={setSelectedStartDate}
          size="lg"
          className="
            min-w-[160px]
            max-[650px]:w-full
          "
        />

        <DateFilter
          label="End Date"
          value={selectedEndDate}
          onChange={setSelectedEndDate}
          size="lg"
          className="
            min-w-[160px]
            max-[650px]:w-full
          "
        />

        <SelectFilter
          label="Reading Frequency"
          value={selectedInterval}
          onChange={setSelectedInterval}
          options={[
            {
              value: "all",
              label: "All readings",
            },
            {
              value: "15",
              label: "15 minutes",
            },
            {
              value: "30",
              label: "30 minutes",
            },
            {
              value: "60",
              label: "1 hour",
            },
            {
              value: "480",
              label: "8 hours",
            },
          ]}
          size="lg"
          ariaLabel="Filter by reading frequency"
          className="
            min-w-[180px]
            max-[650px]:w-full
          "
        />

        {/* RECORD COUNT */}

        <div
          className="
            ml-auto

            flex
            flex-col

            gap-[3px]

            rounded-lg

            border
            border-[#edf0f5]

            bg-slate-50

            px-[14px]
            py-[7px]

            max-[850px]:ml-0

            max-[650px]:w-full
            max-[650px]:box-border
          "
        >
          <small className="text-[11px] text-[#98a2b3]">Total Readings</small>

          <strong className="text-lg font-bold text-[#183b70]">
            {intervalReadings.length}
          </strong>
        </div>

        {/* EXPORT CSV */}

        <button
          type="button"
          className="
            flex
            h-[42px]

            cursor-pointer

            items-center
            justify-center

            gap-[7px]

            rounded-lg

            border
            border-[#183b70]

            bg-[#183b70]

            px-[15px]

            text-xs
            font-semibold
            text-white

            transition-colors
            duration-200

            hover:border-[#102f5c]
            hover:bg-[#102f5c]

            disabled:cursor-not-allowed

            disabled:border-[#e5e7eb]
            disabled:bg-[#e5e7eb]
            disabled:text-[#98a2b3]
          "
          onClick={handleExportReadings}
          disabled={intervalReadings.length === 0}
        >
          <Download size={16} />
          Download
        </button>
      </section>

      {/* READINGS */}

      <section
        className="
          rounded-[10px]

          border
          border-[#edf0f5]

          bg-white

          p-4

          shadow-[0_2px_8px_rgba(15,23,42,0.04)]
        "
      >
        <div
          className="
            mb-[14px]

            flex
            items-center
            justify-between
          "
        >
          <div>
            <h2 className="m-0 text-base font-semibold text-[#344054]">
              Readings
            </h2>

            <p className="mt-1 mb-0 text-xs leading-5 text-[#98a2b3]">
              {selectedStartDate} to {selectedEndDate}
            </p>
          </div>

          <span className="rounded-full bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium text-[#667085]">
            {intervalReadings.length} records
          </span>
        </div>

        <div
          className="
            flex
            flex-col

            gap-[7px]
          "
        >
          {isLoadingReadings ? (
            <div className="flex min-h-[160px] items-center justify-center text-[11px] text-[#98a2b3]">
              Loading readings...
            </div>
          ) : (
            intervalReadings.map((reading) => (
              <ReadingRow
                key={reading.id}
                reading={reading}
                deviceName={selectedDeviceData?.name ?? "-"}
                location={selectedDeviceData?.location ?? "-"}
                variant="full"
                showDetailsButton
                onViewDetails={() =>
                  navigate(
                    `${basePath}/dashboard/readings/${reading.id}?device=${selectedDevice}`,
                  )
                }
              />
            ))
          )}

          {!isLoadingReadings && intervalReadings.length === 0 && (
            <div
              className="
                  flex
                  min-h-[160px]

                  items-center
                  justify-center

                  text-center

                  text-[11px]
                  text-[#98a2b3]
                "
            >
              No readings were found for this device and date.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default AllReadings;
