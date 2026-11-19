import {
  useState,
} from "react"


import {
  mockProfile,
  parameters,
} from "../../data/mockProfile"


import EditProfileModal
  from "../../components/profile/editProfile"

import EditParameterModal
  from "../../components/profile/editParameter"

import ProfileInformation
  from "../../components/profile/ProfileInformation"

import ParameterSettings
  from "../../components/profile/ParameterSettings"


import type {
  ProfileData,
  ParameterData,
} from "../../types/profile"





function Profile() {


  {/*Parameter Settings - BACKEND / API LATER
    CURRENT:
    Initial parameter data comes from mockProfile.ts*/}

  const [
    parameterSettings,
    setParameterSettings,
  ] =
    useState<ParameterData[]>(
      parameters
    )



  {/*Selected Parameter*/}

  const [
    selectedParameter,
    setSelectedParameter,
  ] =
    useState<ParameterData | null>(
      null
    )



  /*Edit Parameter Drawer State*/

  const [
    showEditParameter,
    setShowEditParameter,
  ] =
    useState(false)



  {/*Parameter Menu State */}

  const [
    openParameterMenuId,
    setOpenParameterMenuId,
  ] =
    useState<number | null>(
      null
    )



  {/*Profile Settings - BACKEND / API LATER
    CURRENT:
    Profile starts from mockProfile.*/}

  const [
    profile,
    setProfile,
  ] =
    useState<ProfileData>(
      mockProfile
    )



  {/*Edit Profile Drawer State */}

  const [
    showEditProfile,
    setShowEditProfile,
  ] =
    useState(false)



  {/*Active Tab*/}

  const [
    activeTab,
    setActiveTab,
  ] =
    useState<
      "profile" | "parameters"
    >("profile")



  {/*Save Profile -BACKEND / API LATER
  
    CURRENT:
    Only updates React frontend state.*/}

  const handleSaveProfile = (
    updatedProfile: ProfileData
  ) => {

    /*
      CURRENT:
      Frontend-only update.
    */

    setProfile(
      updatedProfile
    )


    setShowEditProfile(
      false
    )


  }



  {/*Edit Parameter*/}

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



  /*Save Parameter - BACKEND / API LATER*/

  const handleSaveParameter = (
    updatedParameter:
      ParameterData
  ) => {


    /*
      CURRENT:
      Frontend-only update.
    */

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


      {/* Title + Tabs */}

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



        {/* Tab for Profile and Parameter */}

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



      {/* Profile Tab - BACKEND / API LATER*/}

      {
        activeTab === "profile" && (

          <ProfileInformation

            profile={
              profile
            }

            onEditProfile={() =>
              setShowEditProfile(
                true
              )
            }

          />

        )
      }



      {/* Parameters Tab - BACKEND / API LATER*/}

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



      {/* Edit Profile Modal- BACKEND / API LATER */}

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



      {/* Edit Parameter Modal- BACKEND / API LATER */}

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