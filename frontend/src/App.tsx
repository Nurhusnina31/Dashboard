import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom"

import Login from "./pages/login/login"
import Overview from "./pages/overview/OverviewPage"
import Dashboard from "./pages/dashboard/DashboardPage"
import Devices from "./pages/devices/DevicesPage"
import Profile from "./pages/profile/ProfilePage"
import ReadingDetails from "./pages/dashboard/ReadingDetailsPage"
import AllReadings from "./pages/dashboard/AllReadingsPage"

import UserManagement from "./pages/admin/UserManagementPage"
import ActivityLogs from "./pages/admin/ActivityLogsPage"

import MainLayout from "./layouts/MainLayout"
import TitleManager from "./components/widgets/titleManager"
import ProtectedRoute from "./components/ProtectedRoute"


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
          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            />
          }
        >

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

        </Route>



        {/* =================================
            NORMAL USER
        ================================== */}

        <Route
          element={
            <ProtectedRoute
              allowedRoles={["user"]}
            />
          }
        >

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

        </Route>


      </Routes>
    </BrowserRouter>
  )
}

export default App