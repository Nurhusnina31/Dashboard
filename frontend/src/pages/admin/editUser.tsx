import {useState,} from "react"
import {Bell,} from "lucide-react"
import {useNavigate, useParams,} from "react-router-dom"
import {mockUsers,} from "../../data/mockUser"
import type {SystemUser, UserRole, UserStatus,} from "../../data/mockUser"

import "./editUser.css"


function EditUser() {

  const navigate = useNavigate()

  const { userId } =
    useParams()


  /*
    Find user based on URL.

    Example:
    /admin/users/1/edit
  */

  const user =
    mockUsers.find(
      (item) =>
        item.id === Number(userId)
    )


  /*
    If user does not exist
  */

  if (!user) {

    return (

      <div className="edit-user-page">

        <div className="edit-user-not-found">

          <h2>
            User not found
          </h2>

          <button
            type="button"
            onClick={() =>
              navigate("/admin/users")
            }
          >
            Back to User Management
          </button>

        </div>

      </div>

    )
  }


  return (
    <EditUserForm
      user={user}
    />
  )
}


type EditUserFormProps = {
  user: SystemUser
}


function EditUserForm({
  user,
}: EditUserFormProps) {

  const navigate = useNavigate()


  const [
    formData,
    setFormData,
  ] = useState({
    name: user.name,
    companyName: user.companyName,
    email: user.email,
    contact: user.contact,
    status: user.status,
    role: user.role,
  })


  /*
    Update input values
  */

  const handleChange = (
    field: string,
    value: string
  ) => {

    setFormData(
      (current) => ({
        ...current,
        [field]: value,
      })
    )
  }


  /*
    Temporary frontend Save.

    Later this becomes PUT /api/users/:id
  */

  const handleSubmit = (
    event:
      React.FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault()

    console.log(
      "Updated user:",
      formData
    )

    alert(
      "User information updated in frontend mock."
    )

    navigate("/admin/users")
  }


  return (

    <div className="edit-user-page">


      {/* HEADER */}

      <header className="edit-user-header">

        <h1>
          Edit User
        </h1>


        <div className="edit-user-admin">

          <Bell size={19} />

          <div>
            A
          </div>

          <span>
            Admin
          </span>

        </div>

      </header>



      {/* FORM */}

      <form
        className="edit-user-form-card"
        onSubmit={handleSubmit}
      >


        {/* NAME */}

        <div className="edit-user-field full-width">

          <label>
            Name :
          </label>

          <input
            type="text"

            value={formData.name}

            onChange={(e) =>
              handleChange(
                "name",
                e.target.value
              )
            }
          />

        </div>



        {/* COMPANY */}

        <div className="edit-user-field full-width">

          <label>
            Company Name :
          </label>

          <input
            type="text"

            value={
              formData.companyName
            }

            onChange={(e) =>
              handleChange(
                "companyName",
                e.target.value
              )
            }
          />

        </div>



        <div className="edit-user-grid">


          {/* EMAIL */}

          <div className="edit-user-field">

            <label>
              Email Address :
            </label>

            <input
              type="email"

              value={formData.email}

              onChange={(e) =>
                handleChange(
                  "email",
                  e.target.value
                )
              }
            />

          </div>



          {/* CONTACT */}

          <div className="edit-user-field">

            <label>
              Contact :
            </label>

            <input
              type="text"

              value={formData.contact}

              onChange={(e) =>
                handleChange(
                  "contact",
                  e.target.value
                )
              }
            />

          </div>



          {/* STATUS */}

          <div className="edit-user-field">

            <label>
              Status :
            </label>

            <select
              value={formData.status}

              onChange={(e) =>
                        setFormData(
                        (current) => ({
                            ...current,
                            status: e.target.value as UserStatus,
                        })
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
              Role :
            </label>

            <select
              value={formData.role}

              onChange={(e) =>
                            setFormData(
                            (current) => ({
                                ...current,
                                role: e.target.value as UserRole,
                            })
                            )
                        }
                        >

              <option value="Admin">
                Admin
              </option>

              <option value="User">
                User
              </option>

            </select>

          </div>

        </div>



        {/* ACTION BUTTONS */}

        <div className="edit-user-actions">


          <button
            type="button"
            className="edit-user-cancel"

            onClick={() =>
              navigate("/admin/users")
            }
          >
            Cancel
          </button>


          <button
            type="submit"
            className="edit-user-save"
          >
            Save Changes
          </button>

        </div>

      </form>

    </div>
  )
}


export default EditUser