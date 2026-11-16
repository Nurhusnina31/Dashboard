import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"


type ParameterTrendPoint = {
  time: string
  value: number
}


type ParameterTrendChartProps = {
  data: ParameterTrendPoint[]

  label: string
  unit: string

  containerClassName?: string

  emptyMessage?: string
}


function ParameterTrendChart({
  data,
  label,
  unit,
  containerClassName = "h-[280px] p-[14px]",
  emptyMessage = "No graph data available.",
}: ParameterTrendChartProps) {

  return (

    <div
      className={`
        w-full
        box-border
        rounded-[10px]
        bg-slate-50

        ${containerClassName}
      `}
    >

      {data.length > 0 ? (

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart
            data={data}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />


            <XAxis
              dataKey="time"
            />


            <YAxis />


            <Tooltip
              formatter={(value) => [
                `${value} ${unit}`,
                label,
              ]}
            />


            <Line
              type="monotone"

              dataKey="value"

              stroke="#2563eb"

              strokeWidth={2.5}

              dot={{
                r: 3,
              }}

              activeDot={{
                r: 5,
              }}
            />

          </LineChart>

        </ResponsiveContainer>

      ) : (

        <div
          className="
            flex
            h-full
            min-h-[120px]
            items-center
            justify-center

            text-[11px]
            text-[#98a2b3]
          "
        >

          {emptyMessage}

        </div>

      )}

    </div>

  )
}


export default ParameterTrendChart