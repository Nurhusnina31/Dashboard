import {
  useId,
} from "react"

import {
  Search,
} from "lucide-react"


type SearchInputProps = {

  value:
    string

  onChange:
    (value: string) => void

  placeholder?:
    string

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

}


function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  label,
  size = "md",
  id,
  className = "",
  disabled = false,
}: SearchInputProps) {


  const generatedId =
    useId()


  const inputId =
    id ?? generatedId



  {/*size style*/}

  const sizeStyles = {
    /*sm
    → User Management style
    → approximately 38px*/
    sm:
      `
        h-[38px]

        gap-[7px]

        rounded-[7px]

        px-2.5

        text-[13px]
      `,


      /*md
    → Activity Logs style
    → approximately 40px*/
    md:
      `
        h-10

        gap-[7px]

        rounded-lg

        px-[11px]

        text-[13px]
      `,

    /*lg
    → Overview / Devices style
    → approximately 44px*/
    lg:
      `
        h-11

        gap-[9px]

        rounded-[9px]

        px-[14px]

        text-sm
      `,

  }


  const iconSizes = {

    sm:
      14,

    md:
      15,

    lg:
      18,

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



      {/* search control */}

      <div
        className={`
          flex
          w-full
          box-border

          items-center

          border
          border-[#d9dee8]

          bg-white

          text-[#98a2b3]

          transition-all
          duration-200

          focus-within:border-[#4169a5]

          focus-within:ring-[3px]
          focus-within:ring-[#4169a5]/10

          ${
            disabled

              ? `
                  cursor-not-allowed
                  bg-slate-50
                  opacity-60
                `

              : ""
          }

          ${sizeStyles[size]}
        `}
      >

        <Search
          size={
            iconSizes[size]
          }

          className="
            shrink-0
          "
        />


        <input
          id={
            inputId
          }

          type="text"

          value={
            value
          }

          placeholder={
            placeholder
          }

          disabled={
            disabled
          }

          onChange={(e) =>
            onChange(
              e.target.value
            )
          }

          className="
            min-w-0
            w-full

            border-0

            bg-transparent

            text-inherit
            text-[#344054]

            outline-none

            placeholder:text-[#98a2b3]

            disabled:cursor-not-allowed
          "
        />

      </div>



    </div>

  )

}


export default SearchInput