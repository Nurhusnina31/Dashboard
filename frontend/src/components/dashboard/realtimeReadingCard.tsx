import type {
  MetricKey,
  ReadingStatus,
  ThresholdLevel,
} from "../../data/mockDashboard"

import "./realtimeReadingCard.css"


type RealtimeReadingCardProps = {
  metric: MetricKey
  label: string
  unit: string

  value: number

  thresholds?: ThresholdLevel[]

  selected?: boolean

  onClick?: () => void
}


function RealtimeReadingCard({
  label,
  unit,
  value,
  thresholds = [],
  selected = false,
  onClick,
}: RealtimeReadingCardProps) {


  /*
    =====================================
    FORMAT VALUE
    =====================================
  */

  const formattedValue =
    Number(value).toFixed(2)



  /*
    =====================================
    GET CONDITION
    =====================================
  */

  const getCondition = () => {

    if (
      thresholds.length === 0
    ) {
      return null
    }


    const matchedThreshold =
      thresholds.find(
        (threshold) =>
          value >= threshold.min &&
          value <= threshold.max
      )


    return (
      matchedThreshold?.status ??
      null
    )
  }



  /*
    =====================================
    CONDITION CLASS
    =====================================
  */

  const getConditionClass = (
    status: ReadingStatus | null
  ) => {

    if (!status) {
      return "metric-neutral"
    }


    return `metric-${status
      .toLowerCase()
      .replaceAll(" ", "-")}`
  }



  /*
    =====================================
    RING PROGRESS
    =====================================
  */

  const getProgress = () => {

    if (
      thresholds.length === 0
    ) {
      return 0
    }


    const levelIndex =
      thresholds.findIndex(
        (threshold) =>
          value >= threshold.min &&
          value <= threshold.max
      )


    if (levelIndex === -1) {

      const lastThreshold =
        thresholds[
          thresholds.length - 1
        ]


      return value >
        lastThreshold.max
          ? 100
          : 0
    }


    const currentLevel =
      thresholds[levelIndex]


    const range =
      currentLevel.max -
      currentLevel.min


    const positionInRange =
      range > 0
        ? (
            value -
            currentLevel.min
          ) / range
        : 0


    const sectionSize =
      100 /
      thresholds.length


    const progress =
      levelIndex *
        sectionSize +
      positionInRange *
        sectionSize


    return Math.min(
      100,
      Math.max(
        0,
        progress
      )
    )
  }



  const condition =
    getCondition()


  const conditionClass =
    getConditionClass(
      condition
    )


  const progress =
    getProgress()



  return (

    <button
      type="button"

      className={
        selected
          ? "realtime-reading selected-reading"
          : "realtime-reading"
      }

      onClick={onClick}
    >


      {/* PARAMETER + CONDITION */}

      <div className="realtime-reading-header">

        <strong className="realtime-parameter-name">

          {label}

        </strong>


        <span
          className={`
            realtime-condition
            ${conditionClass}
          `}
        >

          {
            condition ??
            "No threshold"
          }

        </span>

      </div>



      {/* PROGRESS RING */}

      <div
        className={`
          realtime-value-ring
          ${conditionClass}
        `}

        style={{
          "--ring-progress":
            `${progress * 3.6}deg`,
        } as React.CSSProperties}
      >

        <div className="realtime-value-ring-inner">

          <span className="realtime-value">

            {formattedValue}

          </span>

        </div>

      </div>



      {/* UNIT */}

      <small className="realtime-unit">

        {unit}

      </small>


    </button>

  )
}


export default RealtimeReadingCard