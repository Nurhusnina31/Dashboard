import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/login"
import Overview from "./pages/overview"
import Dashboard from "./pages/dashboard"
import Devices from "./pages/devices"
import Profile from "./pages/profile"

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
        </Route>
        

      </Routes>
    </BrowserRouter>
  )
}

export default App