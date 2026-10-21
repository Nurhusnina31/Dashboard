import {
  Navigate,
  Outlet,
} from "react-router-dom"

import {
  currentUser,
} from "../data/mockCurrentUser"


function AdminRoute() {

  if (currentUser.role !== "admin") {

    return (
      <Navigate
        to="/overview"
        replace
      />
    )
  }


  return <Outlet />
}


export default AdminRoute