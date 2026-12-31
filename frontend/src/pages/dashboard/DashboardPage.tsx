import { useEffect, useMemo, useState } from "react";

import { useNavigate, useLocation } from "react-router-dom";

import { metricInformation } from "../../data/mockDashboard";

import { useThresholds } from "../../hooks/useThresholds";

import type { MetricKey } from "../../data/mockDashboard";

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
import RoseChart from "../../components/dashboard/RoseChart";

import ParameterTrendChart from "../../components/widgets/ParameterTrendChart";
import ThresholdLegend from "../../components/widgets/ThresholdLegend";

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

  const today = formatReadingDate(new Date().toISOString());
  const [historyDate, setHistoryDate] = useState(today);

  const [selectedMetric, setSelectedMetric] = useState<MetricKey>("aqi");

  const { thresholds, failedMetrics, windBands, windFailed, isLoading: isLoadingThresholds } =
    useThresholds(true);

  function thresholdMessage(failed: boolean) {
    if (isLoadingThresholds) return "Loading thresholds...";
    return failed ? "Unable to load thresholds." : undefined;
  }
  const selectedThresholds = thresholds[selectedMetric] ?? [];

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
  const sortedReadings = useMemo(
    () =>
      readings.filter((reading) => reading.deviceId === selectedDevice).sort(
        (a, b) =>
          new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime(),
      ),
    [readings, selectedDevice],
  );

  const todayReadings = sortedReadings.filter(
    (reading) => formatReadingDate(reading.recordedAt) === today,
  );

  const latestReading = todayReadings[todayReadings.length - 1] ?? null;

  const dashboardReadings = sortedReadings
    .filter((reading) => formatReadingDate(reading.recordedAt) === historyDate)
    .slice(-4)
    .reverse();

  /*
   * Build chart points from the real backend Reading fields.
   * Missing/null readings are excluded from the graph.
   */
  const chartData = todayReadings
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
    "temperature",
    "o3",
    "no",
    "ch4",
    "tvoc",
    "pm1",
    "pm100",
    "humidity",
    "pressure",
    "windSpeed",
    "windDirection",
    "rain",
    "uvIndex",
    "light",
    "leq",
    "lmin",
    "lmax",
    "batteryLevel",
  ];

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
            thresholds={thresholds}
            selectedMetric={selectedMetric}
            onMetricSelect={setSelectedMetric}
          />

          {/* recent readings*/}

          <RecentReadings
            readings={dashboardReadings}
            deviceName={selectedDeviceData?.name ?? "-"}
            location={selectedDeviceData?.location ?? "-"}
            historyDate={historyDate}
            onHistoryDateChange={(value) => setHistoryDate(value || today)}
            onViewAll={() => {
              if (!selectedDevice) return;

              const params = new URLSearchParams({
                device: selectedDevice,
                startDate: historyDate,
                endDate: historyDate,
              });

              navigate(`${basePath}/dashboard/readings?${params.toString()}`);
            }}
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
        <div className="mb-4 flex min-w-0 flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-5">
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

          <div
            role="group"
            aria-label="Live Data parameters"
            className="flex min-w-0 gap-2 overflow-x-auto rounded-lg bg-slate-50 p-2 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent] hover:[scrollbar-color:#94a3b8_transparent] lg:w-3/5 lg:max-w-[720px] lg:shrink-0"
          >
            {selectableMetrics.map((metric) => (
              <button
                type="button"
                key={metric}
                aria-pressed={selectedMetric === metric}
                className={`
                      shrink-0 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-600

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

        <div className="grid min-w-0 gap-3">
          <ParameterTrendChart
            data={chartData}
            label={currentMetric.label}
            unit={currentMetric.unit}
            containerClassName="h-[280px] p-[14px]"
          />

          {selectedThresholds.length > 0 ? (
            <ThresholdLegend bands={selectedThresholds} metricLabel={currentMetric.label} />
          ) : (
            <p className="m-0 text-xs text-slate-500" role="status">
              {isLoadingThresholds
                ? "Loading thresholds..."
                : failedMetrics.includes(selectedMetric)
                  ? "Unable to load thresholds."
                  : "No thresholds configured for this parameter."}
            </p>
          )}
        </div>
      </section>

      {/* supporting visualizations */}

      <section
        className="
    mt-[18px]

    grid
    grid-cols-2

    gap-[18px]

    max-[900px]:grid-cols-1
  "
      >
        <RoseChart
          title="Wind Rose"
          metric="windSpeed"
          readings={todayReadings}
          bands={windBands}
          legend={
            <ThresholdLegend
              bands={windBands}
              metricLabel="Wind speed (m/s)"
              variant="speed"
              emptyMessage={thresholdMessage(windFailed)}
            />
          }
        />

        <RoseChart
          title="Pollution Rose"
          metric="aqi"
          readings={todayReadings}
          bands={thresholds.aqi ?? []}
          legend={
            <ThresholdLegend
              bands={thresholds.aqi ?? []}
              metricLabel="AQI"
              emptyMessage={thresholdMessage(failedMetrics.includes("aqi"))}
            />
          }
        />
      </section>
    </div>
  );
}

export default Dashboard;
