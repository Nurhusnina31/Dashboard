export type AlertNotification = {

  id:
    number

  deviceId:
    string

  deviceName:
    string

  location:
    string

  status:
    "Online" | "Offline"

  message:
    string

  time:
    string

  read:
    boolean

}


export const mockAlerts: AlertNotification[] = [

  {
    id: 1,

    deviceId:
      "PD003",

    deviceName:
      "Device 03",

    location:
      "Site C",

    status:
      "Offline",

    message:
      "The monitoring device is currently offline.",

    time:
      "5 min ago",

    read:
      false,
  },


  {
    id: 2,

    deviceId:
      "PD001",

    deviceName:
      "Device 01",

    location:
      "Site A",

    status:
      "Online",

    message:
      "The monitoring device is online and operating normally.",

    time:
      "20 min ago",

    read:
      false,
  },


  {
    id: 3,

    deviceId:
      "PD002",

    deviceName:
      "Device 02",

    location:
      "Site B",

    status:
      "Online",

    message:
      "The monitoring device has reconnected successfully.",

    time:
      "1 hour ago",

    read:
      true,
  },

]