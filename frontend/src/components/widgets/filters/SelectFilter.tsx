import {
  useId,
} from "react"


export type SelectFilterOption = {

  value:
    string

  label:
    string

}



type SelectFilterProps = {

  value:
    string

  onChange:
    (value: string) => void

  options:
    SelectFilterOption[]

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

  ariaLabel?:
    string

}


function SelectFilter({
  value,
  onChange,
  options,
  label,
  size = "md",
  id,
  className = "",
  disabled = false,
  ariaLabel,
}: SelectFilterProps) {


  /*select ID*/

  const generatedId =
    useId()


  const selectId =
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

        py-0
        pr-9
        pl-[14px]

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
              selectId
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



      {/* select*/}

      <select
        id={
          selectId
        }

        value={
          value
        }

        disabled={
          disabled
        }

        aria-label={
          ariaLabel ??
          label ??
          "Filter"
        }

        onChange={(e) =>
          onChange(
            e.target.value
          )
        }

        className={`
          w-full
          box-border

          cursor-pointer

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
      >


        {
          options.map(
            (option) => (

              <option
                key={
                  option.value
                }

                value={
                  option.value
                }
              >
                {option.label}
              </option>

            )
          )
        }


      </select>



      {/*
        =====================================
        BACKEND / API LATER
        =====================================*/}


    </div>

  )

}


export default SelectFilter