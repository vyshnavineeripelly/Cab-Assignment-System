import React, { useState, useEffect } from 'react';
import AddDriverForm from './components/AddDriverForm';
import RequestRideForm from './components/RequestRideForm';
import DriversList from './components/DriversList';
import RidesList from './components/RidesList';
import './App.css';

function App() {
  const [driverRefreshTrigger, setDriverRefreshTrigger] = useState(0);
  const [rideRefreshTrigger, setRideRefreshTrigger] = useState(0);
  const [serverStatus, setServerStatus] = useState('checking');

  useEffect(() => {
    checkServerStatus();
  }, []);

  const checkServerStatus = async () => {
    try {
      console.log('🔍 Checking server status...');
      const response = await fetch('http://localhost:5000/health');
      if (response.ok) {
        console.log('✅ Server is running!');
        setServerStatus('connected');
      } else {
        console.warn('⚠️ Server responded with status:', response.status);
        setServerStatus('error');
      }
    } catch (error) {
      console.error('❌ Server connection failed:', error.message);
      setServerStatus('disconnected');
    }
  };

  const handleDriverAdded = () => {
    // Trigger drivers list refresh
    setDriverRefreshTrigger(prev => prev + 1);
  };

  const handleRideRequested = () => {
    // Trigger rides list refresh immediately
    setRideRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>🚕 Cab Assignment System</h1>
          <p>Intelligent ride assignment based on driver proximity</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Server Status: 
            <span style={{
              marginLeft: '0.5rem',
              color: serverStatus === 'connected' ? '#4caf50' : 
                     serverStatus === 'checking' ? '#ff9800' : '#f44336'
            }}>
              {serverStatus === 'connected' && '✅ Connected'}
              {serverStatus === 'checking' && '⏳ Checking...'}
              {serverStatus === 'disconnected' && '❌ Backend Down'}
              {serverStatus === 'error' && '⚠️ Error'}
            </span>
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {/* Top Section - Forms */}
          <div className="forms-section">
            <AddDriverForm onDriverAdded={handleDriverAdded} />
            <RequestRideForm onRideRequested={handleRideRequested} />
          </div>

          {/* Bottom Section - Lists */}
          <div className="lists-section">
            <DriversList refreshTrigger={driverRefreshTrigger} />
            <RidesList refreshTrigger={rideRefreshTrigger} />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2026 Cab Assignment System | Built with React & Node.js</p>
      </footer>
    </div>
  );
}

export default App;
