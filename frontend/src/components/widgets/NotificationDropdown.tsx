import {
  Bell,
  CheckCheck,
  Wifi,
  WifiOff,
  X,
} from "lucide-react"

import type {
  AlertNotification,
} from "../../data/mockAlerts"


type NotificationDropdownProps = {

  isOpen:
    boolean

  /* BACKEND / API LATER */

  notifications:
    AlertNotification[]


  onClose:
    () => void


  /*BACKEND / API LATER*/

  onMarkAllRead:
    () => void

  onNotificationClick: (
    id: number
  ) => void

}


function NotificationDropdown({
  isOpen,
  notifications,
  onClose,
  onMarkAllRead,
  onNotificationClick,
}: NotificationDropdownProps) {


  {/* hide dropdown */}

  if (
    !isOpen
  ) {

    return null

  }



  {/*Unread Count- BACKEND / API LATER:*/}

  const unreadCount =
    notifications.filter(
      (notification) =>
        !notification.read
    ).length



  return (

    <div
      className="
        fixed
        left-3
        right-3
        top-[72px]

        z-[1200]

        max-h-[calc(100vh-90px)]

        overflow-hidden

        rounded-xl

        border
        border-slate-200

        bg-white

        shadow-xl
        shadow-slate-900/10


        sm:absolute
        sm:left-auto
        sm:right-0
        sm:top-full

        sm:mt-2

        sm:w-[380px]
        sm:max-w-[calc(100vw-32px)]

        sm:max-h-none
      "
    >


      {/* =====================================
          HEADER

          UI ONLY:
          No backend changes needed.
      ====================================== */}

      <div
        className="
          flex
          items-start
          justify-between

          gap-3

          border-b
          border-slate-100

          px-3
          py-3

          sm:px-4
          sm:py-4
        "
      >

        <div
          className="
            min-w-0
            flex-1
          "
        >

          <div
            className="
              flex
              flex-wrap
              items-center
              gap-2
            "
          >

            <Bell
              className="
                h-4
                w-4
                shrink-0

                text-blue-700
              "
            />


            <h3
              className="
                m-0

                text-sm
                font-semibold
                text-slate-800
              "
            >
              Notifications
            </h3>



            {/* =====================================
                UNREAD BADGE

                BACKEND / API LATER:

                This can remain unchanged as
                long as API notifications have:

                  read: boolean
            ====================================== */}

            {
              unreadCount > 0 && (

                <span
                  className="
                    shrink-0

                    rounded-full

                    bg-blue-100

                    px-2
                    py-0.5

                    text-[10px]
                    font-semibold
                    text-blue-700
                  "
                >
                  {unreadCount} new
                </span>

              )
            }

          </div>


          <p
            className="
              mt-1
              mb-0

              text-[11px]
              leading-4

              text-slate-400
            "
          >
            Recent device status updates.
          </p>

        </div>



        {/* Close button */}

        <button
          type="button"

          aria-label="Close notifications"

          onClick={
            onClose
          }

          className="
            flex
            h-8
            w-8
            shrink-0

            cursor-pointer

            items-center
            justify-center

            rounded-lg

            text-slate-400

            transition-colors
            duration-200

            hover:bg-slate-100
            hover:text-slate-700
          "
        >

          <X
            size={17}
          />

        </button>

      </div>


      {/* 
          Mark all as read- BACKEND / API LATER:

          CURRENT:
          onMarkAllRead modifies React state. */}

      {
        unreadCount > 0 && (

          <div
            className="
              flex
              justify-end

              border-b
              border-slate-100

              px-3
              py-2

              sm:px-4
            "
          >

            <button
              type="button"

              onClick={
                onMarkAllRead
              }

              className="
                flex
                cursor-pointer

                items-center
                gap-1.5

                rounded-md

                px-2
                py-1

                text-[11px]
                font-medium
                text-blue-700

                transition-colors
                duration-200

                hover:bg-blue-50
              "
            >

              <CheckCheck
                size={14}
              />

              Mark all as read

            </button>

          </div>

        )
      }



      {/*  NOTIFICATION LIST*/}

      <div
        className="
          max-h-[calc(100vh-190px)]

          overflow-y-auto

          sm:max-h-[420px]


          [&::-webkit-scrollbar]:w-1

          [&::-webkit-scrollbar-track]:bg-transparent

          [&::-webkit-scrollbar-thumb]:rounded-full

          [&::-webkit-scrollbar-thumb]:bg-slate-300
        "
      >


        {
          notifications.length > 0

            ? (

              notifications.map(
                (notification) => {


                  {/* Device Status- BACKEND / API LATER*/}

                  const isOnline =
                    notification.status ===
                    "Online"



                  return (

                    <button
                      key={
                        notification.id
                      }

                      type="button"


                      /*BACKEND / API LATER
                        CURRENT:
                        Marks notification as read
                        inside TopBar React state.*/

                      onClick={() =>
                        onNotificationClick(
                          notification.id
                        )
                      }

                      className={`
                        relative

                        flex
                        w-full

                        cursor-pointer

                        items-start
                        gap-3

                        border-b
                        border-slate-100

                        px-3
                        py-3

                        text-left

                        transition-colors
                        duration-200

                        hover:bg-slate-50

                        sm:px-4
                        sm:py-3.5

                        ${
                          !notification.read

                            ? "bg-blue-50/40"

                            : "bg-white"
                        }
                      `}
                    >


                      {/*Online/ Offline Icon*/}

                      <div
                        className={`
                          mt-0.5

                          flex
                          h-9
                          w-9
                          shrink-0

                          items-center
                          justify-center

                          rounded-lg

                          border

                          ${
                            isOnline

                              ? `
                                  border-green-100
                                  bg-green-50
                                `

                              : `
                                  border-red-100
                                  bg-red-50
                                `
                          }
                        `}
                      >

                        {
                          isOnline

                            ? (

                              <Wifi
                                className="
                                  h-4
                                  w-4

                                  text-green-600
                                "
                              />

                            )

                            : (

                              <WifiOff
                                className="
                                  h-4
                                  w-4

                                  text-red-600
                                "
                              />

                            )
                        }

                      </div>



                      {/* =====================================
                          CONTENT
                      ====================================== */}

                      <div
                        className="
                          min-w-0
                          flex-1
                        "
                      >


                        {/* Title- BACKEND / API LATER: */}

                        <div
                          className="
                            flex
                            min-w-0
                            items-start
                            justify-between

                            gap-2
                          "
                        >

                          <p
                            className="
                              m-0
                              min-w-0

                              break-words

                              text-xs
                              font-semibold
                              leading-5
                              text-slate-800
                            "
                          >

                            {notification.deviceName}
                            {" "}
                            is
                            {" "}

                            <span
                              className={
                                isOnline

                                  ? "text-green-600"

                                  : "text-red-600"
                              }
                            >
                              {notification.status}
                            </span>

                          </p>



                          {/* =====================================
                              UNREAD DOT

                              Requires:

                                read: boolean

                              If backend returns this field,
                              no UI change is required.
                          ====================================== */}

                          {
                            !notification.read && (

                              <span
                                className="
                                  mt-1.5

                                  h-2
                                  w-2
                                  shrink-0

                                  rounded-full

                                  bg-blue-600
                                "
                              />

                            )
                          }

                        </div>



                        {/* Message- BACKEND / API LATER: */}

                        <p
                          className="
                            mt-1
                            mb-0

                            break-words

                            text-[11px]
                            leading-[1.5]

                            text-slate-500
                          "
                        >
                          {notification.message}
                        </p>



                        {/* Device Information- BACKEND / API LATER: */}

                        <div
                          className="
                            mt-2

                            flex
                            flex-wrap
                            items-center

                            gap-x-1.5
                            gap-y-1

                            text-[10px]
                            leading-4

                            text-slate-400
                          "
                        >

                          <span
                            className="
                              font-medium
                              text-slate-500
                            "
                          >
                            {notification.deviceId}
                          </span>


                          <span>
                            •
                          </span>


                          <span>
                            {notification.location}
                          </span>


                          <span>
                            •
                          </span>


                          <span>
                            {notification.time}
                          </span>

                        </div>


                      </div>


                    </button>

                  )

                }
              )

            )

            : (

              /* Empty State*/

              <div
                className="
                  flex
                  min-h-[180px]
                  flex-col

                  items-center
                  justify-center

                  px-6
                  py-8

                  text-center
                "
              >

                <div
                  className="
                    mb-3

                    flex
                    h-11
                    w-11

                    items-center
                    justify-center

                    rounded-full

                    bg-slate-100
                    text-slate-400
                  "
                >

                  <Bell
                    size={19}
                  />

                </div>


                <p
                  className="
                    m-0

                    text-sm
                    font-medium
                    text-slate-700
                  "
                >
                  No notifications
                </p>


                <p
                  className="
                    mt-1
                    mb-0

                    text-xs
                    text-slate-400
                  "
                >
                  Device status updates will
                  appear here.
                </p>

              </div>

            )
        }


      </div>


    </div>

  )
}


export default NotificationDropdown