import {
  useEffect,
  useState,
} from "react"

import type {
  ProfileData,
} from "../../types/profile"

import Drawer
  from "../widgets/DrawerPanel"


// Props passed from profile.tsx
type EditProfileProps = {

  isOpen: boolean
  isSaving: boolean
  error: string | null

  profile: ProfileData

  onClose: () => void

  onSave: (
    updatedProfile: ProfileData
  ) => void

}


function EditProfileModal({
  isOpen,
  profile,
  onClose,
  onSave,
  isSaving,
  error,
}: EditProfileProps) {


  /*
    =====================================
    FORM DATA
    =====================================
  */

  const [
    formData,
    setFormData,
  ] =
    useState<ProfileData>(
      profile
    )



  /*
    Every time the drawer opens,
    copy the latest profile information
    into the form.
  */

  useEffect(() => {

    if (isOpen) {

      setFormData(
        profile
      )

    }

  }, [
    isOpen,
    profile,
  ])



  /*
    =====================================
    SUBMIT
    =====================================
  */

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault()

    onSave(
      formData
    )

  }



  return (

    <Drawer

      isOpen={
        isOpen
      }

      onClose={
        onClose
      }

      title="Edit Profile"

      description="Update your personal information."

      /*
        Edit Profile has many fields,
        therefore we make this drawer
        slightly wider.
      */

      widthClassName="
        max-w-[720px]
      "


      /*
        =====================================
        DRAWER FOOTER
        =====================================

        The Save button belongs to the
        form using form="edit-profile-form".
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

              text-[11px]
              font-medium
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
            type="submit"
            disabled={isSaving}

            form="edit-profile-form"

            className="
              h-10
              min-w-[105px]

              cursor-pointer

              rounded-lg

              border
              border-[#183b70]

              bg-[#183b70]

              px-4

              text-[11px]
              font-medium
              text-white

              transition-colors
              duration-200

              hover:border-[#122f5b]
              hover:bg-[#122f5b]

              max-[650px]:w-full
            "
          >

            {isSaving ? "Saving..." : "Save Changes"}

          </button>

        </>

      }

    >


      {/* =====================================
          FORM
      ====================================== */}

      <form
        id="edit-profile-form"

        onSubmit={
          handleSubmit
        }
      >

        {error && <p className="mb-4 text-sm text-red-700" role="alert">{error}</p>}


        <div
          className="
            grid
            grid-cols-2
            gap-x-4

            max-[700px]:grid-cols-1
          "
        >


          {/* =====================================
              NAME
          ====================================== */}

          <div
            className="
              mb-[15px]

              flex
              flex-col
              gap-1.5
            "
          >

            <label
              htmlFor="edit-name"

              className="
                text-[11px]
                font-semibold
                text-[#475467]
              "
            >
              Name
            </label>


            <input
              id="edit-name"

              type="text"

              required

              className="
                h-[42px]
                w-full
                box-border

                rounded-lg

                border
                border-[#d9dee8]

                bg-white

                px-3

                text-xs
                text-[#344054]

                outline-none

                transition-all
                duration-200

                placeholder:text-[#98a2b3]

                focus:border-[#4169a5]
                focus:ring-[3px]
                focus:ring-[#4169a5]/10
              "

              value={
                formData.name
              }

              onChange={(e) =>
                setFormData({
                  ...formData,

                  name:
                    e.target.value,
                })
              }
            />

          </div>



          {/* =====================================
              EMAIL
          ====================================== */}

          <div
            className="
              mb-[15px]

              flex
              flex-col
              gap-1.5
            "
          >

            <label
              htmlFor="edit-email"

              className="
                text-[11px]
                font-semibold
                text-[#475467]
              "
            >
              Email
            </label>


            <input
              id="edit-email"
              readOnly

              type="email"

              required

              className="
                h-[42px]
                w-full
                box-border

                rounded-lg

                border
                border-[#d9dee8]

                bg-white

                px-3

                text-xs
                text-[#344054]

                outline-none

                transition-all
                duration-200

                focus:border-[#4169a5]
                focus:ring-[3px]
                focus:ring-[#4169a5]/10
              "

              value={
                formData.email
              }

              onChange={(e) =>
                setFormData({
                  ...formData,

                  email:
                    e.target.value,
                })
              }
            />

          </div>



          {/* =====================================
              COMPANY NAME
          ====================================== */}

          <div
            className="
              mb-[15px]

              flex
              flex-col
              gap-1.5
            "
          >

            <label
              htmlFor="edit-company"

              className="
                text-[11px]
                font-semibold
                text-[#475467]
              "
            >
              Company Name
            </label>


            <input
              id="edit-company"

              type="text"

              className="
                h-[42px]
                w-full
                box-border

                rounded-lg

                border
                border-[#d9dee8]

                bg-white

                px-3

                text-xs
                text-[#344054]

                outline-none

                transition-all
                duration-200

                focus:border-[#4169a5]
                focus:ring-[3px]
                focus:ring-[#4169a5]/10
              "

              value={
                formData.companyName
              }

              onChange={(e) =>
                setFormData({
                  ...formData,

                  companyName:
                    e.target.value,
                })
              }
            />

          </div>



          {/* =====================================
              ORGANIZATION NAME
          ====================================== */}

          <div
            className="
              mb-[15px]

              flex
              flex-col
              gap-1.5
            "
          >

            <label
              htmlFor="edit-organization"

              className="
                text-[11px]
                font-semibold
                text-[#475467]
              "
            >
              Organization Name
            </label>


            <input
              id="edit-organization"

              type="text"

              className="
                h-[42px]
                w-full
                box-border

                rounded-lg

                border
                border-[#d9dee8]

                bg-white

                px-3

                text-xs
                text-[#344054]

                outline-none

                transition-all
                duration-200

                focus:border-[#4169a5]
                focus:ring-[3px]
                focus:ring-[#4169a5]/10
              "

              value={
                formData.organizationName
              }

              onChange={(e) =>
                setFormData({
                  ...formData,

                  organizationName:
                    e.target.value,
                })
              }
            />

          </div>



          {/* =====================================
              CONTACT
          ====================================== */}

          <div
            className="
              mb-[15px]

              flex
              flex-col
              gap-1.5
            "
          >

            <label
              htmlFor="edit-contact"

              className="
                text-[11px]
                font-semibold
                text-[#475467]
              "
            >
              Contact
            </label>


            <input
              id="edit-contact"

              type="text"

              className="
                h-[42px]
                w-full
                box-border

                rounded-lg

                border
                border-[#d9dee8]

                bg-white

                px-3

                text-xs
                text-[#344054]

                outline-none

                transition-all
                duration-200

                focus:border-[#4169a5]
                focus:ring-[3px]
                focus:ring-[#4169a5]/10
              "

              value={
                formData.contact
              }

              onChange={(e) =>
                setFormData({
                  ...formData,

                  contact:
                    e.target.value,
                })
              }
            />

          </div>



          {/* =====================================
              LOCATION
          ====================================== */}

          <div
            className="
              mb-[15px]

              flex
              flex-col
              gap-1.5
            "
          >

            <label
              htmlFor="edit-location"

              className="
                text-[11px]
                font-semibold
                text-[#475467]
              "
            >
              Location
            </label>


            <input
              id="edit-location"

              type="text"

              className="
                h-[42px]
                w-full
                box-border

                rounded-lg

                border
                border-[#d9dee8]

                bg-white

                px-3

                text-xs
                text-[#344054]

                outline-none

                transition-all
                duration-200

                focus:border-[#4169a5]
                focus:ring-[3px]
                focus:ring-[#4169a5]/10
              "

              value={
                formData.location
              }

              onChange={(e) =>
                setFormData({
                  ...formData,

                  location:
                    e.target.value,
                })
              }
            />

          </div>



          {/* =====================================
              CITY
          ====================================== */}

          <div
            className="
              mb-[15px]

              flex
              flex-col
              gap-1.5
            "
          >

            <label
              htmlFor="edit-city"

              className="
                text-[11px]
                font-semibold
                text-[#475467]
              "
            >
              City
            </label>


            <input
              id="edit-city"

              type="text"

              className="
                h-[42px]
                w-full
                box-border

                rounded-lg

                border
                border-[#d9dee8]

                bg-white

                px-3

                text-xs
                text-[#344054]

                outline-none

                transition-all
                duration-200

                focus:border-[#4169a5]
                focus:ring-[3px]
                focus:ring-[#4169a5]/10
              "

              value={
                formData.city
              }

              onChange={(e) =>
                setFormData({
                  ...formData,

                  city:
                    e.target.value,
                })
              }
            />

          </div>



          {/* =====================================
              STATE
          ====================================== */}

          <div
            className="
              mb-[15px]

              flex
              flex-col
              gap-1.5
            "
          >

            <label
              htmlFor="edit-state"

              className="
                text-[11px]
                font-semibold
                text-[#475467]
              "
            >
              State
            </label>


            <input
              id="edit-state"

              type="text"

              className="
                h-[42px]
                w-full
                box-border

                rounded-lg

                border
                border-[#d9dee8]

                bg-white

                px-3

                text-xs
                text-[#344054]

                outline-none

                transition-all
                duration-200

                focus:border-[#4169a5]
                focus:ring-[3px]
                focus:ring-[#4169a5]/10
              "

              value={
                formData.state
              }

              onChange={(e) =>
                setFormData({
                  ...formData,

                  state:
                    e.target.value,
                })
              }
            />

          </div>



          {/* =====================================
              COUNTRY
          ====================================== */}

          <div
            className="
              mb-[15px]

              flex
              flex-col
              gap-1.5
            "
          >

            <label
              htmlFor="edit-country"

              className="
                text-[11px]
                font-semibold
                text-[#475467]
              "
            >
              Country
            </label>


            <input
              id="edit-country"

              type="text"

              className="
                h-[42px]
                w-full
                box-border

                rounded-lg

                border
                border-[#d9dee8]

                bg-white

                px-3

                text-xs
                text-[#344054]

                outline-none

                transition-all
                duration-200

                focus:border-[#4169a5]
                focus:ring-[3px]
                focus:ring-[#4169a5]/10
              "

              value={
                formData.country
              }

              onChange={(e) =>
                setFormData({
                  ...formData,

                  country:
                    e.target.value,
                })
              }
            />

          </div>


        </div>


      </form>


    </Drawer>

  )
}


export default EditProfileModal