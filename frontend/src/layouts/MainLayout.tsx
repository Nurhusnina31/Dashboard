import {
  useState,
} from "react"

import {
  Outlet,
} from "react-router-dom"

import Sidebar
  from "../components/widgets/Sidebar"

import TopBar
  from "../components/widgets/topBar"


type MainLayoutProps = {

  role:
    "admin" | "user"

}


function MainLayout({
  role,
}: MainLayoutProps) {


  const [
    sidebarOpen,
    setSidebarOpen,
  ] =
    useState(false)



  return (

    <div
      className="
        flex
        min-h-screen
        w-full

        bg-[#f6f8fc]
      "
    >


      <Sidebar

        role={
          role
        }

        isOpen={
          sidebarOpen
        }

        onToggle={
          setSidebarOpen
        }

      />



      <div
        className="
          flex
          min-w-0
          flex-1
          flex-col
        "
      >

        <TopBar

          role={
            role
          }

          onMenuClick={() =>
            setSidebarOpen(
              true
            )
          }

        />


        <main
          className="
            min-w-0
            flex-1

            bg-[#f6f8fc]
          "
        >

          <Outlet />

        </main>


      </div>


    </div>

  )
}


export default MainLayout