import { useState } from "react"
import "./profile.css"
import { mockProfile, parameters,} from "../data/mockProfile"
import EditProfileModal from "../components/profile/editProfile"
import type {ProfileData,} from "../types/profile"

import {UserRound, Bell, Mail, Phone, MapPin, Building2, Globe2, Clock, Languages, Palette, LockKeyhole, Pencil,} from "lucide-react"


function Profile() {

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


  return (
    <div className="profile-page">

      {/* ==============================
          TOP HEADER
      =============================== */}

      <header className="profile-page-header">

        <div>
          <h1>User</h1>

          <p>
            Manage your profile and monitoring preferences
          </p>
        </div>


        <div className="profile-header-user">

          <button
            type="button"
            className="profile-notification"
          >
            <Bell size={20} />

            <span className="profile-notification-dot">
            </span>
          </button>


          <div className="profile-header-avatar">
            U
          </div>


          <div className="profile-header-name">
            <strong>User</strong>
            <small>Monitoring User</small>
          </div>

        </div>

      </header>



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
                  <th>Parameter</th>
                  <th>Unit</th>
                  <th>Description</th>
                </tr>

              </thead>


              <tbody>

                {parameters.map((parameter) => (

                  <tr key={parameter.id}>

                    <td>

                      <div className="parameter-name">

                        <span className="parameter-dot">
                        </span>

                        {parameter.name}

                      </div>

                    </td>


                    <td>
                      <span className="parameter-unit">
                        {parameter.unit}
                      </span>
                    </td>


                    <td>
                      {parameter.description}
                    </td>

                  </tr>

                ))}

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

    </div>
  )
}


export default Profile