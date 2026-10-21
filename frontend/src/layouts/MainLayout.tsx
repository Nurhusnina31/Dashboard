import { Outlet } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import "./MainLayout.css"

type MainLayoutProps = {
  role: "admin" | "user"
}

function MainLayout({
   role }: MainLayoutProps) {
    
  return (
    <div className="main-layout">
      <Sidebar role={role} />

      <hr />

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout