import "./overview.css"
import { RadioTower } from "lucide-react"

function Overview() {
  return (
    <div className="overview-page">

      {/* TOP HEADER */}
      <header className="overview-header">

        <h1>Overview</h1>

        <div className="overview-user">
          <span className="notification-icon">🔔</span>

          <div className="user-avatar">
            U
          </div>

          <span>User</span>
        </div>

      </header>


      {/* DEVICE FILTER */}
      <div className="device-filter">
        <select>
          <option>Devices</option>
          <option>Device 1</option>
          <option>Device 2</option>
          <option>Device 3</option>
        </select>
      </div>


      {/* SUMMARY CARDS */}
      <section className="summary-cards">

        <div className="summary-card">
            <div className="summary-card-header">
            <div className="summary-icon">
                <RadioTower size={20} />
            </div>

            <p>Total Devices</p>
            </div>

            <h2>3</h2>

            <small>All registered devices</small>
        </div>

        <div className="summary-card">
          <p>Active Devices</p>
          <h2>3</h2>
        </div>

        <div className="summary-card">
          <p>Alerts</p>
          <h2>1</h2>
        </div>

        <div className="summary-card">
          <p>Recent Alerts</p>
          <h2>2</h2>
          <small>In last 7 days</small>
        </div>

      </section>


      {/* LOWER CONTENT */}
      <section className="overview-content">

        {/* MAP */}
        <div className="map-card">

          <div className="map-header">
            <div>
              <h3>Map View</h3>
              <small>Live Sensor Data Overview</small>
            </div>

            <span className="realtime-badge">
              Real-Time
            </span>
          </div>

          <div className="map-placeholder">
            Map
          </div>

        </div>


        {/* RECENT ALERTS */}
        <div className="alerts-card">

          <h3>Recent Alerts</h3>

          <div className="alert-item">
            <span>⚠️</span>

            <div>
              <strong>High PM 2.5</strong>
              <p>Device 1 / Site A</p>
            </div>

            <small>10:12 AM</small>
          </div>


          <div className="alert-item">
            <span>🌡️</span>

            <div>
              <strong>Temperature High</strong>
              <p>Device 1 / Site A</p>
            </div>

            <small>Yesterday</small>
          </div>

        </div>

      </section>

    </div>
  )
}

export default Overview