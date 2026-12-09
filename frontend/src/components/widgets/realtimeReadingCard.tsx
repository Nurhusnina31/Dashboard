import type { MetricKey, ReadingStatus } from "../../data/mockDashboard";

/*
  Threshold structure used by this card.

  We define it here because ThresholdLevel is
  not exported from mockDashboard.ts.
*/
type ThresholdLevel = {
  min: number;
  max: number;
  status: ReadingStatus;
};

type RealtimeReadingCardProps = {
  metric: MetricKey;

  label: string;
  unit: string;

  /*
    Real backend data can be null when
    a parameter is unavailable.
  */
  value: number | null;

  thresholds?: ThresholdLevel[];

  selected?: boolean;

  onClick?: () => void;
};

function RealtimeReadingCard({
  metric,
  label,
  unit,
  value,
  thresholds = [],
  selected = false,
  onClick,
}: RealtimeReadingCardProps) {
  /*
    =====================================
    CHECK WHETHER VALUE EXISTS
    =====================================
  */

  const hasValue = value !== null;

  /*
    =====================================
    FORMAT VALUE
    =====================================
  */

  const formattedValue = hasValue ? value.toFixed(2) : "-";

  /*
    =====================================
    GET CONDITION
    =====================================
  */

  const getCondition = (): ReadingStatus | null => {
    /*
      If there is no sensor value,
      there cannot be a health condition.
    */
    if (!hasValue || thresholds.length === 0) {
      return null;
    }

    const matchedThreshold = thresholds.find(
      (threshold) => value >= threshold.min && value <= threshold.max,
    );

    return matchedThreshold?.status ?? null;
  };

  /*
    =====================================
    RING PROGRESS
    =====================================
  */

  const getProgress = () => {
    /*
      No measurement = no progress.
    */
    if (!hasValue || thresholds.length === 0) {
      return 0;
    }

    const levelIndex = thresholds.findIndex(
      (threshold) => value >= threshold.min && value <= threshold.max,
    );

    if (levelIndex === -1) {
      const lastThreshold = thresholds[thresholds.length - 1];

      return value > lastThreshold.max ? 100 : 0;
    }

    const currentLevel = thresholds[levelIndex];

    const range = currentLevel.max - currentLevel.min;

    const positionInRange = range > 0 ? (value - currentLevel.min) / range : 0;

    const sectionSize = 100 / thresholds.length;

    const progress = levelIndex * sectionSize + positionInRange * sectionSize;

    return Math.min(100, Math.max(0, progress));
  };

  /*
    =====================================
    CONDITION STYLE
    =====================================
  */

  const conditionStyles: Record<
    ReadingStatus | "neutral",
    {
      badge: string;
      ringColor: string;
      value: string;
    }
  > = {
    Good: {
      badge: "bg-[#dcfce7] text-[#16a34a]",

      ringColor: "#22c55e",

      value: "text-[#15803d]",
    },

    Moderate: {
      badge: "bg-[#e0e7ff] text-[#4f46e5]",

      ringColor: "#6366f1",

      value: "text-[#4f46e5]",
    },

    Unhealthy: {
      badge: "bg-[#fef3c7] text-[#d97706]",

      ringColor: "#f59e0b",

      value: "text-[#b45309]",
    },

    "Very Unhealthy": {
      badge: "bg-[#fee2e2] text-[#dc2626]",

      ringColor: "#ef4444",

      value: "text-[#dc2626]",
    },

    Dangerous: {
      badge: "bg-[#e5e7eb] text-[#111827]",

      ringColor: "#111827",

      value: "text-[#111827]",
    },

    neutral: {
      badge: "bg-[#f1f5f9] text-[#667085]",

      ringColor: "#94a3b8",

      value: "text-[#344054]",
    },
  };

  const condition = getCondition();

  const progress = getProgress();

  const conditionStyle = conditionStyles[condition ?? "neutral"];

  const progressDegrees = progress * 3.6;

  return (
    <button
      type="button"
      data-metric={metric}
      aria-label={
        hasValue ? `${label}: ${formattedValue} ${unit}` : `${label}: No data`
      }
      onClick={onClick}
      className={`
        min-h-[145px]
        flex
        flex-col
        items-center
        justify-between
        gap-2

        rounded-xl
        border
        p-[13px]

        cursor-pointer

        transition-all
        duration-200

        hover:-translate-y-0.5
        hover:border-blue-200
        hover:shadow-[0_6px_16px_rgba(15,23,42,0.06)]

        ${
          selected
            ? `
                border-blue-600
                bg-blue-50
                shadow-[0_0_0_2px_rgba(37,99,235,0.08)]
              `
            : `
                border-[#e3e8ef]
                bg-slate-50
              `
        }
      `}
    >
      {/* =====================================
          PARAMETER + CONDITION
      ====================================== */}

      <div
        className="
          flex
          w-full
          items-center
          justify-between
          gap-2
        "
      >
        <strong
          className="
            text-xs
            font-semibold
            text-[#344054]
          "
        >
          {label}
        </strong>

        <span
          className={`
            whitespace-nowrap
            rounded-full
            px-[7px]
            py-1

            text-[9px]
            font-semibold

            ${conditionStyle.badge}
          `}
        >
          {!hasValue ? "No data" : (condition ?? "No threshold")}
        </span>
      </div>

      {/* =====================================
          PROGRESS RING
      ====================================== */}

      <div
        className="
          flex
          h-[76px]
          w-[76px]
          shrink-0
          -rotate-90
          items-center
          justify-center
          rounded-full
        "
        style={{
          background: `conic-gradient(
              ${conditionStyle.ringColor}
              0deg
              ${progressDegrees}deg,

              #e5e7eb
              ${progressDegrees}deg
              360deg
            )`,
        }}
      >
        <div
          className="
            flex
            h-[62px]
            w-[62px]
            rotate-90
            items-center
            justify-center
            rounded-full
            bg-white
          "
        >
          <span
            className={`
              text-center
              text-lg
              font-bold
              leading-none

              ${conditionStyle.value}
            `}
          >
            {formattedValue}
          </span>
        </div>
      </div>

      {/* =====================================
          UNIT
      ====================================== */}

      <small
        className="
          text-[10px]
          text-[#98a2b3]
        "
      >
        {hasValue ? unit : "No reading"}
      </small>
    </button>
  );
}

export default RealtimeReadingCard;
