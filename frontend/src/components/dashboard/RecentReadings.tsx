import { ArrowRight } from "lucide-react";

import type { DashboardReading } from "../../data/mockDashboard";

import ReadingRow from "../readings/ReadingRow";

type RecentReadingsProps = {
  /*
    These readings are supplied by DashboardPage.

    DashboardPage is already loading them
    from the Reading backend.
  */
  readings: DashboardReading[];

  onViewAll: () => void;
};

function RecentReadings({ readings, onViewAll }: RecentReadingsProps) {
  return (
    <section
      className="
        flex
        h-[420px]
        min-h-0
        flex-col
        overflow-hidden

        rounded-xl
        border
        border-[#edf0f5]
        bg-white

        p-5

        shadow-[0_2px_8px_rgba(15,23,42,0.04)]

        max-[1150px]:h-auto
      "
    >
      {/* ===================================
          HEADER
      ==================================== */}

      <div
        className="
          mb-[14px]
          flex
          items-center
          justify-between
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
            Recent Readings
          </h2>

          <p
            className="
              mt-[3px]
              mb-0
              text-xs
              text-[#98a2b3]
            "
          >
            Latest recorded sensor readings
          </p>
        </div>

        {/* VIEW ALL */}

        <button
          type="button"
          className="
            inline-flex
            h-9
            cursor-pointer
            items-center
            justify-center
            gap-[7px]

            whitespace-nowrap

            rounded-lg
            border
            border-[#dce3ec]
            bg-slate-50

            px-[13px]

            text-xs
            font-semibold
            text-[#344054]

            transition-all
            duration-200

            hover:translate-x-0.5
            hover:border-blue-200
            hover:bg-blue-50
            hover:text-blue-600

            active:translate-x-px
          "
          onClick={onViewAll}
        >
          View all readings
          <ArrowRight size={15} />
        </button>
      </div>

      {/* ===================================
          READING ROWS
      ==================================== */}

      <div
        className="
          flex
          min-h-0
          flex-1
          flex-col
          gap-[9px]
        "
      >
        {readings.map((reading) => (
          <ReadingRow key={reading.id} reading={reading} variant="compact" />
        ))}

        {/* EMPTY STATE */}

        {readings.length === 0 && (
          <div
            className="
              flex
              min-h-[120px]
              items-center
              justify-center

              text-[11px]
              text-[#98a2b3]
            "
          >
            No readings found.
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentReadings;
