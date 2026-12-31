import type {
  LucideIcon,
} from "lucide-react"


type SummaryCardVariant =
  | "blue"
  | "green"
  | "red"
  | "violet"


type SummaryCardProps = {

  title:
    string

  value:
    number | string

  description:
    string

  icon:
    LucideIcon

  variant:
    SummaryCardVariant

  /*Used for Enabled Devices.*/

  showStatusDot?:
    boolean

}


function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  variant,
  showStatusDot = false,
}: SummaryCardProps) {


  {/*Card color*/}

  const iconStyles = {

    blue:
      "bg-blue-50 text-blue-600",

    green:
      "bg-green-50 text-green-600",

    red:
      "bg-red-50 text-red-600",

    violet:
      "bg-violet-50 text-violet-600",

  }



  return (

    <div
      className="
        min-h-[125px]

        rounded-xl

        border
        border-[#edf0f5]

        bg-white

        p-[18px]

        shadow-[0_2px_8px_rgba(15,23,42,0.04)]

        transition-all
        duration-200

        hover:-translate-y-0.5
        hover:shadow-[0_6px_18px_rgba(15,23,42,0.08)]
      "
    >


      {/* header */}

      <div
        className="
          flex
          items-center
          gap-2.5
        "
      >

        <div
          className={`
            flex
            h-[38px]
            w-[38px]

            items-center
            justify-center

            rounded-[9px]

            ${iconStyles[variant]}
          `}
        >

          <Icon
            size={21}
          />

        </div>


        <span
          className="
            text-[13px]
            font-semibold
            text-[#475467]
          "
        >
          {title}
        </span>

      </div>



      {/* value */}

      <h2
        className="
          mt-[14px]
          mb-1

          text-[27px]
          font-semibold
          text-[#172033]
        "
      >
        {value}
      </h2>



      {/* Description*/}

      <p
        className={`
          m-0

          flex
          items-center
          gap-[5px]

          text-[11px]

          ${
            showStatusDot

              ? "text-green-600"

              : "text-[#98a2b3]"
          }
        `}
      >

        {
          showStatusDot && (

            <span
              className="
                h-1.5
                w-1.5

                shrink-0

                rounded-full

                bg-green-600
              "
            />

          )
        }


        {description}

      </p>


    </div>

  )
}


export default SummaryCard