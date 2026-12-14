import { Activity } from "lucide-react";

import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

import { pollutionRoseData } from "../../data/mockDashboard";

function PollutionRose() {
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
            Pollution Rose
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
            Air pollution distribution
          </p>
        </div>

        <Activity size={19} />
      </div>

      {/* =====================================
          POLLUTION ROSE CONTENT
      ====================================== */}

      <div
        className="
          flex
          items-center

          gap-5

          max-[650px]:flex-col
        "
      >
        {/* CHART */}

        <div
          className="
            h-[210px]
            w-[210px]
            shrink-0

            rounded-full

            bg-[#fafcff]
          "
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={pollutionRoseData} outerRadius="70%">
              <PolarGrid />

              <PolarAngleAxis
                dataKey="direction"
                tick={{
                  fontSize: 9,
                }}
              />

              <PolarRadiusAxis angle={90} tick={false} axisLine={false} />

              <Radar
                name="Pollution"
                dataKey="value"
                stroke="#2563eb"
                fill="#2563eb"
                fillOpacity={0.45}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* =====================================
            POLLUTION STATUS LEGEND
        ====================================== */}

        <div
          className="
            flex
            flex-col

            gap-[9px]
          "
        >
          {/* DANGEROUS */}

          <span
            className="
              flex
              items-center

              gap-2

              text-[11px]
              text-[#667085]
            "
          >
            <i
              className="
                h-2
                w-2
                shrink-0

                rounded-full

                bg-[#111827]
              "
            />
            Dangerous
          </span>

          {/* VERY UNHEALTHY */}

          <span
            className="
              flex
              items-center

              gap-2

              text-[11px]
              text-[#667085]
            "
          >
            <i
              className="
                h-2
                w-2
                shrink-0

                rounded-full

                bg-[#ef4444]
              "
            />
            Very Unhealthy
          </span>

          {/* UNHEALTHY */}

          <span
            className="
              flex
              items-center

              gap-2

              text-[11px]
              text-[#667085]
            "
          >
            <i
              className="
                h-2
                w-2
                shrink-0

                rounded-full

                bg-[#f59e0b]
              "
            />
            Unhealthy
          </span>

          {/* MODERATE */}

          <span
            className="
              flex
              items-center

              gap-2

              text-[11px]
              text-[#667085]
            "
          >
            <i
              className="
                h-2
                w-2
                shrink-0

                rounded-full

                bg-[#6366f1]
              "
            />
            Moderate
          </span>

          {/* GOOD */}

          <span
            className="
              flex
              items-center

              gap-2

              text-[11px]
              text-[#667085]
            "
          >
            <i
              className="
                h-2
                w-2
                shrink-0

                rounded-full

                bg-[#22c55e]
              "
            />
            Good
          </span>
        </div>
      </div>
    </div>
  );
}

export default PollutionRose;
