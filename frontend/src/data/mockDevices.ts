//data will be replaced with API call in the future

export type Device = {
  id: string
  name: string
  location: string
  deviceType: string
  status: "Online" | "Offline"
  battery: number
  latitude: number
  longitude: number
}

export const devices: Device[] = [
  {
    id: "PD001",
    name: "Polludrone 01",
    location: "Site A",
    deviceType: "Polludrone",
    status: "Online",
    battery: 100,
    latitude: 3.139,
    longitude: 101.6869,
  },
  {
    id: "PD002",
    name: "Polludrone 02",
    location: "Site B",
    deviceType: "Polludrone",
    status: "Online",
    battery: 82,
    latitude: 3.141,
    longitude: 101.689,
  },
  {
    id: "PD003",
    name: "Polludrone 03",
    location: "Site C",
    deviceType: "Polludrone",
    status: "Offline",
    battery: 46,
    latitude: 3.143,
    longitude: 101.691,
  },
]