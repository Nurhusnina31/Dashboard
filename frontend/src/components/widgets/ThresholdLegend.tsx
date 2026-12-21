import type { ReadingStatus } from "../../data/mockDashboard";
import type { ThresholdBand } from "../../services/threshold.service";

const speedColors = [
  "bg-blue-700", "bg-blue-500", "bg-sky-400", "bg-cyan-400",
  "bg-teal-300", "bg-lime-300", "bg-yellow-300", "bg-amber-300",
  "bg-orange-400", "bg-orange-500", "bg-red-400", "bg-red-500", "bg-red-700",
];

const bandColors: Record<ReadingStatus, string> = {
  Good: "bg-emerald-700 text-white",
  Moderate: "bg-indigo-700 text-white",
  Unhealthy: "bg-amber-300 text-slate-950",
  "Very Unhealthy": "bg-red-700 text-white",
  Dangerous: "bg-slate-900 text-white",
};

type ThresholdLegendProps = {
  bands: ThresholdBand<string>[];
  metricLabel: string;
  variant?: "status" | "speed";
  emptyMessage?: string;
};

export default function ThresholdLegend({
  bands,
  metricLabel,
  variant = "status",
  emptyMessage = "No thresholds configured for this parameter.",
}: ThresholdLegendProps) {
  if (bands.length === 0) {
    return <p className="m-0 text-xs text-slate-500" role="status">{emptyMessage}</p>;
  }

  const isSpeed = variant === "speed";
  return (
    <div className="min-w-0 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50">
      <ul aria-label={`${metricLabel} threshold ranges`} className="m-0 flex list-none p-0">
        {bands.map(({ status, minInclusive, maxExclusive, unit }, index) => {
          const previousEnd = bands[index - 1]?.maxExclusive;
          const isLast = index === bands.length - 1;
          // Show a shared boundary once. If the ranges have a gap, show both limits.
          const startLabel = previousEnd != null && previousEnd !== minInclusive
            ? `${previousEnd} / ${minInclusive}`
            : minInclusive;

          return (
            <li key={minInclusive} className={`flex-1 text-xs ${isSpeed ? "min-w-6" : "min-w-[104px]"}`}>
              <span className="sr-only">
                {isSpeed ? "Wind speed" : status}: {minInclusive} inclusive
                {maxExclusive === null ? " and above" : ` to ${maxExclusive} exclusive`}
                {unit && ` ${unit}`}
              </span>
              <span aria-hidden="true" className={`flex min-h-8 items-center justify-center whitespace-nowrap px-2 py-1 font-semibold ${isSpeed ? speedColors[Math.min(index, speedColors.length - 1)] : bandColors[status as ReadingStatus] ?? "bg-slate-200 text-slate-900"}`}>
                {!isSpeed && status}
              </span>
              <div aria-hidden="true" className="relative h-7 whitespace-nowrap font-medium tabular-nums text-slate-600">
                <span className={`absolute top-1.5 ${index === 0 ? "left-1.5" : "left-0 -translate-x-1/2"}`}>
                  {startLabel}
                </span>
                {isLast && (
                  <span className="absolute right-1.5 top-1.5">
                    {maxExclusive ?? "\u221e"}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
