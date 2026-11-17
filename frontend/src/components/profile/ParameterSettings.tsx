import {
  Pencil,
  MoreVertical,
} from "lucide-react"

import type {
  ParameterData,
} from "../../types/profile"


type ParameterSettingsProps = {

  parameters:
    ParameterData[]

  openMenuId:
    number | null

  onToggleMenu:
    (id: number | null) => void

  onEditParameter:
    (parameter: ParameterData) => void

}


function ParameterSettings({
  parameters,
  openMenuId,
  onToggleMenu,
  onEditParameter,
}: ParameterSettingsProps) {


  return (

    <div
      className="
        rounded-xl

        border
        border-[#edf0f5]

        bg-white

        p-[22px]

        shadow-[0_2px_8px_rgba(15,23,42,0.04)]
      "
    >


      {/* =========================
          HEADER
      ========================== */}

      <div
        className="
          mb-[18px]
        "
      >

        <h3
          className="
            m-0

            text-base
            font-semibold
            text-[#344054]
          "
        >
          Monitoring Parameters
        </h3>


        <p
          className="
            mt-1
            mb-0

            text-[11px]
            text-[#98a2b3]
          "
        >
          Measurement parameters available
          for air quality monitoring.
        </p>

      </div>



      {/* =========================
          PARAMETERS TABLE
      ========================== */}

      <div
        className="
          w-full
          overflow-x-auto
        "
      >

        <table
          className="
            w-full
            border-collapse
          "
        >


          <thead>

            <tr
              className="
                bg-slate-50
              "
            >


              <th
                className="
                  w-[52px]

                  border-b
                  border-[#e5e7eb]

                  px-[14px]
                  py-3

                  text-left
                  text-[10px]
                  font-semibold
                  text-[#667085]
                "
              >
              </th>


              <th
                className="
                  border-b
                  border-[#e5e7eb]

                  px-[14px]
                  py-3

                  text-left
                  text-[10px]
                  font-semibold
                  text-[#667085]
                "
              >
                Parameter
              </th>


              <th
                className="
                  border-b
                  border-[#e5e7eb]

                  px-[14px]
                  py-3

                  text-left
                  text-[10px]
                  font-semibold
                  text-[#667085]
                "
              >
                Formula
              </th>


              <th
                className="
                  border-b
                  border-[#e5e7eb]

                  px-[14px]
                  py-3

                  text-left
                  text-[10px]
                  font-semibold
                  text-[#667085]
                "
              >
                Unit
              </th>


            </tr>

          </thead>



          <tbody>

            {
              parameters.map(
                (parameter) => (

                  <tr
                    key={
                      parameter.id
                    }

                    className="
                      transition-colors
                      duration-200

                      hover:bg-[#fafcff]
                    "
                  >


                    {/* ACTION MENU */}

                    <td
                      className="
                        relative
                        w-[52px]

                        border-b
                        border-[#f1f3f6]

                        p-[14px]

                        text-[11px]
                        text-[#475467]
                      "
                    >


                      <button
                        type="button"

                        className="
                          inline-flex
                          h-[34px]
                          w-[34px]

                          cursor-pointer

                          items-center
                          justify-center

                          rounded-[7px]

                          border-0
                          bg-transparent

                          text-[#667085]

                          transition-colors
                          duration-200

                          hover:bg-slate-100
                          hover:text-blue-600
                        "

                        aria-label={
                          `Options for ${parameter.name}`
                        }

                        onClick={() =>

                          onToggleMenu(

                            openMenuId ===
                              parameter.id

                              ? null

                              : parameter.id

                          )

                        }
                      >

                        <MoreVertical
                          size={18}
                        />

                      </button>



                      {
                        openMenuId ===
                          parameter.id && (

                          <div
                            className="
                              absolute
                              top-10
                              left-2

                              z-30

                              min-w-[200px]

                              rounded-[9px]

                              border
                              border-[#e4e7ec]

                              bg-white

                              p-1.5

                              shadow-[0_10px_24px_rgba(15,23,42,0.12)]
                            "
                          >

                            <button
                              type="button"

                              className="
                                flex
                                w-full

                                cursor-pointer

                                items-center
                                gap-2

                                rounded-md

                                border-0
                                bg-transparent

                                px-2.5
                                py-[9px]

                                text-left
                                text-xs
                                font-medium
                                text-[#344054]

                                transition-colors
                                duration-200

                                hover:bg-slate-50
                                hover:text-blue-600
                              "

                              onClick={() =>
                                onEditParameter(
                                  parameter
                                )
                              }
                            >

                              <Pencil
                                size={14}
                              />

                              Edit Unit & Precision

                            </button>

                          </div>

                        )
                      }


                    </td>



                    {/* PARAMETER */}

                    <td
                      className="
                        border-b
                        border-[#f1f3f6]

                        p-[14px]

                        text-[11px]
                        text-[#475467]
                      "
                    >

                      <div
                        className="
                          flex
                          items-center
                          gap-2

                          font-semibold
                          text-[#344054]
                        "
                      >

                        <span
                          className="
                            h-[7px]
                            w-[7px]

                            shrink-0

                            rounded-full

                            bg-blue-600
                          "
                        />

                        {parameter.name}

                      </div>

                    </td>



                    {/* FORMULA */}

                    <td
                      className="
                        border-b
                        border-[#f1f3f6]

                        p-[14px]

                        text-[11px]
                        text-[#475467]
                      "
                    >

                      <span
                        className="
                          text-[13px]
                          text-[#475467]
                        "
                      >

                        {parameter.formula}

                      </span>

                    </td>



                    {/* UNIT */}

                    <td
                      className="
                        border-b
                        border-[#f1f3f6]

                        p-[14px]

                        text-[11px]
                        text-[#475467]
                      "
                    >

                      <span
                        className="
                          inline-block

                          rounded-md

                          bg-blue-50

                          px-2
                          py-1

                          font-semibold
                          text-blue-600
                        "
                      >

                        {parameter.unit}

                      </span>

                    </td>


                  </tr>

                )
              )
            }

          </tbody>


        </table>

      </div>


    </div>

  )
}


export default ParameterSettings