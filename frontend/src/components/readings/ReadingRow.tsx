import { ChevronRight } from "lucide-react";

import { metricInformation } from "../../data/mockDashboard";

import type { MetricKey, ReadingStatus } from "../../data/mockDashboard";

import type { Reading } from "../../services/reading.service";

import {
  formatReadingDate,
  formatReadingTime,
  getReadingMetricValue,
  normalizeReadingStatus,
} from "../../utils/reading.utils";

type ReadingRowProps = {
  reading: Reading;

  deviceName?: string;

  location?: string;

  variant?: "compact" | "full";

  showDetailsButton?: boolean;

  onViewDetails?: () => void;
};

function ReadingRow({
  reading,
  deviceName = "-",
  location = "-",
  variant = "compact",
  showDetailsButton = false,
  onViewDetails,
}: ReadingRowProps) {
  const statusStyles: Record<ReadingStatus, string> = {
    Good: "bg-[#dcfce7] text-[#16a34a]",

    Moderate: "bg-[#e0e7ff] text-[#4f46e5]",

    Unhealthy: "bg-[#fef3c7] text-[#d97706]",

    "Very Unhealthy": "bg-[#fee2e2] text-[#dc2626]",

    Dangerous: "bg-[#e5e7eb] text-[#111827]",
  };

  const formatValue = (value: number | null) => {
    if (value === null) {
      return "-";
    }

    return value.toFixed(2);
  };

  // Use the shared catalog so every parameter has a column in Recent Readings.
  const rowMetrics = variant === "compact"
    ? (Object.keys(metricInformation) as MetricKey[]).map((key) => ({ key, hideClass: "pl-2 max-[480px]:row-start-2" }))
    : [
        { key: "co", hideClass: "max-[650px]:hidden" },
        { key: "no2", hideClass: "max-[850px]:hidden" },
        { key: "pm25", hideClass: "max-[1150px]:hidden" },
        { key: "pm10", hideClass: "max-[1150px]:hidden" },
      ] satisfies { key: MetricKey; hideClass: string }[];

  const rowLayout =
    variant === "compact"
      ? "min-w-max shrink-0 grid-flow-col grid-cols-[275px] auto-cols-[105px] py-2.5 pr-3 max-[480px]:grid-cols-[105px] max-[480px]:grid-rows-[auto_auto]"
      : `
          grid-cols-[85px_105px_110px_repeat(4,minmax(75px,1fr))_120px]

          px-[14px]
          py-[14px]

          max-[1150px]:grid-cols-[75px_90px_100px_repeat(2,1fr)_110px]

          max-[850px]:grid-cols-[75px_90px_100px_1fr_105px]

          max-[650px]:grid-cols-2
          max-[650px]:gap-2
        `;

  const mainTextSize = variant === "compact" ? "text-xs" : "text-[13px]";

  const secondaryTextSize =
    variant === "compact" ? "text-[10px]" : "text-[11px]";

  const readingStatus = normalizeReadingStatus(reading.aqiKey);

  return (
    <div
      className={`
        grid
        items-center
        gap-2

        rounded-[10px]
        border
        border-[#e8ecf2]
        bg-white

        transition-all
        duration-200

        hover:border-[#d5dce7]
        hover:bg-[#fafcff]
        hover:shadow-[0_4px_12px_rgba(15,23,42,0.04)]

        ${rowLayout}
      `}
    >
      <div
        className={variant === "compact"
          ? "sticky left-0 z-10 grid self-stretch grid-cols-[70px_105px_1fr] items-center gap-2 border-r border-slate-200 bg-white px-3 max-[480px]:col-span-full max-[480px]:row-start-1 max-[480px]:w-[100cqw] max-[480px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] max-[480px]:border-r-0 max-[480px]:border-b max-[480px]:pb-2"
          : "contents"}
      >
        {/* TIME */}

        <div
          className="
            flex
            flex-col
            gap-0.5
          "
        >
          <strong
            className={`
              font-semibold
              text-[#344054]

              ${mainTextSize}
            `}
          >
            {formatReadingTime(reading.recordedAt)}
          </strong>

          <small
            className={`
              text-[#98a2b3]

              ${secondaryTextSize}
            `}
          >
            {formatReadingDate(reading.recordedAt)}
          </small>
        </div>

        {/* DEVICE / LOCATION */}

        <div
          className="
            flex
            flex-col
            gap-0.5
          "
        >
          <strong
            className={`
              font-semibold
              text-[#344054]

              ${mainTextSize}
            `}
          >
            {location}
          </strong>

          <small
            className={`
              text-[#98a2b3]

              ${secondaryTextSize}
            `}
          >
            {deviceName}
          </small>
        </div>

        {/* STATUS */}

        <span
          className={`
            w-fit
            rounded-full

            px-[9px]
            py-[5px]

            font-semibold

            ${
              variant === "compact"
                ? "text-[10px] max-[650px]:mt-[5px]"
                : "text-[11px]"
            }

            ${statusStyles[readingStatus]}
          `}
        >
          {readingStatus}
        </span>

      </div>

      {/* PARAMETERS */}

      {rowMetrics.map((metric) => (
        <ReadingValue
          key={metric.key}
          label={metricInformation[metric.key].label}
          value={formatValue(getReadingMetricValue(reading, metric.key))}
          variant={variant}
          hideClass={metric.hideClass}
        />
      ))}

      {showDetailsButton && (
        <button
          type="button"
          className="
            flex
            h-[38px]
            min-w-[105px]

            cursor-pointer

            items-center
            justify-center

            gap-1.5

            rounded-[7px]

            border
            border-[#d9dee8]

            bg-white

            px-3

            text-xs
            font-medium
            text-[#475467]

            transition-colors
            duration-200

            hover:border-[#183b70]
            hover:bg-[#183b70]
            hover:text-white

            max-[650px]:w-full
          "
          onClick={onViewDetails}
        >
          View details
          <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}

type ReadingValueProps = {
  label: string;

  value: string;

  variant: "compact" | "full";

  hideClass?: string;
};

function ReadingValue({
  label,
  value,
  variant,
  hideClass = "",
}: ReadingValueProps) {
  return (
    <div
      className={`
        flex
        flex-col
        gap-0.5

        ${hideClass}
      `}
    >
      <small
        className={`
          font-medium
          text-[#667085]

          ${variant === "compact" ? "text-[10px]" : "text-[11px]"}
        `}
      >
        {label}
      </small>

      <strong
        className={`
          font-semibold

          ${value === "-" ? "text-[#98a2b3]" : "text-blue-600"}

          ${variant === "compact" ? "text-xs" : "text-[13px]"}
        `}
      >
        {value}
      </strong>
    </div>
  );
}

export default ReadingRow;
