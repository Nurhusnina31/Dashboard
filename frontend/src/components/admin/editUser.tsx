import {
  useEffect,
  useState,
} from "react"

import {
  X,
} from "lucide-react"

import type {
  SystemUser,
} from "../../data/mockUser"

import "./EditUser.css"


type EditUserModalProps = {
  user: SystemUser | null

  onClose: () => void

  onSave: (
    updatedUser: SystemUser
  ) => void
}


function EditUserModal({
  user,
  onClose,
  onSave,
}: EditUserModalProps) {

  const [formData, setFormData] =
    useState<SystemUser | null>(
      user
    )


  /*
    Update modal data whenever
    another user is selected.
  */

  useEffect(() => {

    setFormData(user)

  }, [user])


  /*
    If no user is selected,
    do not show the modal.
  */

  if (
    !user ||
    !formData
  ) {
    return null
  }


  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault()

    onSave(formData)
  }


  return (

    <div className="edit-user-modal-overlay">

      <div className="edit-user-modal">


        {/* =========================
            HEADER
        ========================== */}

        <div className="edit-user-modal-header">

          <div>

            <h2>
              Edit User
            </h2>

            <p>
              Update user account
              information and access.
            </p>

          </div>


          <button
            type="button"
            className="edit-user-close-button"
            onClick={onClose}
          >
            <X size={20} />
          </button>

        </div>



        {/* =========================
            FORM
        ========================== */}

        <form
          className="edit-user-form"
          onSubmit={handleSubmit}
        >


          {/* NAME */}

          <div className="edit-user-field full-width">

            <label>
              Name
            </label>

            <input
              type="text"
              value={formData.name}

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



          {/* COMPANY */}

          <div className="edit-user-field full-width">

            <label>
              Company Name
            </label>

            <input
              type="text"
              value={
                formData.companyName
              }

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



          {/* TWO COLUMNS */}

          <div className="edit-user-form-grid">


            {/* EMAIL */}

            <div className="edit-user-field">

              <label>
                Email Address
              </label>

              <input
                type="email"
                value={formData.email}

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

            <div className="edit-user-field">

              <label>
                Contact
              </label>

              <input
                type="text"
                value={formData.contact}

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

            <div className="edit-user-field">

              <label>
                Status
              </label>

              <select
                value={
                  formData.status
                }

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

            <div className="edit-user-field">

              <label>
                Role
              </label>

              <select
                value={
                  formData.role
                }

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



          {/* =========================
              ACTIONS
          ========================== */}

          <div className="edit-user-modal-actions">

            <button
              type="button"
              className="edit-user-cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>


            <button
              type="submit"
              className="edit-user-save-button"
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}


export default EditUserModal