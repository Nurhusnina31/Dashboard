import type { ReactNode } from "react";
import { Wind } from "lucide-react";

function WindRose({ legend }: { legend: ReactNode }) {
  return (
    <div
      className="
        min-w-0

        rounded-xl

        border
        border-[#edf0f5]

        bg-white

        p-5

        shadow-[0_2px_8px_rgba(15,23,42,0.04)]
      "
    >
      {/* =====================================
          HEADER
      ====================================== */}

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
            Wind Rose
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
            Wind direction distribution
          </p>
        </div>

        <Wind size={19} />
      </div>

      {/* =====================================
          TEMPORARY WIND ROSE
          Real backend data will be added later.
      ====================================== */}

      <div
        className="
          relative

          mx-auto
          my-[18px]

          h-[175px]
          w-[175px]

          rounded-full

          border
          border-[#e5e7eb]

          bg-slate-50
        "
      >
        {/* NORTH */}

        <span
          className="
            absolute

            top-[5px]
            left-1/2

            -translate-x-1/2

            text-[9px]
            font-semibold
            text-[#667085]
          "
        >
          N
        </span>

        {/* EAST */}

        <span
          className="
            absolute

            top-1/2
            right-[7px]

            text-[9px]
            font-semibold
            text-[#667085]
          "
        >
          E
        </span>

        {/* SOUTH */}

        <span
          className="
            absolute

            bottom-[5px]
            left-1/2

            -translate-x-1/2

            text-[9px]
            font-semibold
            text-[#667085]
          "
        >
          S
        </span>

        {/* WEST */}

        <span
          className="
            absolute

            top-1/2
            left-[7px]

            text-[9px]
            font-semibold
            text-[#667085]
          "
        >
          W
        </span>

        {/* OUTER INNER CIRCLE */}

        <div
          className="
            absolute

            top-1/2
            left-1/2

            h-[95px]
            w-[95px]

            -translate-x-1/2
            -translate-y-1/2

            rounded-full

            border
            border-[#dbe2ea]
          "
        />

        {/* INNER CIRCLE */}

        <div
          className="
            absolute

            top-1/2
            left-1/2

            h-[50px]
            w-[50px]

            -translate-x-1/2
            -translate-y-1/2

            rounded-full

            border
            border-[#dbe2ea]
          "
        />

        {/* TEMPORARY WIND DIRECTION LINE */}

        <div
          className="
            absolute

            top-[22px]
            left-[70px]

            h-[65px]
            w-1

            origin-bottom

            rotate-[25deg]

            rounded-[10px]

            bg-blue-600
          "
        />
      </div>
      <div className="mt-4">{legend}</div>
    </div>
  );
}

export default WindRose;
