import {
  useId,
} from "react"


type DateFilterProps = {

  value:
    string

  onChange:
    (value: string) => void

  label?:
    string

  size?:
    "sm" | "md" | "lg"

  id?:
    string

  className?:
    string

  disabled?:
    boolean

  min?:
    string

  max?:
    string

}


function DateFilter({
  value,
  onChange,
  label,
  size = "md",
  id,
  className = "",
  disabled = false,
  min,
  max,
}: DateFilterProps) {


  /*Date Input ID*/

  const generatedId =
    useId()


  const inputId =
    id ?? generatedId

  const sizeStyles = {

    sm:
      `
        h-[38px]

        rounded-[7px]

        px-2.5

        text-[13px]
      `,

    md:
      `
        h-10

        rounded-lg

        px-[11px]

        text-[13px]
      `,

    lg:
      `
        h-11

        rounded-[9px]

        px-[13px]

        text-[13px]
      `,

  }



  return (

    <div
      className={`
        flex
        flex-col

        gap-[5px]

        ${className}
      `}
    >


      {/* optional label*/}

      {
        label && (

          <label
            htmlFor={
              inputId
            }

            className="
              text-xs
              font-semibold
              text-[#475467]
            "
          >
            {label}
          </label>

        )
      }



      {/* date input */}

      <input
        id={
          inputId
        }

        type="date"

        value={
          value
        }

        min={
          min
        }

        max={
          max
        }

        disabled={
          disabled
        }

        onChange={(e) =>
          onChange(
            e.target.value
          )
        }

        className={`
          w-full
          box-border

          border
          border-[#d9dee8]

          bg-white

          text-[#344054]

          outline-none

          transition-all
          duration-200

          focus:border-[#4169a5]

          focus:ring-[3px]
          focus:ring-[#4169a5]/10

          disabled:cursor-not-allowed
          disabled:bg-slate-50
          disabled:opacity-60

          ${sizeStyles[size]}
        `}
      />



      {/*
        =====================================
        BACKEND / API LATER
        =====================================*/}


    </div>

  )

}


export default DateFilter