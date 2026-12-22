import type {
  ProfileData,
} from "../../types/profile"

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Building2,
  Globe2,
  Clock,
  Languages,
  Palette,
  LockKeyhole,
  Pencil,
} from "lucide-react"


type ProfileInformationProps = {

  profile:
    ProfileData

  onEditProfile:
    () => void

}


function ProfileInformation({
  profile,
  onEditProfile,
}: ProfileInformationProps) {

  return (

    <div
      className="
        rounded-xl

        border
        border-[#edf0f5]

        bg-white

        p-6

        shadow-[0_2px_8px_rgba(15,23,42,0.04)]
      "
    >


      {/* =========================
          PROFILE PICTURE
      ========================== */}

      <div
        className="
          flex
          items-center
          gap-4

          border-b
          border-[#edf0f5]

          pb-[22px]
        "
      >


        <div
          className="
            flex
            h-[90px]
            w-[90px]
            shrink-0

            items-center
            justify-center

            rounded-xl

            bg-[#eef2f7]

            text-[#667085]
          "
        >

          <UserRound
            size={48}
          />

        </div>



        <div>

          <h3
            className="
              m-0

              text-lg
              font-semibold
              text-[#344054]
            "
          >
            {profile.name}
          </h3>


          <span
            className="
              mt-[5px]
              block

              text-[11px]
              text-[#98a2b3]
            "
          >
            {profile.role === "admin" ? "Administrator Account" : "User Account"}
          </span>

        </div>


      </div>



      {/* =========================
          PROFILE DETAILS
      ========================== */}

      <div
        className="
          mt-[22px]

          grid
          grid-cols-2
          gap-[60px]

          max-[850px]:grid-cols-1
          max-[850px]:gap-[30px]
        "
      >


        {/* =========================
            LEFT COLUMN
        ========================== */}

        <div>


          <h3
            className="
              mt-0
              mb-4

              text-sm
              font-semibold
              text-[#344054]
            "
          >
            Personal Information
          </h3>



          {/* NAME */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <UserRound
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Name
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.name}
              </strong>

            </div>

          </div>



          {/* COMPANY */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <Building2
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Company Name
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.companyName || "Not set"}
              </strong>

            </div>

          </div>



          {/* EMAIL */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <Mail
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Email
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.email}
              </strong>

            </div>

          </div>



          {/* ORGANIZATION */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <Building2
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Organization Name
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.organizationName || "Not set"}
              </strong>

            </div>

          </div>



          {/* CONTACT */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <Phone
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Contact
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.contact || "Not set"}
              </strong>

            </div>

          </div>



          {/* LOCATION */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <MapPin
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Location
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.location || "Not set"}
              </strong>

            </div>

          </div>



          {/* CITY / STATE / COUNTRY */}

          <div
            className="
              mt-4

              grid
              grid-cols-3
              gap-2.5

              max-[650px]:grid-cols-1
            "
          >


            <div
              className="
                rounded-[7px]
                bg-slate-50

                p-2.5
              "
            >

              <small
                className="
                  mb-1
                  block

                  text-[9px]
                  text-[#98a2b3]
                "
              >
                City
              </small>

              <strong
                className="
                  text-[11px]
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.city || "Not set"}
              </strong>

            </div>



            <div
              className="
                rounded-[7px]
                bg-slate-50

                p-2.5
              "
            >

              <small
                className="
                  mb-1
                  block

                  text-[9px]
                  text-[#98a2b3]
                "
              >
                State
              </small>

              <strong
                className="
                  text-[11px]
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.state || "Not set"}
              </strong>

            </div>



            <div
              className="
                rounded-[7px]
                bg-slate-50

                p-2.5
              "
            >

              <small
                className="
                  mb-1
                  block

                  text-[9px]
                  text-[#98a2b3]
                "
              >
                Country
              </small>

              <strong
                className="
                  text-[11px]
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.country || "Not set"}
              </strong>

            </div>


          </div>


        </div>



        {/* =========================
            RIGHT COLUMN
        ========================== */}

        <div>


          <h3
            className="
              mt-0
              mb-4

              text-sm
              font-semibold
              text-[#344054]
            "
          >
            Advanced Options
          </h3>



          {/* TIMEZONE */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <Globe2
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Timezone
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.timezone}
              </strong>

            </div>

          </div>



          {/* TIME FORMAT */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <Clock
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Time Format
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.timeFormat}
              </strong>

            </div>

          </div>



          {/* LANGUAGE */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <Languages
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Language
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.language}
              </strong>

            </div>

          </div>



          {/* THEME */}

          <div
            className="
              flex
              min-h-[58px]
              items-center
              gap-[11px]

              border-b
              border-[#f2f4f7]

              text-[#667085]
            "
          >

            <Palette
              size={17}
            />


            <div
              className="
                flex
                flex-col
                gap-[3px]
              "
            >

              <small
                className="
                  text-[10px]
                  text-[#98a2b3]
                "
              >
                Theme
              </small>

              <strong
                className="
                  text-xs
                  font-semibold
                  text-[#344054]
                "
              >
                {profile.theme}
              </strong>

            </div>

          </div>


        </div>


      </div>



      {/* =========================
          ACTION BUTTONS
      ========================== */}

      <div
        className="
          mt-6

          flex
          justify-end
          gap-2.5

          max-[650px]:flex-col
        "
      >


        <button
          type="button"

          className="
            flex
            h-10
            cursor-pointer

            items-center
            justify-center
            gap-[7px]

            rounded-lg

            border
            border-[#b8c5d9]

            bg-white

            px-4

            text-[11px]
            font-medium
            text-[#183b70]

            transition-colors
            duration-200

            hover:bg-slate-50

            max-[650px]:w-full
          "
        >

          <LockKeyhole
            size={16}
          />

          Change Password

        </button>



        <button
          type="button"

          className="
            flex
            h-10
            cursor-pointer

            items-center
            justify-center
            gap-[7px]

            rounded-lg
            border-0

            bg-[#183b70]

            px-4

            text-[11px]
            font-medium
            text-white

            transition-colors
            duration-200

            hover:bg-[#122f5b]

            max-[650px]:w-full
          "

          onClick={
            onEditProfile
          }
        >

          <Pencil
            size={16}
          />

          Edit Profile

        </button>


      </div>


    </div>

  )
}


export default ProfileInformation