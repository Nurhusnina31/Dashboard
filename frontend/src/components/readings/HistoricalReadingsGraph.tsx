import { useId, useMemo, useState } from "react";
import { metricInformation, type MetricKey } from "../../data/mockDashboard";
import type { Reading } from "../../services/reading.service";
import { formatReadingDate, formatReadingTime, getReadingMetricValue } from "../../utils/reading.utils";
import ParameterTrendChart from "../widgets/ParameterTrendChart";

const metrics: MetricKey[] = ["aqi", "co", "no2", "so2", "pm25", "pm10", "co2", "nh3", "h2s"];

export default function HistoricalReadingsGraph({ readings }: { readings: Reading[] }) {
  const selectId = useId();
  const [metric, setMetric] = useState<MetricKey>("aqi");
  const { label, unit } = metricInformation[metric];

  // Plot saved API readings from the full filtered set, across all table pages.
  const points = useMemo(() => readings.flatMap((reading) => {
    const value = getReadingMetricValue(reading, metric);
    const timestamp = Date.parse(reading.recordedAt);
    if (value === null || !Number.isFinite(timestamp)) return [];
    return [{
      timestamp, value,
      time: `${formatReadingDate(reading.recordedAt)} ${formatReadingTime(reading.recordedAt)}`,
    }];
  }).sort((a, b) => a.timestamp - b.timestamp), [readings, metric]);

  return (
    <section id="historical-readings-graph" className="mb-4 rounded-xl border border-blue-100 bg-white p-4" aria-label="Historical graph">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-slate-800">Historical Graph</h3>
        <label htmlFor={selectId} className="flex items-center gap-2 text-sm text-slate-600">
          Parameter
          <select id={selectId} value={metric} onChange={(event) => setMetric(event.target.value as MetricKey)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2">
            {metrics.map((key) => <option key={key} value={key}>{metricInformation[key].label}</option>)}
          </select>
        </label>
      </div>
      <ParameterTrendChart data={points} label={label} unit={unit} useTimeAxis
        emptyMessage={`No ${label} values are available for this selection.`} />
    </section>
  );
}
