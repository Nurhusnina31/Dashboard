import type {
  DashboardReading,
  MetricKey,
} from "../../data/mockDashboard"

import {
  metricInformation,
} from "../../data/mockDashboard"

import {
  mockThresholds,
} from "../../data/mockThresholds"

import RealtimeReadingCard
  from "../widgets/realtimeReadingCard"


type DashboardRealtimeSectionProps = {
  reading: DashboardReading | null

  selectedMetric: MetricKey

  onMetricSelect: (
    metric: MetricKey
  ) => void
}


function DashboardRealtimeSection({
  reading,
  selectedMetric,
  onMetricSelect,
}: DashboardRealtimeSectionProps) {


  /*
    =====================================
    PARAMETERS SHOWN ON DASHBOARD
    =====================================
  */

  const realtimeMetrics: MetricKey[] = [
    "co",
    "no2",
    "so2",
    "pm25",
    "pm10",
    "co2",
    "nh3",
    "h2s",
  ]


  return (

    <div
      className="
        flex
        h-[420px]
        min-h-0
        w-full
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
            Real-Time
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
            Current readings from live data
          </p>

        </div>



        {/* LIVE BADGE */}

        <span
          className="
            flex
            items-center
            gap-1.5

            rounded-lg
            bg-green-50

            px-2.5
            py-1.5

            text-[11px]
            font-medium
            text-green-600
          "
        >

          <span
            className="
              h-[7px]
              w-[7px]
              rounded-full
              bg-green-500
            "
          />

          Live

        </span>

      </div>



      {/* =====================================
          READING CARDS
      ====================================== */}

      {reading ? (

        <div
          className="
            grid
            min-h-0
            flex-1
            grid-cols-2
            gap-2.5

            overflow-y-auto
            overflow-x-hidden

            pr-[5px]

            max-[1150px]:grid-cols-4
            max-[1150px]:overflow-y-visible

            max-[850px]:grid-cols-2
            max-[650px]:grid-cols-2

            [&::-webkit-scrollbar]:w-[5px]

            [&::-webkit-scrollbar-track]:bg-transparent

            [&::-webkit-scrollbar-thumb]:rounded-full
            [&::-webkit-scrollbar-thumb]:bg-[#d0d5dd]

            hover:[&::-webkit-scrollbar-thumb]:bg-[#98a2b3]
          "
        >

          {realtimeMetrics.map(
            (metric) => {

              const info =
                metricInformation[
                  metric
                ]


              return (

                <RealtimeReadingCard
                  key={metric}

                  metric={metric}

                  label={
                    info.label
                  }

                  unit={
                    info.unit
                  }

                  value={
                    reading.values[
                      metric
                    ]
                  }

                  thresholds={
                    mockThresholds[
                      metric
                    ] ?? []
                  }

                  selected={
                    selectedMetric ===
                    metric
                  }

                  onClick={() =>
                    onMetricSelect(
                      metric
                    )
                  }
                />

              )

            }
          )}

        </div>

      ) : (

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

          No readings available for
          this device and date range.

        </div>

      )}

    </div>

  )
}


export default DashboardRealtimeSection