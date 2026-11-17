import {
  useEffect,
  useState,
} from "react"

import type {
  SystemUser,
} from "../../data/mockUser"

import Drawer
  from "../widgets/DrawerPanel"


type EditUserModalProps = {

  user:
    SystemUser | null

  onClose:
    () => void

  onSave: (
    updatedUser:
      SystemUser
  ) => void

}


function EditUserModal({
  user,
  onClose,
  onSave,
}: EditUserModalProps) {


  /*
    =====================================
    FORM STATE
    =====================================
  */

  const [
    formData,
    setFormData,
  ] =
    useState<SystemUser | null>(
      user
    )



  /*
    =====================================
    LOAD SELECTED USER
    =====================================

    Every time another user is selected,
    copy that user's latest information
    into the edit form.
  */

  useEffect(() => {

    setFormData(
      user
    )

  }, [
    user,
  ])



  /*
    =====================================
    HIDE DRAWER
    =====================================

    If there is no selected user,
    do not display the Edit User drawer.
  */

  if (
    !user ||
    !formData
  ) {

    return null

  }



  /*
    =====================================
    SUBMIT
    =====================================

    BACKEND / API LATER:

    This component should normally NOT
    perform the API request itself.

    It sends the updated user back to
    UserManagement.tsx using onSave().

    UserManagement.tsx can later call:

      await updateUser(formData)
  */

  const handleSubmit = (
    e:
      React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault()

    onSave(
      formData
    )

  }



  return (

    <Drawer

      isOpen={
        user !== null
      }

      onClose={
        onClose
      }

      title="Edit User"

      description="
        Update user account information and access.
      "

      widthClassName="
        max-w-[620px]
      "


      /*
        =====================================
        DRAWER FOOTER
        =====================================

        Because the buttons are outside the
        <form>, the Save button uses:

          form="edit-user-form"

        to submit the form.
      */

      footer={

        <>

          {/* CANCEL */}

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

              px-[18px]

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



          {/* SAVE */}

          <button
            type="submit"

            form="edit-user-form"

            className="
              h-10
              min-w-[120px]

              cursor-pointer

              rounded-lg

              border
              border-[#1683f3]

              bg-[#1683f3]

              px-[18px]

              text-xs
              font-semibold
              text-white

              transition-colors
              duration-200

              hover:border-[#0f74d9]
              hover:bg-[#0f74d9]

              max-[650px]:w-full
            "
          >

            Save Changes

          </button>

        </>

      }

    >


      {/* =====================================
          EDIT USER FORM
      ====================================== */}

      <form
        id="edit-user-form"

        onSubmit={
          handleSubmit
        }
      >


        {/* =====================================
            NAME
        ====================================== */}

        <div
          className="
            mb-4

            flex
            flex-col
            gap-[7px]
          "
        >

          <label
            htmlFor="edit-user-name"

            className="
              text-xs
              font-semibold
              text-[#475467]
            "
          >
            Name
          </label>


          <input
            id="edit-user-name"

            type="text"

            value={
              formData.name
            }

            className="
              h-[42px]
              w-full
              box-border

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
              setFormData(
                (current) =>

                  current

                    ? {
                        ...current,

                        name:
                          e.target.value,
                      }

                    : current
              )
            }
          />

        </div>



        {/* =====================================
            COMPANY NAME
        ====================================== */}

        <div
          className="
            mb-4

            flex
            flex-col
            gap-[7px]
          "
        >

          <label
            htmlFor="edit-user-company"

            className="
              text-xs
              font-semibold
              text-[#475467]
            "
          >
            Company Name
          </label>


          <input
            id="edit-user-company"

            type="text"

            value={
              formData.companyName
            }

            className="
              h-[42px]
              w-full
              box-border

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
              setFormData(
                (current) =>

                  current

                    ? {
                        ...current,

                        companyName:
                          e.target.value,
                      }

                    : current
              )
            }
          />

        </div>



        {/* =====================================
            TWO COLUMN AREA
        ====================================== */}

        <div
          className="
            grid
            grid-cols-2
            gap-x-4

            max-[650px]:grid-cols-1
          "
        >


          {/* EMAIL */}

          <div
            className="
              mb-4

              flex
              flex-col
              gap-[7px]
            "
          >

            <label
              htmlFor="edit-user-email"

              className="
                text-xs
                font-semibold
                text-[#475467]
              "
            >
              Email Address
            </label>


            <input
              id="edit-user-email"

              type="email"

              value={
                formData.email
              }

              className="
                h-[42px]
                w-full
                box-border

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
                setFormData(
                  (current) =>

                    current

                      ? {
                          ...current,

                          email:
                            e.target.value,
                        }

                      : current
                )
              }
            />

          </div>



          {/* CONTACT */}

          <div
            className="
              mb-4

              flex
              flex-col
              gap-[7px]
            "
          >

            <label
              htmlFor="edit-user-contact"

              className="
                text-xs
                font-semibold
                text-[#475467]
              "
            >
              Contact
            </label>


            <input
              id="edit-user-contact"

              type="text"

              value={
                formData.contact
              }

              className="
                h-[42px]
                w-full
                box-border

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
                setFormData(
                  (current) =>

                    current

                      ? {
                          ...current,

                          contact:
                            e.target.value,
                        }

                      : current
                )
              }
            />

          </div>



          {/* STATUS */}

          <div
            className="
              mb-4

              flex
              flex-col
              gap-[7px]
            "
          >

            <label
              htmlFor="edit-user-status"

              className="
                text-xs
                font-semibold
                text-[#475467]
              "
            >
              Status
            </label>


            <select
              id="edit-user-status"

              value={
                formData.status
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
                setFormData(
                  (current) =>

                    current

                      ? {
                          ...current,

                          status:
                            e.target.value ===
                            "Active"

                              ? "Active"

                              : "Inactive",
                        }

                      : current
                )
              }
            >

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>

            </select>

          </div>



          {/* ROLE */}

          <div
            className="
              mb-4

              flex
              flex-col
              gap-[7px]
            "
          >

            <label
              htmlFor="edit-user-role"

              className="
                text-xs
                font-semibold
                text-[#475467]
              "
            >
              Role
            </label>


            <select
              id="edit-user-role"

              value={
                formData.role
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
                setFormData(
                  (current) =>

                    current

                      ? {
                          ...current,

                          role:
                            e.target.value ===
                            "Admin"

                              ? "Admin"

                              : "User",
                        }

                      : current
                )
              }
            >

              <option value="User">
                User
              </option>

              <option value="Admin">
                Admin
              </option>

            </select>

          </div>


        </div>


      </form>


    </Drawer>

  )
}


export default EditUserModal