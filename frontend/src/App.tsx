import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/login"
import Overview from "./pages/overview"
import Dashboard from "./pages/dashboard"
import Devices from "./pages/devices"
import Profile from "./pages/profile"
import ReadingDetails from "./pages/readingDetails"
import AllReadings from "./pages/allReadings"

import UserManagement from "./pages/admin/userManagement"
import EditUser from "./pages/admin/editUser"
import ActivityLogs from "./pages/admin/activityLogs"

import MainLayout from "./layouts/MainLayout"
import TitleManager from "./components/titleManager"




function App() {
  return (
    <BrowserRouter>
      <TitleManager />
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route element={<MainLayout />}>
          <Route path="/overview" element={<Overview />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/devices" element={<Devices />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard/readings/:readingId" element={<ReadingDetails />} />
          <Route path="/dashboard/readings" element={<AllReadings />} />

          {/*Admin */}

        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/users/:userId/edit" element={<EditUser />}
/>
        <Route path="/admin/activity-logs" element={<ActivityLogs />} />


        </Route>
        
   
      </Routes>
    </BrowserRouter>
  )
}

export default App