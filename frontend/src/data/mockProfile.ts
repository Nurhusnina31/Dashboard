//import { useState } from "react"
//import type { ProfileData } from "../types/profile"

/*export const mockUserProfile = {
  id: 2,
  name: "Normal User",
  email: "user@example.com",
  role: "User",
  status: "Active",
  lastLogin: "14 Oct 2026, 9:30 AM",
}

export const mockAdminProfile = {
  id: 1,
  name: "System Admin",
  email: "admin@example.com",
  role: "Admin",
  status: "Active",
  lastLogin: "14 Oct 2026, 8:45 AM",
}*/

/*
    MOCK PROFILE DATA

    Later this will come from backend/authentication and real data.
  */
  export const mockProfile = {
    name: "User Name",
    companyName: "Enviro Exceltech Sdn Bhd",
    email: "user@example.com",
    organizationName: "Organization Name",
    contact: "+60 12-345 6789",
    location: "Selangor",
    city: "Cyberjaya",
    state: "Selangor",
    country: "Malaysia",

    timezone: "Asia/Kuala_Lumpur",
    timeFormat: "24 hours",
    language: "English",
    theme: "Light",
  }


  /*
    MOCK PARAMETER DATA

    Later replace with real parameter metadata
    from backend/API.
  */
  export const parameters = [
    {
      id: 1,
      name: "PM2.5",
      unit: "µg/m³",
      description: "Fine particulate matter",
    },

    {
      id: 2,
      name: "PM10",
      unit: "µg/m³",
      description: "Particulate matter",
    },

    {
      id: 3,
      name: "Temperature",
      unit: "°C",
      description: "Ambient temperature",
    },

    {
      id: 4,
      name: "Humidity",
      unit: "%",
      description: "Relative humidity",
    },
  ]