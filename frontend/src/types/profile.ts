export type ProfileData = {
  role: string
  name: string
  companyName: string
  email: string
  organizationName: string
  contact: string
  location: string
  city: string
  state: string
  country: string
  timezone: string
  timeFormat: string
  language: string
  theme: string
}

export type ParameterData = {
  id: number
  name: string
  formula: string
  unit: string
  decimalPlaces: number
  availableUnits: string[]
  description: string
}