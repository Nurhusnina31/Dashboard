import { isAxiosError } from "axios"
import { getProfile, updateProfile } from "../../services/profile.service"
import {
  useEffect,
  useState,
} from "react"


import {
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



  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [profileError, setProfileError] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [isSavingProfile, setIsSavingProfile] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    void getProfile(controller.signal)
      .then((account) => {
        if (!controller.signal.aborted) setProfile(account)
      })
      .catch(() => {
        if (!controller.signal.aborted) setProfileError("Unable to load your profile.")
      })

    return () => controller.abort()
  }, [])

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



  const handleSaveProfile = async (updatedProfile: ProfileData) => {
    if (isSavingProfile) return
    setIsSavingProfile(true)
    setSaveError(null)

    try {
      setProfile(await updateProfile(updatedProfile))
      setShowEditProfile(false)
    } catch (error) {
      if (isAxiosError<{ message?: string }>(error) && error.response) {
        const { status, data } = error.response
        setSaveError(status === 400 && typeof data?.message === "string"
          ? data.message
          : `Unable to save your profile (HTTP ${status}).`)
      } else {
        setSaveError("Unable to reach the profile service. Try again.")
      }
    } finally {
      setIsSavingProfile(false)
    }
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



      {activeTab === "profile" && (
        profile ? (
          <ProfileInformation
            profile={profile}
            onEditProfile={() => {
              setSaveError(null)
              setShowEditProfile(true)
            }}
          />
        ) : (
          <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600" role="status">
            {profileError ?? "Loading your profile..."}
          </p>
        )
      )}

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



      {profile && (
        <EditProfileModal
          isOpen={showEditProfile}
          profile={profile}
          onClose={() => {
            if (!isSavingProfile) setShowEditProfile(false)
          }}
          onSave={handleSaveProfile}
          isSaving={isSavingProfile}
          error={saveError}
        />
      )}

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