import { useEffect, useMemo, useState } from "react";

import { Link, useNavigate, useSearchParams, useLocation } from "react-router-dom";

import { ArrowLeft, ChevronLeft, ChevronRight, Download, Layers, TrendingUp } from "lucide-react";

import { getDevices, type Device } from "../../services/device.service";

import {
  getDeviceReadings,
  type Reading,
} from "../../services/reading.service";

import HistoricalReadingsGraph from "../../components/readings/HistoricalReadingsGraph";
import { metricInformation, type MetricKey, type ReadingStatus } from "../../data/mockDashboard";

import { downloadCsv } from "../../utils/downloadCsv";

import {
  formatReadingDate,
  formatReadingTime,
  getReadingMetricValue,
  normalizeReadingStatus,
} from "../../utils/reading.utils";

import SelectFilter from "../../components/widgets/filters/SelectFilter";

import DateFilter from "../../components/widgets/filters/DateFilter";

const pinnedColumns = [
  { label: "Time", layout: "xl:sticky xl:left-0 xl:w-[88px] xl:min-w-[88px] xl:max-w-[88px]" },
  { label: "Date", layout: "xl:sticky xl:left-[88px] xl:w-[108px] xl:min-w-[108px] xl:max-w-[108px]" },
  { label: "Location", layout: "xl:sticky xl:left-[196px] xl:w-[112px] xl:min-w-[112px] xl:max-w-[112px]" },
  { label: "Device", layout: "xl:sticky xl:left-[308px] xl:w-[160px] xl:min-w-[160px] xl:max-w-[160px]" },
  { label: "AQI Category", layout: "xl:sticky xl:left-[468px] xl:w-[132px] xl:min-w-[132px] xl:max-w-[132px] xl:shadow-[1px_0_0_#dbeafe]" },
];

const primaryTableMetrics: MetricKey[] = ["co", "no2", "pm25", "pm10"];
// Keep the existing columns first, then add the rest from the shared catalog.
const tableMetrics = [
  ...primaryTableMetrics,
  ...(Object.keys(metricInformation) as MetricKey[]).filter(
    (metric) => !primaryTableMetrics.includes(metric),
  ),
];
const categoryStyles: Record<ReadingStatus, string> = {
  Good: "bg-green-100 text-green-800",
  Moderate: "bg-indigo-100 text-indigo-800",
  Unhealthy: "bg-amber-100 text-amber-900",
  "Very Unhealthy": "bg-red-100 text-red-800",
  Dangerous: "bg-slate-200 text-slate-900",
};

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

  const [selectedInterval, setSelectedInterval] = useState(searchParams.get("frequency") ?? "all");
  const [showGraph, setShowGraph] = useState(false);
  const [pageSize, setPageSize] = useState(30);
  const [paging, setPaging] = useState({ key: "", page: 1 });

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

        // Fetch the device history once for the table, graph, and CSV.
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
          reading.deviceId === selectedDevice &&
          formatReadingDate(reading.recordedAt) >= selectedStartDate &&
          formatReadingDate(reading.recordedAt) <= selectedEndDate
        );
      })
      .sort((a, b) => {
        return (
          new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime()
        );
      });
  }, [readings, selectedDevice, selectedStartDate, selectedEndDate]);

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

  const pageKey = JSON.stringify([selectedDevice, selectedStartDate, selectedEndDate, selectedInterval, pageSize]);
  const pageCount = Math.max(1, Math.ceil(intervalReadings.length / pageSize));
  const currentPage = paging.key === pageKey ? Math.min(paging.page, pageCount) : 1;
  const firstRow = (currentPage - 1) * pageSize;
  const visibleReadings = intervalReadings.slice(firstRow, firstRow + pageSize);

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
      ...tableMetrics.map((metric) => {
        const { label, unit } = metricInformation[metric];
        return `${label} (${unit})`;
      }),
    ];

    const rows = intervalReadings.map((reading) => [
      formatReadingDate(reading.recordedAt),

      formatReadingTime(reading.recordedAt),

      reading.deviceId,

      selectedDeviceData?.name ?? "",

      selectedDeviceData?.location ?? "",

      normalizeReadingStatus(reading.aqiKey),

      ...tableMetrics.map((metric) => csvValue(getReadingMetricValue(reading, metric))),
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

      <section className="min-w-0 rounded-xl border border-blue-100 bg-white p-4 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
              <Layers size={21} className="text-blue-600" aria-hidden="true" /> Readings
            </h2>
            <p className="mt-1 text-xs text-slate-600">{selectedStartDate} to {selectedEndDate}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
              {intervalReadings.length} records
            </span>
            <button type="button" aria-expanded={showGraph}
              aria-controls={showGraph ? "historical-readings-graph" : undefined}
              onClick={() => setShowGraph((visible) => !visible)}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-600 px-3 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50">
              <TrendingUp size={17} aria-hidden="true" /> {showGraph ? "Hide Graph" : "View Graph"}
            </button>
          </div>
        </div>

        {showGraph && <HistoricalReadingsGraph readings={intervalReadings} />}

        {isLoadingReadings || intervalReadings.length === 0 ? (
          <p role="status" className="py-14 text-center text-sm text-slate-500">
            {isLoadingReadings ? "Loading readings..." : readingError ? "Unable to load readings." : "No readings were found for this device and date range."}
          </p>
        ) : (
          <>
            <div role="region" aria-label="Readings table" tabIndex={0} className="relative isolate min-w-0 max-w-full overflow-x-auto [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent]">
              <table className="w-max min-w-full border-separate border-spacing-y-1.5 text-left text-sm">
                <thead className="bg-blue-50 text-xs text-slate-700">
                  <tr>
                    {pinnedColumns.map(({ label, layout }) => (
                      <th key={label} scope="col" className={`whitespace-nowrap bg-blue-50 px-3 py-3 xl:z-10 ${layout}`}>{label}</th>
                    ))}
                    {tableMetrics.map((metric) => (
                      <th key={metric} scope="col" className="whitespace-nowrap px-3 py-3">
                        {metricInformation[metric].label} <span className="font-normal">({metricInformation[metric].unit})</span>
                      </th>
                    ))}
                    <th scope="col" className="sticky right-0 z-20 bg-blue-50 px-3 py-3 shadow-[-1px_0_0_#dbeafe]"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {visibleReadings.map((reading) => {
                    const category = reading.aqiKey?.trim() ? normalizeReadingStatus(reading.aqiKey) : null;
                    const detailsParams = new URLSearchParams({
                      device: selectedDevice, startDate: selectedStartDate,
                      endDate: selectedEndDate, frequency: selectedInterval,
                    });
                    return (
                      <tr key={reading.id} className="bg-slate-50 text-slate-800">
                        <td className={`whitespace-nowrap rounded-l-lg bg-slate-50 px-3 py-3 font-semibold xl:z-10 ${pinnedColumns[0].layout}`}>{formatReadingTime(reading.recordedAt)}</td>
                        <td className={`whitespace-nowrap bg-slate-50 px-3 py-3 xl:z-10 ${pinnedColumns[1].layout}`}>{formatReadingDate(reading.recordedAt)}</td>
                        <td className={`bg-slate-50 px-3 py-3 xl:z-10 xl:truncate ${pinnedColumns[2].layout}`} title={selectedDeviceData?.location ?? undefined}>{selectedDeviceData?.location ?? "—"}</td>
                        <td className={`min-w-[150px] bg-slate-50 px-3 py-3 xl:z-10 xl:truncate ${pinnedColumns[3].layout}`} title={selectedDeviceData?.name}>{selectedDeviceData?.name ?? "—"}</td>
                        <td className={`whitespace-nowrap bg-slate-50 px-3 py-3 xl:z-10 ${pinnedColumns[4].layout}`}>
                          {category ? <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${categoryStyles[category]}`}>{category}</span> : "—"}
                        </td>
                        {tableMetrics.map((metric) => (
                          <td key={metric} className="px-3 py-3 tabular-nums">
                            {getReadingMetricValue(reading, metric)?.toFixed(2) ?? "—"}
                          </td>
                        ))}
                        <td className="sticky right-0 z-20 rounded-r-lg bg-slate-50 px-3 py-3 shadow-[-1px_0_0_#dbeafe]">
                          <Link className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-blue-100 px-2 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50"
                            to={`${basePath}/dashboard/readings/${reading.id}?${detailsParams}`}>
                            View details <ChevronRight size={14} aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-blue-100 pt-3 text-sm text-slate-700">
              <label className="flex items-center gap-2">
                Items per page
                <select value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))}
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1">
                  {[15, 30, 60].map((size) => <option key={size}>{size}</option>)}
                </select>
              </label>
              <nav className="flex items-center gap-2" aria-label="Reading pages">
                <span>{firstRow + 1}–{firstRow + visibleReadings.length} of {intervalReadings.length}</span>
                <button type="button" aria-label="Previous page" disabled={currentPage <= 1}
                  className="rounded-lg border border-blue-100 p-1.5 disabled:opacity-40"
                  onClick={() => setPaging({ key: pageKey, page: currentPage - 1 })}><ChevronLeft size={17} /></button>
                <button type="button" aria-label="Next page" disabled={currentPage >= pageCount}
                  className="rounded-lg border border-blue-100 p-1.5 disabled:opacity-40"
                  onClick={() => setPaging({ key: pageKey, page: currentPage + 1 })}><ChevronRight size={17} /></button>
              </nav>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export default AllReadings;
