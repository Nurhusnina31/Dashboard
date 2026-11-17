import {
  mockActivityLogs,
} from "../../data/mockActivityLogs"


/*
  =====================================
  ACTIVITY LOG TYPE
  =====================================

  This automatically gets the type of
  one object inside mockActivityLogs.

  Later, when backend integration starts,
  we can move this into something like:

    src/types/activityLog.ts
*/

type ActivityLog =
  (typeof mockActivityLogs)[number]


type ActivityLogRowProps = {

  log:
    ActivityLog

}


function ActivityLogRow({
  log,
}: ActivityLogRowProps) {


  /*
    =====================================
    BACKEND / API LATER
    =====================================

    Do NOT fetch activity logs here.

    ActivityLogs.tsx should handle:
    - fetching logs
    - filtering
    - search
    - URL user filter
    - loading/error state

    This component only displays
    one activity log row.
  */


  return (

    <tr
      className="
        transition-colors
        duration-150

        hover:bg-[#fafcff]
      "
    >


      {/* =====================================
          USER
      ====================================== */}

      <td
        className="
          border-b
          border-[#f0f2f5]

          px-2.5
          py-[13px]

          align-middle

          text-xs
          leading-[1.5]
          text-[#475467]
        "
      >

        <strong
          className="
            whitespace-nowrap

            text-xs
            font-semibold
            text-[#344054]
          "
        >
          {log.user}
        </strong>

      </td>



      {/* =====================================
          ROLE
      ====================================== */}

      <td
        className="
          border-b
          border-[#f0f2f5]

          px-2.5
          py-[13px]

          align-middle

          text-xs
          leading-[1.5]
          text-[#475467]
        "
      >

        <span
          className={`
            inline-flex
            items-center

            rounded-full

            px-[9px]
            py-[5px]

            text-[11px]
            font-semibold

            ${
              log.role === "Admin"

                ? `
                    bg-indigo-50
                    text-indigo-600
                  `

                : `
                    bg-slate-100
                    text-[#475467]
                  `
            }
          `}
        >

          {log.role}

        </span>

      </td>



      {/* =====================================
          ACTION
      ====================================== */}

      <td
        className="
          border-b
          border-[#f0f2f5]

          px-2.5
          py-[13px]

          align-middle

          text-xs
          font-medium
          leading-[1.5]
          text-[#344054]
        "
      >
        {log.action}
      </td>



      {/* =====================================
          MODULE
      ====================================== */}

      <td
        className="
          border-b
          border-[#f0f2f5]

          px-2.5
          py-[13px]

          align-middle

          text-xs
          leading-[1.5]
          text-[#475467]
        "
      >

        <span
          className="
            inline-flex
            items-center

            whitespace-nowrap

            rounded-md

            bg-slate-100

            px-2
            py-[5px]

            text-[11px]
            font-medium
            text-[#475467]
          "
        >
          {log.module}
        </span>

      </td>



      {/* =====================================
          DESCRIPTION
      ====================================== */}

      <td
        className="
          max-w-[300px]

          border-b
          border-[#f0f2f5]

          px-2.5
          py-[13px]

          align-middle

          text-xs
          leading-[1.5]
          text-[#667085]
        "
      >
        {log.description}
      </td>



      {/* =====================================
          STATUS
      ====================================== */}

      <td
        className="
          border-b
          border-[#f0f2f5]

          px-2.5
          py-[13px]

          align-middle

          text-xs
          leading-[1.5]
          text-[#475467]
        "
      >

        <span
          className={`
            inline-flex
            min-w-[62px]

            items-center
            justify-center

            rounded-full

            px-[9px]
            py-[5px]

            text-[11px]
            font-semibold

            ${
              log.status === "Success"

                ? `
                    bg-green-100
                    text-green-600
                  `

                : `
                    bg-red-100
                    text-red-600
                  `
            }
          `}
        >

          {log.status}

        </span>

      </td>



      {/* =====================================
          DATE
      ====================================== */}

      <td
        className="
          whitespace-nowrap

          border-b
          border-[#f0f2f5]

          px-2.5
          py-[13px]

          align-middle

          text-xs
          leading-[1.5]
          text-[#667085]
        "
      >
        {log.date}
      </td>



      {/* =====================================
          TIME
      ====================================== */}

      <td
        className="
          whitespace-nowrap

          border-b
          border-[#f0f2f5]

          px-2.5
          py-[13px]

          align-middle

          text-xs
          leading-[1.5]
          text-[#667085]
        "
      >
        {log.time}
      </td>


    </tr>

  )
}


export default ActivityLogRow