import type {
  ReactNode,
} from "react"

import {
  X,
} from "lucide-react"


type DrawerProps = {

  isOpen: boolean

  onClose: () => void

  title: string

  description?: string

  children: ReactNode

  footer?: ReactNode

  widthClassName?: string

}


function Drawer({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  widthClassName = "max-w-[560px]",
}: DrawerProps) {


  if (!isOpen) {
    return null
  }


  return (

    /*
      =====================================
      BACKGROUND OVERLAY
      =====================================

      fixed + inset-0:
      Cover the whole browser screen.

      justify-end:
      Push the drawer to the RIGHT side.
    */

    <div
      className="
        fixed
        inset-0

        z-[9999]

        flex
        justify-end

        bg-slate-900/45

        backdrop-blur-[1px]
      "

      onClick={
        onClose
      }
    >


      {/* =====================================
          DRAWER PANEL
      ====================================== */}

      <aside
        role="dialog"

        aria-modal="true"

        aria-label={
          title
        }

        className={`
          flex
          h-full
          w-full
          flex-col

          bg-white

          shadow-[-12px_0_35px_rgba(15,23,42,0.18)]

          ${widthClassName}

          max-[650px]:max-w-full
        `}

        onClick={(e) =>
          e.stopPropagation()
        }
      >


        {/* =====================================
            HEADER
        ====================================== */}

        <div
          className="
            flex
            shrink-0
            items-start
            justify-between
            gap-4

            border-b
            border-[#edf0f5]

            px-6
            py-5

            max-[650px]:px-[18px]
          "
        >


          <div>

            <h3
              className="
                m-0

                text-lg
                font-semibold
                text-[#1f2937]
              "
            >
              {title}
            </h3>


            {
              description && (

                <p
                  className="
                    mt-1.5
                    mb-0

                    text-xs
                    leading-5
                    text-[#98a2b3]
                  "
                >
                  {description}
                </p>

              )
            }

          </div>



          {/* CLOSE */}

          <button
            type="button"

            aria-label="Close drawer"

            className="
              inline-flex
              h-9
              w-9
              shrink-0

              cursor-pointer

              items-center
              justify-center

              rounded-lg
              border-0

              bg-transparent

              text-[#667085]

              transition-colors
              duration-200

              hover:bg-slate-100
              hover:text-[#183b70]
            "

            onClick={
              onClose
            }
          >

            <X
              size={19}
            />

          </button>


        </div>



        {/* =====================================
            SCROLLABLE CONTENT
        ====================================== */}

        <div
          className="
            min-h-0
            flex-1

            overflow-y-auto

            px-6
            py-5

            max-[650px]:px-[18px]

            [&::-webkit-scrollbar]:w-[6px]

            [&::-webkit-scrollbar-track]:bg-transparent

            [&::-webkit-scrollbar-thumb]:rounded-full
            [&::-webkit-scrollbar-thumb]:bg-slate-300

            hover:[&::-webkit-scrollbar-thumb]:bg-slate-400
          "
        >

          {children}

        </div>



        {/* =====================================
            FOOTER
        ====================================== */}

        {
          footer && (

            <div
              className="
                flex
                shrink-0
                items-center
                justify-end
                gap-2.5

                border-t
                border-[#edf0f5]

                bg-white

                px-6
                py-4

                max-[650px]:flex-col-reverse
                max-[650px]:px-[18px]
              "
            >

              {footer}

            </div>

          )
        }


      </aside>


    </div>

  )
}


export default Drawer