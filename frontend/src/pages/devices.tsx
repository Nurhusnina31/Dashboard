import { useState } from "react"
import "./devices.css"
import { devices } from "../data/mockDevices"
import { useNavigate, useLocation } from "react-router-dom"

import {Search, Bell, Cpu, ChevronRight, MapPin, BatteryMedium, Wifi, WifiOff, Map,} from "lucide-react"



function Devices() {

  const location = useLocation()

  const basePath =
    location.pathname.startsWith("/admin")
      ? "/admin"
      : "/user"

  const [search, setSearch] = useState("")

  const navigate = useNavigate()

  const [deviceType, setDeviceType] =
    useState("All")

  const [selectedDeviceId, setSelectedDeviceId] =
    useState("PD001")


  /*
    Filter devices based on
    search and device type
  */

  const filteredDevices = devices.filter((device) => {

    const matchesSearch =
      device.id
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      device.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      device.location
        .toLowerCase()
        .includes(search.toLowerCase())


    const matchesType =
      deviceType === "All" ||
      device.deviceType === deviceType


    return matchesSearch && matchesType

  })


  /*
    Find the device selected by the user
  */

  const selectedDevice =
    devices.find(
      (device) => device.id === selectedDeviceId
    )


  return (
    <div className="devices-page">


      {/* =========================
          HEADER
      ========================== */}

      <header className="devices-header">

        <div>
          <h1>Devices</h1>

        </div>


        <div className="devices-user-area">

          <button
            type="button"
            className="devices-notification"
          >

            <Bell size={20} />

            <span className="devices-notification-dot">
            </span>

          </button>


          <div className="devices-avatar">
            U
          </div>


          <div className="devices-user-info">

            <span>User</span>

            <small>
              Monitoring User
            </small>

          </div>

        </div>

      </header>



      {/* =========================
          FILTER AREA
      ========================== */}

      <div className="devices-controls">


        {/* DEVICE TYPE */}

        <select
          className="device-type-filter"

          value={deviceType}

          onChange={(e) => setDeviceType(e.target.value)
          }
        >

          <option value="All">
            All Device Types
          </option>

          <option value="Polludrone">
            Polludrone
          </option>

        </select>



        {/* SEARCH */}

        <div className="device-search">

          <Search size={18} />

          <input
            type="text"

            placeholder="Search devices..."

            value={search}

            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

      </div>



      {/* =========================
          MAIN CONTENT
      ========================== */}

      <section className="devices-content">


        {/* =========================
            DEVICE LIST
        ========================== */}

        <div className="device-list-card">


          <div className="device-list-header">

            <div>
              <h2>Device List</h2>

              <p>
                {filteredDevices.length} devices
              </p>
            </div>

          </div>



          <div className="device-list">


            {filteredDevices.length > 0 ? (

              filteredDevices.map((device) => (

                <button
                  type="button"

                  key={device.id}

                  className={
                    selectedDeviceId === device.id
                      ? "device-item device-item-selected"
                      : "device-item"
                  }

                  onClick={() =>
                    setSelectedDeviceId(device.id)
                  }
                >


                  {/* DEVICE IMAGE / ICON */}

                  <div className="device-image">

                    <Cpu size={28} />

                  </div>



                  {/* DEVICE INFORMATION */}

                  <div className="device-basic-info">


                    <div
                      className={
                        device.status === "Online"
                          ? "device-status online"
                          : "device-status offline"
                      }
                    >

                      <span></span>

                      {device.status}

                    </div>


                    <div className="device-item-details">


                      <div>
                        <small>
                          Device ID
                        </small>

                        <strong>
                          {device.id}
                        </strong>
                      </div>


                      <div>
                        <small>
                          Location
                        </small>

                        <strong>
                          {device.location}
                        </strong>
                      </div>


                      <div>
                        <small>
                          Device Type
                        </small>

                        <strong>
                          {device.deviceType}
                        </strong>
                      </div>


                    </div>

                  </div>



                  <ChevronRight
                    size={20}
                    className="device-arrow"
                  />

                </button>

              ))

            ) : (

              <div className="no-devices">

                <Cpu size={30} />

                <p>
                  No devices found
                </p>

              </div>

            )}


          </div>

        </div>



        {/* =========================
            DEVICE DETAILS
        ========================== */}

        <div className="device-details-card">


          <div className="device-details-header">

            <div>
              <h2>Device Details</h2>

              <p>
                Selected device information
              </p>
            </div>

          </div>



          {selectedDevice && (

            <>


              {/* DEVICE IMAGE */}

              <div className="selected-device-image">

                <Cpu size={55} />

              </div>



              {/* ONLINE / OFFLINE */}

              <div
                className={
                  selectedDevice.status === "Online"
                    ? "details-status online"
                    : "details-status offline"
                }
              >

                {selectedDevice.status === "Online"
                  ? <Wifi size={15} />
                  : <WifiOff size={15} />
                }

                {selectedDevice.status}

              </div>



              {/* DEVICE NAME */}

              <div className="selected-device-name">

                <h3>
                  {selectedDevice.name}
                </h3>

                <span>
                  {selectedDevice.deviceType}
                </span>

              </div>



              {/* DETAILS */}

              <div className="device-information">


                <div className="information-row">

                  <span>
                    Device ID
                  </span>

                  <strong>
                    {selectedDevice.id}
                  </strong>

                </div>



                <div className="information-row">

                  <span>
                    <MapPin size={15} />
                    Location
                  </span>

                  <strong>
                    {selectedDevice.location}
                  </strong>

                </div>



                <div className="information-row battery-row">

                  <span>
                    <BatteryMedium size={16} />
                    Battery
                  </span>


                  <div className="battery-information">

                    <strong>
                      {selectedDevice.battery}%
                    </strong>


                    <div className="battery-bar">

                      <div
                        className="battery-level"

                        style={{
                          width:
                            `${selectedDevice.battery}%`,
                        }}
                      >
                      </div>

                    </div>

                  </div>

                </div>



                <div className="information-row">

                  <span>
                    Latitude
                  </span>

                  <strong>
                    {selectedDevice.latitude}
                  </strong>

                </div>



                <div className="information-row">

                  <span>
                    Longitude
                  </span>

                  <strong>
                    {selectedDevice.longitude}
                  </strong>

                </div>


              </div>


            
              {/* MAP BUTTON */}
              {/*navigate to overview page with selected device id as query parameter*/}
              <button
                type="button"
                className="view-map-button"
                onClick={() => {navigate(`${basePath}/overview?device=${selectedDevice.id}`)
  }}
              >

                <Map size={17} />

                View on Map

              </button>

            </>

          )}

        </div>

      </section>

    </div>
  )
}


export default Devices