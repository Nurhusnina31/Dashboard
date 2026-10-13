import "./overview.css"
import { useSearchParams } from "react-router-dom"
import { devices } from "../data/mockDevices"

import {Search, Bell, RadioTower, MonitorCheck, TriangleAlert, MapPin, Thermometer, X,} from "lucide-react"

function Overview() {

const [searchParams, setSearchParams] = useSearchParams()

const selectedDeviceId = searchParams.get("device")

const selectedDevice = devices.find(
  (device) => device.id === selectedDeviceId
)

const clearSelectedDevice = () => {
  const newParams = new URLSearchParams(searchParams)

  newParams.delete("device")

  setSearchParams(newParams, {
    replace: true,
  })
}



  return (
    <div className="overview-page">

      {/* =========================
          TOP BAR
      ========================== */}
      <div className="overview-topbar">

        {/* Search */}
        <div className="overview-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search devices, sites or alerts..."
          />
        </div>


        {/* Right side */}
        <div className="topbar-right">

          {/* Device filter */}
          <select className="device-filter">
            <option>All Devices</option>
            <option>Device 1</option>
            <option>Device 2</option>
            <option>Device 3</option>
          </select>


          {/* Notification */}
          <button
            type="button"
            className="notification-button"
          >
            <Bell size={20} />

            <span className="notification-dot"></span>
          </button>


          {/* User */}
          <div className="user-profile">

            <div className="user-avatar">
              U
            </div>

            <div className="user-info">
              <span>User</span>
              <small>Monitoring User</small>
            </div>

          </div>

        </div>

      </div>


      {/* =========================
          PAGE TITLE
      ========================== */}
      <div className="overview-heading">

        <h1>Overview</h1>

        <p>
          Monitor device status and recent air quality activity
        </p>

      </div>


      {/* =========================
          SUMMARY CARDS
      ========================== */}
      <section className="summary-cards">

        {/* Total Devices */}
        <div className="summary-card">

          <div className="summary-card-header">

            <div className="summary-icon total-device-icon">
              <RadioTower size={21} />
            </div>

            <span>
              Total Devices
            </span>

          </div>

          <h2>3</h2>

          <p>
            All registered devices
          </p>

        </div>


        {/* Active Devices */}
        <div className="summary-card">

          <div className="summary-card-header">

            <div className="summary-icon active-device-icon">
              <MonitorCheck size={21} />
            </div>

            <span>
              Active Devices
            </span>

          </div>

          <h2>3</h2>

          <p className="online-status">
            <span className="small-status-dot"></span>
            All systems operational
          </p>

        </div>


        {/* Alerts */}
        <div className="summary-card">

          <div className="summary-card-header">

            <div className="summary-icon alert-summary-icon">
              <TriangleAlert size={21} />
            </div>

            <span>
              Alerts
            </span>

          </div>

          <h2>1</h2>

          <p>
            Requires attention
          </p>

        </div>


        {/* Recent Alerts */}
        <div className="summary-card">

          <div className="summary-card-header">

            <div className="summary-icon recent-alert-icon">
              <Bell size={21} />
            </div>

            <span>
              Recent Alerts
            </span>

          </div>

          <h2>2</h2>

          <p>
            In the last 7 days
          </p>

        </div>

      </section>


      {/* =========================
          MAP + RECENT ALERTS
      ========================== */}
      <section className="overview-main-content">

        {/* =========================
            MAP
        ========================== */}
        <div className="map-card">

          <div className="map-card-header">

            <div className="map-title">

              <div className="map-icon">
                <MapPin size={20} />
              </div>

              <div>
                <h3>Map View</h3>

                <p>
                  Live Sensor Data Overview
                </p>
              </div>

            </div>


            <div className="realtime-badge">

              <span className="realtime-dot"></span>

              Real-Time

            </div>

          </div>


          {/* SELECTED DEVICE INFORMATION from device menu */}
          {selectedDevice && (
            <div className="selected-map-device">

              <div className="selected-device-content">

                <strong>
                  {selectedDevice.name}
                </strong>

                <span>
                  {selectedDevice.id} • {selectedDevice.location}
                </span>

                <span
                  className={
                    selectedDevice.status === "Online"
                      ? "selected-device-online"
                      : "selected-device-offline"
                  }
                >
                  {selectedDevice.status}
                </span>

              </div>


              <button
                type="button"
                className="clear-device-button"
                onClick={clearSelectedDevice}
                title="Clear selected device"
              >
                <X size={17} />
              </button>

            </div>
          )}


          {/* Temporary Map */}
          <div className="map-placeholder">

            <p className="map-text">
              Map
            </p>


            {/* Temporary mock device marker */}
            <div className="map-device map-device-one">

              <span className="device-location-dot"></span>

              <div>
                <strong>Device 1</strong>
                <small>Site A</small>
              </div>

            </div>


            <div className="map-device map-device-two">

              <span className="device-location-dot"></span>

              <div>
                <strong>Device 2</strong>
                <small>Site B</small>
              </div>

            </div>


            <div className="map-device map-device-three">

              <span className="device-location-dot"></span>

              <div>
                <strong>Device 3</strong>
                <small>Site C</small>
              </div>

            </div>

          </div>

        </div>


        {/* =========================
            RECENT ALERTS
        ========================== */}
        <div className="recent-alerts-card">

          <div className="recent-alerts-header">

            <div>
              <h3>Recent Alerts</h3>

              <p>
                Latest device notifications
              </p>
            </div>

            <Bell size={19} />

          </div>


          {/* Alert 1 */}
          <div className="alert-row">

            <div className="alert-row-icon warning-icon">
              <TriangleAlert size={19} />
            </div>

            <div className="alert-details">

              <strong>
                High PM 2.5
              </strong>

              <span>
                Device 1 / Site A
              </span>

            </div>

            <span className="alert-time">
              10:12 AM
            </span>

          </div>


          {/* Alert 2 */}
          <div className="alert-row">

            <div className="alert-row-icon temperature-icon">
              <Thermometer size={19} />
            </div>

            <div className="alert-details">

              <strong>
                Temperature High
              </strong>

              <span>
                Device 1 / Site A
              </span>

            </div>

            <span className="alert-time">
              Yesterday
            </span>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Overview