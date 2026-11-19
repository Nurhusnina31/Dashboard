import type {
  ParameterData,
} from "../types/profile"


/*Mock Profile Data-  BACKEND / AUTH LATER*/

export const mockProfile = {

  name:
    "User Name",

  companyName:
    "Enviro Exceltech Sdn Bhd",

  email:
    "user@example.com",

  organizationName:
    "Organization Name",

  contact:
    "+60 12-345 6789",

  location:
    "Selangor",

  city:
    "Cyberjaya",

  state:
    "Selangor",

  country:
    "Malaysia",

  timezone:
    "Asia/Kuala_Lumpur",

  timeFormat:
    "24 hours",

  language:
    "English",

  theme:
    "Light",

}



/*Mock Parameter Data-BACKEND / API LATER:*/


export const parameters:
  ParameterData[] = [


  /*
    =====================================
    1. WIND SPEED
    =====================================
  */

  {
    id: 1,

    name:
      "Wind Speed",

    formula:
      "Wind Speed",

    unit:
      "m/s",

    decimalPlaces:
      2,

    availableUnits: [
      "m/s",
      "knots",
      "mph",
      "km/h",
    ],

    description:
      "Wind speed measurement.",
  },



  /*
    =====================================
    2. WIND DIRECTION
    =====================================
  */

  {
    id: 2,

    name:
      "Wind Direction",

    formula:
      "Wind Direction",

    unit:
      "degree",

    decimalPlaces:
      0,

    availableUnits: [
      "degree",
    ],

    description:
      "Wind direction measurement.",
  },



  /*
    =====================================
    3. METHANE
    =====================================
  */

  {
    id: 3,

    name:
      "Methane",

    formula:
      "CH₄",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Methane gas concentration.",
  },



  /*
    =====================================
    4. TVOC
    =====================================
  */

  {
    id: 4,

    name:
      "TVOC",

    formula:
      "TVOC",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Total volatile organic compound concentration.",
  },



  /*
    =====================================
    5. UV
    =====================================
  */

  {
    id: 5,

    name:
      "UV",

    formula:
      "UV",

    unit:
      "Index",

    decimalPlaces:
      1,

    availableUnits: [
      "Index",
    ],

    description:
      "Ultraviolet radiation index.",
  },



  /*
    =====================================
    6. TEMPERATURE
    =====================================
  */

  {
    id: 6,

    name:
      "Temperature",

    formula:
      "Temperature",

    unit:
      "°C",

    decimalPlaces:
      1,

    availableUnits: [
      "°C",
      "°F",
    ],

    description:
      "Ambient temperature.",
  },



  /*
    =====================================
    7. RAIN
    =====================================
  */

  {
    id: 7,

    name:
      "Rain",

    formula:
      "Rain",

    unit:
      "in",

    decimalPlaces:
      2,

    availableUnits: [
      "in",
      "mm",
    ],

    description:
      "Rainfall measurement.",
  },



  /*
    =====================================
    8. PARTICULATE MATTER 100
    =====================================
  */

  {
    id: 8,

    name:
      "Particulate Matter 100",

    formula:
      "PM₁₀₀",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Particulate matter measurement.",
  },



  /*
    =====================================
    9. PARTICULATE MATTER 1
    =====================================
  */

  {
    id: 9,

    name:
      "Particulate Matter 1",

    formula:
      "PM₁",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Fine particulate matter measurement.",
  },



  /*
    =====================================
    10. PARTICULATE MATTER 10
    =====================================
  */

  {
    id: 10,

    name:
      "Particulate Matter 10",

    formula:
      "PM₁₀",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Particulate matter with aerodynamic diameter up to 10 micrometres.",
  },



  /*
    =====================================
    11. PARTICULATE MATTER 2.5
    =====================================
  */

  {
    id: 11,

    name:
      "Particulate Matter 2.5",

    formula:
      "PM₂.₅",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Fine particulate matter with aerodynamic diameter up to 2.5 micrometres.",
  },



  /*
    =====================================
    12. LMIN
    =====================================
  */

  {
    id: 12,

    name:
      "Lmin",

    formula:
      "Lmin",

    unit:
      "dB",

    decimalPlaces:
      1,

    availableUnits: [
      "dB",
    ],

    description:
      "Minimum recorded sound level.",
  },



  /*
    =====================================
    13. LMAX
    =====================================
  */

  {
    id: 13,

    name:
      "Lmax",

    formula:
      "Lmax",

    unit:
      "dB",

    decimalPlaces:
      1,

    availableUnits: [
      "dB",
    ],

    description:
      "Maximum recorded sound level.",
  },



  /*
    =====================================
    14. LIGHT
    =====================================
  */

  {
    id: 14,

    name:
      "Light",

    formula:
      "Light",

    unit:
      "Lux",

    decimalPlaces:
      1,

    availableUnits: [
      "Lux",
    ],

    description:
      "Ambient light intensity.",
  },



  /*
    =====================================
    15. LEQ
    =====================================
  */

  {
    id: 15,

    name:
      "Leq",

    formula:
      "Leq",

    unit:
      "dB",

    decimalPlaces:
      1,

    availableUnits: [
      "dB",
    ],

    description:
      "Equivalent continuous sound level.",
  },



  /*
    =====================================
    16. RELATIVE HUMIDITY
    =====================================
  */

  {
    id: 16,

    name:
      "R. Humidity",

    formula:
      "R. Humidity",

    unit:
      "%",

    decimalPlaces:
      1,

    availableUnits: [
      "%",
    ],

    description:
      "Relative humidity measurement.",
  },



  /*
    =====================================
    17. SULPHUR DIOXIDE
    =====================================
  */

  {
    id: 17,

    name:
      "Sulphur Dioxide",

    formula:
      "SO₂",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Sulphur dioxide concentration.",
  },



  /*
    =====================================
    18. HYDROGEN SULFIDE
    =====================================
  */

  {
    id: 18,

    name:
      "Hydrogen Sulfide",

    formula:
      "H₂S",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Hydrogen sulfide concentration.",
  },



  /*
    =====================================
    19. OZONE
    =====================================
  */

  {
    id: 19,

    name:
      "Ozone",

    formula:
      "O₃",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Ozone concentration.",
  },



  /*
    =====================================
    20. AMMONIA
    =====================================
  */

  {
    id: 20,

    name:
      "Ammonia",

    formula:
      "NH₃",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Ammonia concentration.",
  },



  /*
    =====================================
    21. NITROGEN DIOXIDE
    =====================================
  */

  {
    id: 21,

    name:
      "Nitrogen Dioxide",

    formula:
      "NO₂",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Nitrogen dioxide concentration.",
  },



  /*
    =====================================
    22. CARBON MONOXIDE
    =====================================
  */

  {
    id: 22,

    name:
      "Carbon Monoxide",

    formula:
      "CO",

    unit:
      "µg/m³",

    decimalPlaces:
      2,

    availableUnits: [
      "µg/m³",
      "mg/m³",
    ],

    description:
      "Carbon monoxide concentration.",
  },



  /*
    =====================================
    23. CARBON DIOXIDE
    =====================================
  */

  {
    id: 23,

    name:
      "Carbon Dioxide",

    formula:
      "CO₂",

    unit:
      "ppm",

    decimalPlaces:
      2,

    availableUnits: [
      "ppm",
    ],

    description:
      "Carbon dioxide concentration.",
  },

]