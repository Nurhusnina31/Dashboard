import {
  Outlet,
} from "react-router-dom"

import Sidebar from "../components/widgets/Sidebar"
import TopBar from "../components/widgets/topBar"


type MainLayoutProps = {
  role: "admin" | "user"
}


function MainLayout({
  role,
}: MainLayoutProps) {

  return (

    <div
      className="
        flex
        min-h-screen

        bg-[#f6f8fc]
      "
    >

      <Sidebar role={role} />


      <div
        className="
          flex-1
          min-w-0

          flex
          flex-col
        "
      >

        <TopBar role={role} />


        <main
          className="
            flex-1
            min-w-0
          "
        >

          <Outlet />

        </main>

      </div>

    </div>

  )
}


export default MainLayout