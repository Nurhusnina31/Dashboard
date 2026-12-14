import { useEffect, useMemo, useState } from "react";

import { useNavigate, useLocation } from "react-router-dom";

import { metricInformation } from "../../data/mockDashboard";

import { mockThresholds } from "../../data/mockThresholds";

import type { MetricKey, ReadingStatus } from "../../data/mockDashboard";

import { getDevices, type Device } from "../../services/device.service";

import {
  getDeviceReadings,
  type Reading,
} from "../../services/reading.service";

import {
  formatReadingDate,
  formatReadingTime,
  getReadingMetricValue,
} from "../../utils/reading.utils";

import DashboardFilter from "../../components/dashboard/DashboardFilter";

import RecentReadings from "../../components/dashboard/RecentReadings";

import DashboardRealtimeSection from "../../components/dashboard/DashboardRealTimeSection";
import WindRose from "../../components/dashboard/WindRose";

import PollutionRose from "../../components/dashboard/PollutionRose";

import ParameterTrendChart from "../../components/widgets/ParameterTrendChart";

/* Format a Date as YYYY-MM-DD for <input type="date"> */
function formatDateForInput(date: Date): string {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Dashboard() {
  const location = useLocation();

  const basePath = location.pathname.startsWith("/admin") ? "/admin" : "/user";

  const navigate = useNavigate();

  /* Device state */
  const [devices, setDevices] = useState<Device[]>([]);

  const [selectedDevice, setSelectedDevice] = useState("");

  const [isLoadingDevices, setIsLoadingDevices] = useState(false);

  const [deviceError, setDeviceError] = useState<string | null>(null);

  /*
   * Reading state
   *
   * Store the backend Reading objects directly.
   * No convertToDashboardReading() is used anymore.
   */
  const [readings, setReadings] = useState<Reading[]>([]);

  const [isLoadingReadings, setIsLoadingReadings] = useState(false);

  const [readingError, setReadingError] = useState<string | null>(null);

  /* Default date range: yesterday -> today */
  const [startDate, setStartDate] = useState(() => {
    const yesterday = new Date();

    yesterday.setDate(yesterday.getDate() - 1);

    return formatDateForInput(yesterday);
  });

  const [endDate, setEndDate] = useState(() => {
    return formatDateForInput(new Date());
  });

  const [selectedMetric, setSelectedMetric] = useState<MetricKey>("aqi");

  const selectedThresholds = mockThresholds[selectedMetric] ?? [];

  const selectedDeviceData = devices.find(
    (device) => device.id === selectedDevice,
  );

  /* Load active devices from the backend/database. */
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
          setSelectedDevice((currentDevice) => {
            return currentDevice || result.devices[0].id;
          });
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
  }, []);

  /*
   * Load readings for the selected Device.id.
   * The returned backend Reading[] is stored directly.
   */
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

  /* Filter real backend readings using recordedAt. */
  const filteredReadings = useMemo(() => {
    return [...readings]
      .filter((reading) => {
        const readingDate = formatReadingDate(reading.recordedAt);

        return readingDate >= startDate && readingDate <= endDate;
      })
      .sort((a, b) => {
        return (
          new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime()
        );
      });
  }, [readings, startDate, endDate]);

  const latestReading =
    filteredReadings.length > 0
      ? filteredReadings[filteredReadings.length - 1]
      : null;

  const dashboardReadings = [...filteredReadings].reverse().slice(0, 4);

  /*
   * Build chart points from the real backend Reading fields.
   * Missing/null readings are excluded from the graph.
   */
  const chartData = filteredReadings
    .map((reading) => ({
      time: formatReadingTime(reading.recordedAt),

      value: getReadingMetricValue(reading, selectedMetric),
    }))
    .filter(
      (
        item,
      ): item is {
        time: string;
        value: number;
      } => item.value !== null && Number.isFinite(item.value),
    );

  const currentMetric = metricInformation[selectedMetric];

  const selectableMetrics: MetricKey[] = [
    "aqi",
    "co",
    "no2",
    "so2",
    "pm25",
    "pm10",
    "co2",
    "nh3",
    "h2s",
  ];

  const thresholdDotStyles: Record<ReadingStatus, string> = {
    Good: "bg-[#22c55e]",

    Moderate: "bg-[#6366f1]",

    Unhealthy: "bg-[#f59e0b]",

    "Very Unhealthy": "bg-[#ef4444]",

    Dangerous: "bg-[#111827]",
  };

  return (
    <div
      className="
        min-h-screen
        w-full
        box-border

        bg-[#f6f8fc]

        px-7
        pt-6
        pb-9

        max-[650px]:p-[18px]
      "
    >
      {/* API status messages */}

      {isLoadingDevices && (
        <div
          className="
            mb-3
            rounded-lg
            border
            border-[#e5e7eb]
            bg-white
            px-4
            py-3
            text-xs
            text-[#667085]
          "
        >
          Loading devices...
        </div>
      )}

      {deviceError && (
        <div
          className="
            mb-3
            rounded-lg
            border
            border-red-200
            bg-red-50
            px-4
            py-3
            text-xs
            text-red-600
          "
        >
          Unable to load devices: {deviceError}
        </div>
      )}

      {readingError && (
        <div
          className="
            mb-3
            rounded-lg
            border
            border-red-200
            bg-red-50
            px-4
            py-3
            text-xs
            text-red-600
          "
        >
          Unable to load readings: {readingError}
        </div>
      )}

      {/* Dashboard Filter */}

      <DashboardFilter
        devices={devices}
        selectedDevice={selectedDevice}
        onDeviceChange={setSelectedDevice}
        location={selectedDeviceData?.location ?? "-"}
        startDate={startDate}
        onStartDateChange={setStartDate}
        endDate={endDate}
        onEndDateChange={setEndDate}
        /*BACKEND / API LATER:*/

        lastUpdated={
          latestReading
            ? `${formatReadingDate(latestReading.recordedAt)} ${formatReadingTime(
                latestReading.recordedAt,
              )}`
            : isLoadingReadings
              ? "Loading..."
              : "No data"
        }
      />

      {/* Realtime + recent readings*/}

      <section
        className="
          mb-[18px]
          w-full
        "
      >
        <div
          className="
            grid

            grid-cols-[minmax(400px,0.9fr)_minmax(600px,1.35fr)]

            items-stretch

            gap-[18px]

            max-[1150px]:grid-cols-1
          "
        >
          {/* Realtime reading */}

          <DashboardRealtimeSection
            reading={latestReading}
            selectedMetric={selectedMetric}
            onMetricSelect={setSelectedMetric}
          />

          {/* recent readings*/}

          <RecentReadings
            readings={dashboardReadings}
            deviceName={selectedDeviceData?.name ?? "-"}
            location={selectedDeviceData?.location ?? "-"}
            onViewAll={() =>
              navigate(
                `${basePath}/dashboard/readings?device=${selectedDevice}&startDate=${startDate}&endDate=${endDate}`,
              )
            }
          />
        </div>
      </section>

      {/* graph section */}

      <section
        className="
          mb-[18px]

          rounded-xl

          border
          border-[#edf0f5]

          bg-white

          p-5

          shadow-[0_2px_8px_rgba(15,23,42,0.04)]
        "
      >
        <div
          className="
            mb-4

            flex
            items-start
            justify-between

            gap-5

            max-[900px]:flex-col
          "
        >
          <div>
            <h2
              className="
                m-0

                text-base
                font-semibold
                text-[#344054]
              "
            >
              Live Data - {currentMetric.label}
            </h2>

            <p
              className="
                mt-[5px]
                mb-0

                text-xs
                leading-5
                text-[#98a2b3]
              "
            >
              Historical reading trend for selected parameter
            </p>
          </div>

          {/* Parameter button*/}

          <div
            className="
              flex

              max-w-[520px]

              flex-wrap
              justify-end

              gap-[5px]

              max-[900px]:max-w-none
              max-[900px]:justify-start
            "
          >
            {selectableMetrics.map((metric) => (
              <button
                type="button"
                key={metric}
                className={`
                      cursor-pointer

                      rounded-md

                      border
                      border-transparent

                      px-[11px]
                      py-[7px]

                      text-[11px]
                      font-medium

                      transition-colors
                      duration-200

                      ${
                        selectedMetric === metric
                          ? `
                              bg-[#183b70]
                              text-white
                            `
                          : `
                              bg-[#f1f4f8]
                              text-[#667085]

                              hover:text-[#183b70]
                            `
                      }
                    `}
                onClick={() => setSelectedMetric(metric)}
              >
                {metricInformation[metric].label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="
            grid

            grid-cols-[minmax(0,1fr)_170px]

            gap-5

            max-[900px]:grid-cols-1
          "
        >
          {/* Parameter trend chart- BACKEND / API LATER */}

          <ParameterTrendChart
            data={chartData}
            label={currentMetric.label}
            unit={currentMetric.unit}
            containerClassName="
              h-[280px]
              p-[14px]
            "
          />

          {/* Status legend- BACKEND / API LATER */}

          <div
            className="
              flex
              flex-col

              px-2
              py-3
            "
          >
            <h3
              className="
                mb-[14px]

                text-xs
                font-semibold
                text-[#475467]
              "
            >
              Threshold
            </h3>

            {selectedThresholds.length > 0 ? (
              [...selectedThresholds].reverse().map((threshold) => (
                <span
                  key={threshold.status}
                  className="
                            mb-[7px]

                            grid

                            grid-cols-[8px_78px_1fr]

                            items-center

                            gap-2
                          "
                >
                  <i
                    className={`
                              h-[7px]
                              w-[7px]

                              rounded-full

                              ${thresholdDotStyles[threshold.status]}
                            `}
                  />

                  <strong
                    className="
                              text-[11px]
                              font-semibold
                              text-[#344054]
                            "
                  >
                    {threshold.min}
                    {" - "}
                    {threshold.max}
                  </strong>

                  <small
                    className="
                              text-[11px]
                              text-[#667085]
                            "
                  >
                    {threshold.status}
                  </small>
                </span>
              ))
            ) : (
              <p
                className="
                      m-0

                      text-[11px]
                      leading-5
                      text-[#98a2b3]
                    "
              >
                Threshold information will be available from parameter data.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* supporting visualizations */}

      <section
        className="
    mt-[18px]

    grid
    grid-cols-2

    gap-[18px]

    max-[650px]:grid-cols-1
  "
      >
        <WindRose />

        <PollutionRose />
      </section>
    </div>
  );
}

export default Dashboard;
