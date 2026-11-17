import { useState } from "react"

import {mockProfile,parameters,} from "../../data/mockProfile"

import EditProfileModal from "../../components/profile/editProfile"

import EditParameterModal from "../../components/profile/editParameter"

import ProfileInformation
  from "../../components/profile/ProfileInformation"

import ParameterSettings
  from "../../components/profile/ParameterSettings"

import type {
  ProfileData,
  ParameterData,
} from "../../types/profile"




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



  /*
    =====================================
    PROFILE SETTINGS
    =====================================
  */

  const [
    profile,
    setProfile,
  ] =
    useState<ProfileData>(
      mockProfile
    )


  const [
    showEditProfile,
    setShowEditProfile,
  ] =
    useState(false)



  /*
    =====================================
    ACTIVE TAB
    =====================================
  */

  const [
    activeTab,
    setActiveTab,
  ] =
    useState<
      "profile" | "parameters"
    >("profile")



  /*
    =====================================
    SAVE PROFILE
    =====================================
  */

  const handleSaveProfile = (
    updatedProfile: ProfileData
  ) => {

    /*
      FOR NOW:
      Only update React frontend data.
    */

    setProfile(
      updatedProfile
    )

    setShowEditProfile(
      false
    )
  }



  /*
    =====================================
    EDIT PARAMETER
    =====================================
  */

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



  /*
    =====================================
    SAVE PARAMETER
    =====================================
  */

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

    <div
      className="
        min-h-screen
        w-full
        box-border

        bg-[#f6f8fc]

        px-7
        py-6

        max-[650px]:p-[18px]
      "
    >


      {/* ==============================
          TITLE + TABS
      =============================== */}

      <div
        className="
          mb-[14px]

          flex
          items-end
          justify-between

          max-[650px]:flex-col
          max-[650px]:items-stretch
          max-[650px]:gap-[15px]
        "
      >


        <div>

          <h2
            className="
              m-0

              text-lg
              font-semibold
              text-[#344054]
            "
          >

            {
              activeTab === "profile"
                ? "Profile Information"
                : "Parameters"
            }

          </h2>


          <p
            className="
              mt-[5px]
              mb-0

              text-[11px]
              text-[#98a2b3]
            "
          >

            {
              activeTab === "profile"
                ? "View and manage your account information"
                : "View monitoring parameters and measurement units"
            }

          </p>

        </div>



        {/* TABS */}

        <div
          className="
            flex

            rounded-lg
            bg-[#edf1f7]

            p-[3px]

            max-[650px]:w-full
          "
        >


          <button
            type="button"

            className={`
              min-w-[95px]

              cursor-pointer

              rounded-md
              border-0

              px-[14px]
              py-2

              text-[11px]

              transition-all
              duration-200

              max-[650px]:flex-1

              ${
                activeTab === "profile"

                  ? `
                      bg-white
                      font-semibold
                      text-[#183b70]

                      shadow-[0_1px_4px_rgba(15,23,42,0.08)]
                    `

                  : `
                      bg-transparent
                      text-[#667085]

                      hover:text-[#183b70]
                    `
              }
            `}

            onClick={() =>
              setActiveTab(
                "profile"
              )
            }
          >

            Profile

          </button>



          <button
            type="button"

            className={`
              min-w-[95px]

              cursor-pointer

              rounded-md
              border-0

              px-[14px]
              py-2

              text-[11px]

              transition-all
              duration-200

              max-[650px]:flex-1

              ${
                activeTab === "parameters"

                  ? `
                      bg-white
                      font-semibold
                      text-[#183b70]

                      shadow-[0_1px_4px_rgba(15,23,42,0.08)]
                    `

                  : `
                      bg-transparent
                      text-[#667085]

                      hover:text-[#183b70]
                    `
              }
            `}

            onClick={() =>
              setActiveTab(
                "parameters"
              )
            }
          >

            Parameters

          </button>


        </div>

      </div>



      {/* ==============================
          PROFILE TAB
      =============================== */}

      {
        activeTab === "profile" && (

          <ProfileInformation
          profile={profile}

          onEditProfile={() =>
            setShowEditProfile(true)
          }
        />

        )
      }



      {/* ==============================
          PARAMETERS TAB
      =============================== */}

      {
        activeTab === "parameters" && (

          <ParameterSettings
            parameters={
              parameterSettings
            }

            openMenuId={
              openParameterMenuId
            }

            onToggleMenu={
              setOpenParameterMenuId
            }

            onEditParameter={
              handleEditParameter
            }
          />

        )
      }



      {/* ==============================
          EDIT PROFILE MODAL
      =============================== */}

      <EditProfileModal
        isOpen={
          showEditProfile
        }

        profile={
          profile
        }

        onClose={() =>
          setShowEditProfile(
            false
          )
        }

        onSave={
          handleSaveProfile
        }
      />



      {/* ==============================
          EDIT PARAMETER MODAL
      =============================== */}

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