import {
  useEffect,
  useState,
} from "react"

import type {
  ParameterData,
} from "../../types/profile"

import Drawer
  from "../widgets/DrawerPanel"


type EditParameterModalProps = {

  isOpen: boolean

  parameter:
    ParameterData | null

  onClose: () => void

  onSave: (
    parameter: ParameterData
  ) => void
}


function EditParameterModal({
  isOpen,
  parameter,
  onClose,
  onSave,
}: EditParameterModalProps) {


  /*
    =====================================
    EDIT STATE
    =====================================
  */

  const [
    selectedUnit,
    setSelectedUnit,
  ] = useState("")


  const [
    decimalPlaces,
    setDecimalPlaces,
  ] = useState(2)



  /*
    =====================================
    LOAD PARAMETER VALUES
    =====================================

    Whenever another parameter is selected,
    copy its current settings into the form.
  */

  useEffect(() => {

    if (!parameter) {
      return
    }


    setSelectedUnit(
      parameter.unit
    )


    setDecimalPlaces(
      parameter.decimalPlaces
    )

  }, [parameter])



  /*
    If no parameter is selected,
    nothing should be displayed.
  */

  if (!parameter) {
    return null
  }



  /*
    =====================================
    SAVE
    =====================================
  */

  const handleSave = () => {

    onSave({

      ...parameter,

      unit:
        selectedUnit,

      decimalPlaces:
        decimalPlaces,

    })

  }



  /*
    =====================================
    PREVIEW VALUE
    =====================================
  */

  const exampleValue =
    21.4353454



  /*
    Options used for decimal precision.
  */

  const decimalOptions = [

    {
      value: 0,
      format: "XX",
      example: "21",
    },

    {
      value: 1,
      format: "XX.X",
      example: "21.4",
    },

    {
      value: 2,
      format: "XX.XX",
      example: "21.44",
    },

    {
      value: 3,
      format: "XX.XXX",
      example: "21.435",
    },

    {
      value: 4,
      format: "XX.XXXX",
      example: "21.4354",
    },

  ]



  return (

    <Drawer

      isOpen={
        isOpen
      }

      onClose={
        onClose
      }

      title="Edit Parameter"

      description={
        `Configure display settings for ${parameter.name}.`
      }

      /*
        Parameter editing needs less space
        than Edit Profile.
      */

      widthClassName="
        max-w-[520px]
      "


      /*
        =====================================
        DRAWER FOOTER
        =====================================
      */

      footer={

        <>

          <button
            type="button"

            className="
              h-10
              min-w-[105px]

              cursor-pointer

              rounded-lg

              border
              border-[#d9dee8]

              bg-white

              px-4

              text-xs
              font-semibold
              text-[#475467]

              transition-colors
              duration-200

              hover:bg-slate-50

              max-[650px]:w-full
            "

            onClick={
              onClose
            }
          >

            Cancel

          </button>



          <button
            type="button"

            className="
              h-10
              min-w-[115px]

              cursor-pointer

              rounded-lg

              border
              border-blue-600

              bg-blue-600

              px-4

              text-xs
              font-semibold
              text-white

              transition-colors
              duration-200

              hover:border-blue-700
              hover:bg-blue-700

              max-[650px]:w-full
            "

            onClick={
              handleSave
            }
          >

            Save Changes

          </button>

        </>

      }

    >


      {/* =====================================
          PARAMETER
      ====================================== */}

      <div
        className="
          mb-[18px]

          flex
          flex-col
          gap-[7px]
        "
      >

        <label
          htmlFor="parameter-name"

          className="
            text-xs
            font-semibold
            text-[#344054]
          "
        >
          Parameter
        </label>


        <input
          id="parameter-name"

          type="text"

          value={
            parameter.name
          }

          disabled

          className="
            h-[42px]
            w-full
            box-border

            rounded-lg

            border
            border-[#d9dee8]

            bg-slate-50

            px-3

            text-[13px]
            text-[#667085]

            outline-none

            disabled:cursor-not-allowed
          "
        />

      </div>



      {/* =====================================
          FORMULA
      ====================================== */}

      <div
        className="
          mb-[18px]

          flex
          flex-col
          gap-[7px]
        "
      >

        <label
          htmlFor="parameter-formula"

          className="
            text-xs
            font-semibold
            text-[#344054]
          "
        >
          Formula
        </label>


        <input
          id="parameter-formula"

          type="text"

          value={
            parameter.formula
          }

          disabled

          className="
            h-[42px]
            w-full
            box-border

            rounded-lg

            border
            border-[#d9dee8]

            bg-slate-50

            px-3

            text-[13px]
            text-[#667085]

            outline-none

            disabled:cursor-not-allowed
          "
        />

      </div>



      {/* =====================================
          DESCRIPTION
      ====================================== */}

      <div
        className="
          mb-[18px]

          flex
          flex-col
          gap-[7px]
        "
      >

        <label
          htmlFor="parameter-description"

          className="
            text-xs
            font-semibold
            text-[#344054]
          "
        >
          Description
        </label>


        <input
          id="parameter-description"

          type="text"

          value={
            parameter.description
          }

          disabled

          className="
            h-[42px]
            w-full
            box-border

            rounded-lg

            border
            border-[#d9dee8]

            bg-slate-50

            px-3

            text-[13px]
            text-[#667085]

            outline-none

            disabled:cursor-not-allowed
          "
        />

      </div>



      {/* =====================================
          DISPLAY UNIT
      ====================================== */}

      <div
        className="
          mb-[18px]

          flex
          flex-col
          gap-[7px]
        "
      >

        <label
          htmlFor="parameter-unit"

          className="
            text-xs
            font-semibold
            text-[#344054]
          "
        >
          Display Unit
        </label>


        <select
          id="parameter-unit"

          value={
            selectedUnit
          }

          className="
            h-[42px]
            w-full
            box-border

            cursor-pointer

            rounded-lg

            border
            border-[#d9dee8]

            bg-white

            px-3

            text-[13px]
            text-[#344054]

            outline-none

            transition-all
            duration-200

            focus:border-blue-600
            focus:ring-[3px]
            focus:ring-blue-600/10
          "

          onChange={(e) =>
            setSelectedUnit(
              e.target.value
            )
          }
        >

          {
            parameter
              .availableUnits
              .map(
                (unit) => (

                  <option
                    key={
                      unit
                    }

                    value={
                      unit
                    }
                  >

                    {unit}

                  </option>

                )
              )
          }

        </select>

      </div>



      {/* =====================================
          DECIMAL PRECISION
      ====================================== */}

      <div
        className="
          mb-[18px]

          flex
          flex-col
          gap-[7px]
        "
      >

        <label
          className="
            text-xs
            font-semibold
            text-[#344054]
          "
        >
          Decimal Precision
        </label>



        <div
          className="
            grid
            grid-cols-2
            gap-2.5

            max-[650px]:grid-cols-1
          "
        >

          {
            decimalOptions.map(
              (option) => (

                <button
                  key={
                    option.value
                  }

                  type="button"

                  className={`
                    flex
                    min-h-[72px]
                    cursor-pointer
                    flex-col

                    items-start
                    justify-center

                    gap-[5px]

                    rounded-[9px]

                    border

                    px-[14px]
                    py-3

                    text-left

                    transition-all
                    duration-200

                    ${
                      decimalPlaces ===
                      option.value

                        ? `
                            border-blue-600
                            bg-blue-50

                            shadow-[0_0_0_2px_rgba(37,99,235,0.08)]
                          `

                        : `
                            border-[#e4e7ec]
                            bg-slate-50

                            hover:border-blue-200
                            hover:bg-slate-100
                          `
                    }
                  `}

                  onClick={() =>
                    setDecimalPlaces(
                      option.value
                    )
                  }
                >

                  <strong
                    className={`
                      text-[13px]
                      font-bold

                      ${
                        decimalPlaces ===
                        option.value

                          ? "text-blue-600"

                          : "text-[#344054]"
                      }
                    `}
                  >

                    {option.format}

                  </strong>


                  <span
                    className="
                      text-[11px]
                      text-[#98a2b3]
                    "
                  >

                    {option.example}

                  </span>

                </button>

              )
            )
          }

        </div>

      </div>



      {/* =====================================
          PREVIEW
      ====================================== */}

      <div
        className="
          flex
          items-center
          justify-between

          gap-5

          rounded-[9px]

          border
          border-[#e4e7ec]

          bg-slate-50

          px-4
          py-[14px]

          max-[650px]:flex-col
          max-[650px]:items-start
        "
      >


        <div>

          <small
            className="
              block

              text-[11px]
              font-semibold
              text-[#475467]
            "
          >
            Preview
          </small>


          <p
            className="
              mt-[3px]
              mb-0

              text-[10px]
              text-[#98a2b3]
            "
          >
            How the value will
            appear in the dashboard.
          </p>

        </div>



        <strong
          className="
            whitespace-nowrap

            text-lg
            font-bold
            text-blue-600
          "
        >

          {
            exampleValue.toFixed(
              decimalPlaces
            )
          }

          {" "}

          {selectedUnit}

        </strong>


      </div>


    </Drawer>

  )
}


export default EditParameterModal