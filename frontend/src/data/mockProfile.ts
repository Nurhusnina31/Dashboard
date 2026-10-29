//import { useState } from "react"
import type { ParameterData } from "../types/profile"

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

    Later replace with real parameter 
    from backend/API.
  */


export const parameters: ParameterData[] = [

  {
    id: 1,
    name: "Wind Speed",
    formula: "Wind Speed",
    unit: "m/s",
    decimalPlaces: 2,
    availableUnits: [
      "m/s",
      "knots",
      "mph",
      "km/h",
    ],
    description:
      "Wind speed measurement.",
  },


  {
    id: 2,
    name: "Wind Direction",
    formula: "Wind Direction",
    unit: "degree",
    decimalPlaces: 0,
    availableUnits: [
      "degree",
    ],
    description:
      "Wind direction measurement.",
  },


  {
    id: 3,
    name: "Temperature",
    formula: "Temperature",
    unit: "°C",
    decimalPlaces: 1,
    availableUnits: [
      "°C",
      "°F",
    ],
    description:
      "Ambient temperature.",
  },


  {
    id: 4,
    name: "PM2.5",
    formula: "PM2.5",
    unit: "µg/m³",
    decimalPlaces: 2,
    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],
    description:
      "Fine particulate matter.",
  },


  {
    id: 5,

    name: "PM10",

    formula: "PM10",

    unit: "µg/m³",

    decimalPlaces: 2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Particulate matter.",
  },


  {
    id: 6,

    name: "Humidity",

    formula: "Humidity",

    unit: "%",

    decimalPlaces: 1,

    availableUnits: [
      "%",
    ],

    description:
      "Relative humidity.",
  },

]