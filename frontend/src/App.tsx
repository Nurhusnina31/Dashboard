import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/login/login"
import Overview from "./pages/overview/overview"
import Dashboard from "./pages/dashboard/dashboard"
import Devices from "./pages/devices/devices"
import Profile from "./pages/profile/profile"
import ReadingDetails from "./pages/dashboard/readingDetails"
import AllReadings from "./pages/dashboard/allReadings"

import UserManagement from "./pages/admin/userManagement"

import ActivityLogs from "./pages/admin/activityLogs"


import MainLayout from "./layouts/MainLayout"
import TitleManager from "./components/widgets/titleManager"




function App() {

  return (

    <BrowserRouter>
      <TitleManager />

      <Routes>


        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />


        {/* =================================
            ADMIN
        ================================== */}

        <Route
          path="/admin"
          element={
            <MainLayout role="admin" />
          }
        >


          {/* /admin */}

          <Route
            index
            element={
              <Navigate
                to="overview"
                replace
              />
            }
          />


          <Route
            path="overview"
            element={<Overview />}
          />

          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          <Route
            path="dashboard/readings"
            element={<AllReadings />}
          />

          <Route
            path="dashboard/readings/:readingId"
            element={<ReadingDetails />}
          />

          <Route
            path="devices"
            element={<Devices />}
          />

          <Route
            path="profile"
            element={<Profile />}
          />


          {/* ADMIN ONLY */}

          <Route
            path="users"
            element={<UserManagement />}
          />

          

          <Route
            path="activity-logs"
            element={<ActivityLogs />}
          />


        </Route>



        {/* =================================
            NORMAL USER
        ================================== */}

        <Route
          path="/user"
          element={
            <MainLayout role="user" />
          }
        >


          {/* /user */}

          <Route
            index
            element={
              <Navigate
                to="overview"
                replace
              />
            }
          />


          <Route
            path="overview"
            element={<Overview />}
          />

          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          <Route
            path="dashboard/readings"
            element={<AllReadings />}
          />

          <Route
            path="dashboard/readings/:readingId"
            element={<ReadingDetails />}
          />

          <Route
            path="devices"
            element={<Devices />}
          />

          <Route
            path="profile"
            element={<Profile />}
          />


        </Route>


      </Routes>
    </BrowserRouter>
  )
}

export default App