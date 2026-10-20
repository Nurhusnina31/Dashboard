import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/login"
import Overview from "./pages/overview"
import Dashboard from "./pages/dashboard"
import Devices from "./pages/devices"
import Profile from "./pages/profile"
import ReadingDetails from "./pages/readingDetails"
import AllReadings from "./pages/allReadings"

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
        </Route>
        <Route path="/readings" element={<AllReadings />} />
        
      </Routes>
    </BrowserRouter>
  )
}

export default App