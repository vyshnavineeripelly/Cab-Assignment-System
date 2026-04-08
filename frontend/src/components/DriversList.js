import React, { useState, useEffect } from 'react';
import { driverAPI } from '../api';
import './DriversList.css';

function DriversList({ refreshTrigger }) {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDrivers();
  }, [refreshTrigger]);

  const fetchDrivers = async () => {
    setLoading(true);
    setError('');

    try {
      console.log('📤 Fetching drivers...');
      const response = await driverAPI.getAllDrivers();
      console.log('📥 Response:', response.data);
      
      if (response.data.success) {
        setDrivers(response.data.data);
        console.log(`✅ Found ${response.data.data.length} drivers`);
      } else {
        setError(response.data.message || 'Failed to fetch drivers');
      }
    } catch (err) {
      console.error('❌ Error:', err);
      setError(`Error: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="drivers-list-container">
      <h2>📊 All Drivers</h2>
      
      {loading && <p className="loading">Loading drivers...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && drivers.length === 0 && (
        <p className="no-data">No drivers added yet. Add a driver above!</p>
      )}

      {!loading && drivers.length > 0 && (
        <table className="drivers-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>X</th>
              <th>Y</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver) => (
              <tr key={driver.id} className={driver.available ? 'available' : 'unavailable'}>
                <td>{driver.id}</td>
                <td>{driver.name}</td>
                <td>{driver.x}</td>
                <td>{driver.y}</td>
                <td>
                  <span className={`status-badge ${driver.available ? 'available' : 'unavailable'}`}>
                    {driver.available ? '🟢 Available' : '🔴 Busy'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DriversList;
