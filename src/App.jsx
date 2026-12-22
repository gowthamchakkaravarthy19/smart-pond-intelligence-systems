
import { useState, useEffect } from 'react'
import './App.css'
import Pond3D from './Pond3D'
function App() {
  const [activeTab, setActiveTab] = useState('Overview')
  const [sensorData, setSensorData] = useState(null) 
  const menu = [
    'Overview',
    'Water Monitoring',
    'AI Prediction',
    'Digital Twin',
    'Alerts'
  ];
  useEffect(() => {
  fetch('http://localhost:5000/api/sensors')
    .then(response => response.json())
    .then(data => setSensorData(data))
    .catch(error => console.log('API Error:', error))
}, [])

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>🌊 Aqua Intelligence</h2>
        <p className="subtitle">Smart Pond System</p>

        <nav>
          {menu.map((item) => (
            <button
              key={item}
              className={activeTab === item ? 'active' : ''}
              onClick={() => setActiveTab(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <h1>{activeTab}</h1>
            <p>Smart Pond Monitoring Dashboard</p>
          </div>
          <span className="status">● System Online</span>
        </header>

        
{activeTab === 'Overview' && (
  <>
    <section className="welcome">
      <h2>Welcome to Aqua Intelligence</h2>
      <p>Monitor pond conditions and analyze water quality.</p>
    </section>

    <section className="cards">
      <div className="card">
        <h3>🌡️ Temperature</h3>
        <h2>28°C</h2>
        <p>Normal Range</p>
      </div>
      <div className="card">
        <h3>💧 Water pH</h3>
        <h2>7.2</h2>
        <p>Healthy Level</p>
      </div>
      <div className="card">
        <h3>🐟 Dissolved Oxygen</h3>
        <h2>6.5 mg/L</h2>
        <p>Good Condition</p>
      </div>
      <div className="card">
        <h3>🌊 Water Quality</h3>
        <h2>Good</h2>
        <p>Monitoring Active</p>
      </div>
    </section>
  </>
)}



{activeTab === 'Water Monitoring' && (
  <section className="details">
    <h2>Water Monitoring</h2>
    <p className="description">
      Real-time pond water parameter monitoring
    </p>

    <div className="cards">
      <div className="card">
        <h3>🌡️ Temperature</h3>
        <h2>{sensorData ? `${sensorData.temperature}°C` : 'Loading...'}</h2>
        <p>Normal Range</p>
      </div>

      <div className="card">
        <h3>💧 Water pH</h3>
        <h2>{sensorData ? sensorData.ph : 'Loading...'}</h2>
        <p>Healthy Level</p>
      </div>

      <div className="card">
        <h3>🫧 Dissolved Oxygen</h3>
        <h2>{sensorData ? `${sensorData.dissolvedOxygen} mg/L` : 'Loading...'}</h2>
        <p>Good Condition</p>
      </div>

      <div className="card">
        <h3>🌊 Water Quality</h3>
        <h2>{sensorData ? sensorData.waterQuality : 'Loading...'}</h2>
        <p>Monitoring Active</p>
      </div>
    </div>
  </section>
)}



{activeTab === 'AI Prediction' && (
  <section className="details">
    <div className="panel">
      <h2>AI Water Quality Prediction</h2>

      <h3>Prediction Result</h3>

      <p>Temperature: Normal</p>
      <p>Water pH: Healthy</p>
      <p>Dissolved Oxygen: Good</p>

      <h3>Overall Pond Health</h3>
      <h2>Good</h2>

      <p>Risk Level: Low</p>

      <h3>AI Suggestions</h3>
      <p>Continue regular water quality monitoring.</p>
      <p>Maintain proper oxygen levels.</p>
    </div>
  </section>
)}


{activeTab === 'Digital Twin' && (
  <section className="details">
    <h2>Digital Twin</h2>
    <p className="description">
      Virtual representation of the Smart Pond System
    </p>
    <Pond3D />
    <div className="cards">
      <div className="card">
        <h3>🌡️ Temperature Simulation</h3>
        <h2>28°C</h2>
        <p>Normal Condition</p>
      </div>

      <div className="card">
        <h3>💧 pH Simulation</h3>
        <h2>7.2</h2>
        <p>Balanced Water</p>
      </div>

      <div className="card">
        <h3>🫧 Oxygen Simulation</h3>
        <h2>6.5 mg/L</h2>
        <p>Healthy Level</p>
      </div>

      <div className="card">
        <h3>🤖 Virtual Pond Status</h3>
        <h2>Healthy</h2>
        <p>Digital Model Active</p>
      </div>
    </div>

    <div className="panel">
      <h2>Digital Twin Overview</h2>
      <p>
        The virtual pond model displays water parameters
        and helps understand possible changes in pond conditions.
      </p>
      <p>Simulation Status: Active</p>
      <p>Data Source: Sample Values</p>
    </div>
  </section>
)}



{activeTab === 'Alerts' && (
  <section className="details">
    <h2>System Alerts</h2>
    <p className="description">
      Pond health notifications and warning information
    </p>

    <div className="cards">
      <div className="card">
        <h3>🟢 System Status</h3>
        <h2>Normal</h2>
        <p>All systems active</p>
      </div>

      <div className="card">
        <h3>💧 Water Quality</h3>
        <h2>Good</h2>
        <p>No quality warning</p>
      </div>

      <div className="card">
        <h3>⚠️ Risk Level</h3>
        <h2>Low</h2>
        <p>No immediate risk detected</p>
      </div>
    </div>

    <div className="panel">
      <h2>Recent Notifications</h2>
      <p>🟢 Temperature is within normal range.</p>
      <p>🟢 Water pH level is healthy.</p>
      <p>🟢 Dissolved oxygen level is good.</p>
      <p>🟢 Pond monitoring system is active.</p>
    </div>

    <div className="panel">
      <h2>Recommended Action</h2>
      <p>Continue regular pond water monitoring.</p>
      <p>Check sensor readings periodically.</p>
    </div>
  </section>
)}



      </main>
    </div>
  )
}

export default App
