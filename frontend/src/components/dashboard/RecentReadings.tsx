import { ArrowRight } from "lucide-react";

import type { Reading } from "../../services/reading.service";

import ReadingRow from "../readings/ReadingRow";
import DateFilter from "../widgets/filters/DateFilter";

type RecentReadingsProps = {
  readings: Reading[];

  deviceName?: string;

  location?: string;
  historyDate: string;
  onHistoryDateChange: (value: string) => void;

  onViewAll: () => void;
};

function RecentReadings({
  readings,
  deviceName = "-",
  location = "-",
  historyDate,
  onHistoryDateChange,
  onViewAll,
}: RecentReadingsProps) {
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

        <div className="flex max-w-full flex-wrap items-end gap-2">
          <DateFilter
            label="Date"
            value={historyDate}
            onChange={onHistoryDateChange}
            size="sm"
            className="w-[150px] max-w-full"
          />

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
          "
            onClick={onViewAll}
          >
            View all readings
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <div
        role="region"
        aria-label="Recent reading parameters"
        tabIndex={readings.length > 0 ? 0 : undefined}
        className="
          flex
          min-h-0
          flex-1
          flex-col
          gap-[9px] overflow-auto [container-type:inline-size] [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent]
        "
      >
        {readings.map((reading) => (
          <ReadingRow
            key={reading.id}
            reading={reading}
            deviceName={deviceName}
            location={location}
            variant="compact"
          />
        ))}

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
