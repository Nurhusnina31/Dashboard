import { useEffect, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { Activity, ArrowLeft, Info, Layers, Leaf } from "lucide-react";
import { metricInformation, type MetricKey, type ReadingStatus } from "../../data/mockDashboard";
import { useThresholds } from "../../hooks/useThresholds";
import { getDeviceById, type Device } from "../../services/device.service";
import { getDeviceReadings, type Reading } from "../../services/reading.service";
import {
  formatReadingDate, formatReadingTime, getReadingMetricValue, normalizeReadingStatus, toReadingNumber,
} from "../../utils/reading.utils";
import RealtimeReadingCard from "../../components/widgets/realtimeReadingCard";

const pollutantMetrics: MetricKey[] = ["co", "no2", "so2", "pm25", "pm10", "co2", "nh3", "h2s"];
const cardClass = "min-w-0 rounded-xl border border-blue-100 bg-white p-5 shadow-sm";
const statusStyles: Record<ReadingStatus, string> = {
  Good: "bg-green-100 text-green-800",
  Moderate: "bg-indigo-100 text-indigo-800",
  Unhealthy: "bg-amber-100 text-amber-900",
  "Very Unhealthy": "bg-red-100 text-red-800",
  Dangerous: "bg-slate-200 text-slate-900",
};

function formatMeasurement(value: unknown, unit: string) {
  const number = toReadingNumber(value);
  return number === null ? "—" : `${number.toFixed(2)} ${unit}`;
}

export default function ReadingDetails() {
  const { thresholds } = useThresholds();
  const { pathname } = useLocation();
  const { readingId } = useParams();
  const [searchParams] = useSearchParams();
  const deviceId = searchParams.get("device") ?? "";
  const listPath = `${pathname.startsWith("/admin") ? "/admin" : "/user"}/dashboard/readings${searchParams.size ? `?${searchParams}` : ""}`;

  const [result, setResult] = useState<{ deviceId: string; device?: Device; readings?: Reading[]; error?: string } | null>(null);

  useEffect(() => {
    if (!deviceId) return;
    let cancelled = false;
    // Reuse the device and readings APIs, then select the saved row by its reading ID.
    void Promise.all([getDeviceById(deviceId), getDeviceReadings(deviceId)])
      .then(([device, readings]) => {
        if (!cancelled) setResult({ deviceId, device, readings });
      })
      .catch(() => {
        if (!cancelled) setResult({ deviceId, error: "Unable to load reading details." });
      });
    return () => { cancelled = true; };
  }, [deviceId]);

  const current = result?.deviceId === deviceId ? result : null;
  const reading = current?.readings?.find((item) => item.id === readingId);
  const device = current?.device;
  const category = reading?.aqiKey?.trim() ? normalizeReadingStatus(reading.aqiKey) : null;
  const badge = category && (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[category]}`}>
      {category}
    </span>
  );

  return (
    <div className="min-h-screen space-y-4 bg-[#f6f8fc] px-7 py-5 max-[650px]:px-4">
      <Link to={listPath} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-700">
        <ArrowLeft size={17} aria-hidden="true" /> Back to all readings
      </Link>

      {!reading ? (
        <p className={cardClass} role="status">
          {!deviceId ? "Device ID is missing from the reading URL." :
            current?.error ?? (current ? "The selected reading could not be found." : "Loading reading details...")}
        </p>
      ) : (
        <>
          <div className="grid gap-4 min-[1150px]:grid-cols-2">
            <section className={cardClass}>
              <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                <Info className="text-blue-600" size={20} aria-hidden="true" /> Reading Information
              </h2>
              <dl className="grid gap-x-5 sm:grid-cols-2">
                {[
                  ["Date", formatReadingDate(reading.recordedAt)],
                  ["Time", formatReadingTime(reading.recordedAt)],
                  ["Device", device?.name ?? reading.deviceId],
                  ["Location", device?.location ?? "—"],
                  ["AQI Category", badge || "—"],
                  ["Latitude", device?.latitude ?? "—"],
                  ["Longitude", device?.longitude ?? "—"],
                ].map(([label, value], index) => (
                  <div key={index} className="flex items-center justify-between gap-3 border-b border-slate-100 py-2 text-sm">
                    <dt className="shrink-0 text-slate-500">{label}</dt>
                    <dd className="min-w-0 break-words text-right font-medium text-slate-800">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className={cardClass}>
              <div className="grid h-full gap-4 rounded-xl bg-amber-50/70 p-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div className="text-center">
                  <h2 className="font-semibold text-slate-800">Overall Air Quality (AQI)</h2>
                  <p className="my-2 text-5xl font-bold tabular-nums text-amber-800">
                    {toReadingNumber(reading.aqi) ?? "—"}
                  </p>
                  {badge}
                </div>
                <div className="border-t border-amber-200 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                  <h2 className="font-semibold text-slate-800">AQI Message</h2>
                  <p className="mt-2 break-words text-sm leading-6 text-slate-700">{reading.aqiMessage?.trim() || "No AQI message available."}</p>
                </div>
              </div>
            </section>
          </div>

          <section className={cardClass}>
            <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
              <Layers className="text-blue-600" size={20} aria-hidden="true" /> Pollutant Readings
            </h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 min-[1550px]:grid-cols-8">
              {pollutantMetrics.map((metric) => (
                <RealtimeReadingCard key={metric} metric={metric}
                  label={metricInformation[metric].label} unit={metricInformation[metric].unit}
                  value={getReadingMetricValue(reading, metric)} thresholds={thresholds[metric] ?? []} />
              ))}
            </div>
          </section>

          <div className="grid gap-4 min-[1150px]:grid-cols-2">
            <section className={cardClass}>
              <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                <Leaf className="text-blue-600" size={20} aria-hidden="true" /> Environmental
              </h2>
              <MeasurementList items={[
                ["Temperature", formatMeasurement(reading.temperature, "°C")],
                ["Humidity", formatMeasurement(reading.humidity, "%")],
                ["Wind Speed", formatMeasurement(reading.windSpeed, "m/s")],
              ]} />
            </section>
            <section className={cardClass}>
              <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                <Activity className="text-blue-600" size={20} aria-hidden="true" /> Noise Measurements
              </h2>
              <MeasurementList items={[["Leq", "—"], ["Lmin", "—"], ["Lmax", "—"]]} />
            </section>
          </div>
        </>
      )}
    </div>
  );
}

function MeasurementList({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid gap-2 rounded-xl bg-slate-50 p-2 min-[450px]:grid-cols-3">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-lg border border-slate-100 bg-white p-3">
          <dt className="text-xs text-slate-500">{label}</dt>
          <dd className="mt-1 font-semibold tabular-nums text-slate-800">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
