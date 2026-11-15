import { useState } from "react"
import "./profile.css"
import { mockProfile, parameters,} from "../../data/mockProfile"
import EditProfileModal from "../../components/profile/editProfile"
import EditParameterModal from "../../components/profile/editParameter"
import type {ProfileData, ParameterData} from "../../types/profile"

import {UserRound, Mail, Phone, MapPin, Building2, Globe2, Clock, Languages, Palette, LockKeyhole, Pencil, MoreVertical} from "lucide-react"


function Profile() {

/*
  =====================================
  PARAMETER SETTINGS
  =====================================
*/

const [
  parameterSettings,
  setParameterSettings,
] =
  useState<ParameterData[]>(
    parameters
  )


const [
  selectedParameter,
  setSelectedParameter,
] =
  useState<ParameterData | null>(
    null
  )


const [
  showEditParameter,
  setShowEditParameter,
] =
  useState(false)


const [
  openParameterMenuId,
  setOpenParameterMenuId,
] =
  useState<number | null>(
    null
  )



 const [profile, setProfile] =
    useState<ProfileData>(mockProfile)
    
    //react state to manage the profile data 
const [showEditProfile, setShowEditProfile] =
  useState(false)

const handleSaveProfile = (
  updatedProfile: ProfileData
) => {

  /*
    FOR NOW:
    Only update React frontend data.
  */

  setProfile(updatedProfile)

  setShowEditProfile(false)
}


  const [activeTab, setActiveTab] =
    useState<"profile" | "parameters">("profile")

  const handleEditParameter = (
  parameter: ParameterData
) => {

  setSelectedParameter(
    parameter
  )

  setShowEditParameter(
    true
  )

  setOpenParameterMenuId(
    null
  )
}



const handleSaveParameter = (
  updatedParameter:
    ParameterData
) => {

  setParameterSettings(
    (currentParameters) =>

      currentParameters.map(
        (parameter) =>

          parameter.id ===
          updatedParameter.id

            ? updatedParameter

            : parameter
      )
  )


  setShowEditParameter(
    false
  )


  setSelectedParameter(
    null
  )
}


  return (
    <div className="profile-page">




      {/* ==============================
          TITLE + TABS
      =============================== */}

      <div className="profile-section-header">

        <div>

          <h2>
            {activeTab === "profile"
              ? "Profile Information"
              : "Parameters"}
          </h2>

          <p>
            {activeTab === "profile"
              ? "View and manage your account information"
              : "View monitoring parameters and measurement units"}
          </p>

        </div>


        <div className="profile-tabs">

          <button
            type="button"

            className={
              activeTab === "profile"
                ? "profile-tab active-tab"
                : "profile-tab"
            }

            onClick={() =>
              setActiveTab("profile")
            }
          >
            Profile
          </button>


          <button
            type="button"

            className={
              activeTab === "parameters"
                ? "profile-tab active-tab"
                : "profile-tab"
            }

            onClick={() =>
              setActiveTab("parameters")
            }
          >
            Parameters
          </button>

        </div>

      </div>



      {/* ==============================
          PROFILE TAB
      =============================== */}

      {activeTab === "profile" && (

        <div className="profile-main-card">


          {/* PROFILE IMAGE */}

          <div className="profile-picture-section">

            <div className="profile-picture">

              <UserRound size={48} />

            </div>


            <div>

              <h3>{profile.name}</h3>

              <span>
                User Account
              </span>

            </div>

          </div>



          {/* PROFILE DETAILS */}

          <div className="profile-columns">


            {/* =========================
                LEFT COLUMN
            ========================== */}

            <div className="profile-column">

              <h3>
                Personal Information
              </h3>


              <div className="profile-info-row">

                <UserRound size={17} />

                <div>
                  <small>Name</small>
                  <strong>{profile.name}</strong>
                </div>

              </div>


              <div className="profile-info-row">

                <Building2 size={17} />

                <div>
                  <small>Company Name</small>
                  <strong>
                    {profile.companyName}
                  </strong>
                </div>

              </div>


              <div className="profile-info-row">

                <Mail size={17} />

                <div>
                  <small>Email</small>
                  <strong>{profile.email}</strong>
                </div>

              </div>


              <div className="profile-info-row">

                <Building2 size={17} />

                <div>
                  <small>Organization Name</small>
                  <strong>
                    {profile.organizationName}
                  </strong>
                </div>

              </div>


              <div className="profile-info-row">

                <Phone size={17} />

                <div>
                  <small>Contact</small>
                  <strong>{profile.contact}</strong>
                </div>

              </div>


              <div className="profile-info-row">

                <MapPin size={17} />

                <div>
                  <small>Location</small>
                  <strong>{profile.location}</strong>
                </div>

              </div>


              <div className="profile-location-grid">

                <div>
                  <small>City</small>
                  <strong>{profile.city}</strong>
                </div>

                <div>
                  <small>State</small>
                  <strong>{profile.state}</strong>
                </div>

                <div>
                  <small>Country</small>
                  <strong>{profile.country}</strong>
                </div>

              </div>

            </div>



            {/* =========================
                RIGHT COLUMN
            ========================== */}

            <div className="profile-column">

              <h3>
                Advanced Options
              </h3>


              <div className="profile-info-row">

                <Globe2 size={17} />

                <div>
                  <small>Timezone</small>
                  <strong>
                    {profile.timezone}
                  </strong>
                </div>

              </div>


              <div className="profile-info-row">

                <Clock size={17} />

                <div>
                  <small>Time Format</small>
                  <strong>
                    {profile.timeFormat}
                  </strong>
                </div>

              </div>


              <div className="profile-info-row">

                <Languages size={17} />

                <div>
                  <small>Language</small>
                  <strong>
                    {profile.language}
                  </strong>
                </div>

              </div>


              <div className="profile-info-row">

                <Palette size={17} />

                <div>
                  <small>Theme</small>
                  <strong>
                    {profile.theme}
                  </strong>
                </div>

              </div>

            </div>

          </div>



          {/* =========================
              BUTTONS
          ========================== */}

          <div className="profile-actions">

            <button
              type="button"
              className="change-password-btn"
            >
              <LockKeyhole size={16} />

              Change Password
            </button>


            <button
              type="button"
              className="edit-profile-btn"

              onClick={() =>
                setShowEditProfile(true)
              }
            >
              <Pencil size={16} />

              Edit Profile
            </button>

          </div>

        </div>

      )}



      {/* ==============================
          PARAMETERS TAB
      =============================== */}

      {activeTab === "parameters" && (

        <div className="parameters-card">


          <div className="parameters-heading">

            <div>
              <h3>
                Monitoring Parameters
              </h3>

              <p>
                Measurement parameters available
                for air quality monitoring.
              </p>
            </div>

          </div>



          <div className="parameters-table-wrapper">

            <table className="parameters-table">

              <thead>

                <tr>

                  <th className="parameter-menu-column">
                  </th>

                  <th>
                    Parameter
                  </th>

                  <th>
                    Formula
                  </th>

                  <th>
                    Unit
                  </th>

                </tr>

              </thead>


              <tbody>

                {
                  parameterSettings.map(
                    (parameter) => (

                      <tr key={parameter.id}>


                        {/* ACTION MENU */}

                        <td
                          className="parameter-action-cell"
                        >

                          <button
                            type="button"

                            className="parameter-menu-button"

                            aria-label={
                              `Options for ${parameter.name}`
                            }

                            onClick={() =>
                              setOpenParameterMenuId(
                                openParameterMenuId ===
                                  parameter.id

                                  ? null

                                  : parameter.id
                              )
                            }
                          >

                            <MoreVertical
                              size={18}
                            />

                          </button>


                          {
                            openParameterMenuId ===
                              parameter.id && (

                              <div className="parameter-row-menu">

                                <button
                                  type="button"

                                  onClick={() =>
                                    handleEditParameter(
                                      parameter
                                    )
                                  }
                                >

                                  <Pencil size={14} />

                                  Edit Unit & Precision

                                </button>

                              </div>

                            )
                          }

                        </td>



                        {/* PARAMETER */}

                        <td>

                          <div className="parameter-name">

                            <span className="parameter-dot">
                            </span>

                            {parameter.name}

                          </div>

                        </td>



                        {/* FORMULA */}

                        <td>

                          <span className="parameter-formula">

                            {parameter.formula}

                          </span>

                        </td>



                        {/* UNIT */}

                        <td>

                          <span className="parameter-unit">

                            {parameter.unit}

                          </span>

                        </td>


                      </tr>

                    )
                  )
                }

              </tbody>

            </table>

          </div>

        </div>

      )}

      <EditProfileModal
          isOpen={showEditProfile}

          profile={profile}

          onClose={() =>
            setShowEditProfile(false)
          }

          onSave={handleSaveProfile}
        />

        <EditParameterModal

            isOpen={
              showEditParameter
            }

            parameter={
              selectedParameter
            }

            onClose={() => {

              setShowEditParameter(
                false
              )

              setSelectedParameter(
                null
              )

            }}

            onSave={
              handleSaveParameter
            }

          />

    </div>
  )
}


export default Profile