import { useEffect, useState } from "react"
import type { ProfileData } from "../../types/profile"
import "./profileEdit.css"

//props- parents(profile.tsx)  pass down the profile data and functions to this component.
type EditProfileProps = {
  isOpen: boolean
  profile: ProfileData
  onClose: () => void
  onSave: (updatedProfile: ProfileData) => void
}

function EditProfileModal({
  isOpen,
  profile,
  onClose,
  onSave,
}: EditProfileProps) {

  const [formData, setFormData] =
    useState<ProfileData>(profile)


  /*
    Every time the  modal opens,
    copy the latest profile information
    into the form.
  */
  useEffect(() => {

    if (isOpen) {
      setFormData(profile)
    }

  }, [isOpen, profile])


  if (!isOpen) {
    return null
  }


  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault()

    onSave(formData)
  }


  return (
    <div className="modal-overlay">

      <div className="profile-modal">

        <div className="modal-header">

          <h3>Edit Profile</h3>

          <p>
            Update your personal information.
          </p>

        </div>


        <form onSubmit={handleSubmit}>

          <div className="modal-form-grid">


            <div className="modal-field">

              <label htmlFor="edit-name">
                Name
              </label>

              <input
                id="edit-name"
                type="text"
                required

                value={formData.name}

                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
              />

            </div>


            <div className="modal-field">

              <label htmlFor="edit-email">
                Email
              </label>

              <input
                id="edit-email"
                type="email"
                required

                value={formData.email}

                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
              />

            </div>


            <div className="modal-field">

              <label htmlFor="edit-company">
                Company Name
              </label>

              <input
                id="edit-company"
                type="text"

                value={formData.companyName}

                onChange={(e) =>
                  setFormData({
                    ...formData,
                    companyName: e.target.value,
                  })
                }
              />

            </div>


            <div className="modal-field">

              <label htmlFor="edit-organization">
                Organization Name
              </label>

              <input
                id="edit-organization"
                type="text"

                value={formData.organizationName}

                onChange={(e) =>
                  setFormData({
                    ...formData,
                    organizationName:
                      e.target.value,
                  })
                }
              />

            </div>


            <div className="modal-field">

              <label htmlFor="edit-contact">
                Contact
              </label>

              <input
                id="edit-contact"
                type="text"

                value={formData.contact}

                onChange={(e) =>
                  setFormData({
                    ...formData,
                    contact: e.target.value,
                  })
                }
              />

            </div>


            <div className="modal-field">

              <label htmlFor="edit-location">
                Location
              </label>

              <input
                id="edit-location"
                type="text"

                value={formData.location}

                onChange={(e) =>
                  setFormData({
                    ...formData,
                    location: e.target.value,
                  })
                }
              />

            </div>


            <div className="modal-field">

              <label htmlFor="edit-city">
                City
              </label>

              <input
                id="edit-city"
                type="text"

                value={formData.city}

                onChange={(e) =>
                  setFormData({
                    ...formData,
                    city: e.target.value,
                  })
                }
              />

            </div>


            <div className="modal-field">

              <label htmlFor="edit-state">
                State
              </label>

              <input
                id="edit-state"
                type="text"

                value={formData.state}

                onChange={(e) =>
                  setFormData({
                    ...formData,
                    state: e.target.value,
                  })
                }
              />

            </div>


            <div className="modal-field">

              <label htmlFor="edit-country">
                Country
              </label>

              <input
                id="edit-country"
                type="text"

                value={formData.country}

                onChange={(e) =>
                  setFormData({
                    ...formData,
                    country: e.target.value,
                  })
                }
              />

            </div>

          </div>


          <div className="modal-actions">

            <button
              type="button"
              className="modal-cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>


            <button
              type="submit"
              className="modal-save-btn"
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default EditProfileModal