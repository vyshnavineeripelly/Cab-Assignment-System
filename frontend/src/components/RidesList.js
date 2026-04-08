import React, { useState, useEffect } from 'react';
import { rideAPI } from '../api';
import './RidesList.css';

function RidesList({ refreshTrigger }) {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRides();
  }, [refreshTrigger]);

  useEffect(() => {
    // Refresh rides every 3 seconds for real-time updates
    const interval = setInterval(fetchRides, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchRides = async () => {
    setLoading(true);
    setError('');

    try {
      console.log('📤 Fetching rides...');
      const response = await rideAPI.getAllRides();
      console.log('📥 Response:', response.data);
      
      if (response.data.success) {
        setRides(response.data.data);
        console.log(`✅ Found ${response.data.data.length} rides`);
      } else {
        setError(response.data.message || 'Failed to fetch rides');
      }
    } catch (err) {
      console.error('❌ Error:', err);
      setError(`Error: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteRide = async (rideId) => {
    try {
      console.log(`📤 Completing ride ${rideId}...`);
      const response = await rideAPI.completeRide(rideId);
      console.log('📥 Response:', response.data);
      
      if (response.data.success) {
        console.log('✅ Ride completed');
        fetchRides(); // Refresh the list
      }
    } catch (err) {
      console.error('❌ Error completing ride:', err);
    }
  };

  return (
    <div className="rides-list-container">
      <h2>📋 Ride History</h2>

      {loading && <p className="loading">Loading rides...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && rides.length === 0 && (
        <p className="no-data">No rides requested yet.</p>
      )}

      {!loading && rides.length > 0 && (
        <table className="rides-table">
          <thead>
            <tr>
              <th>Ride ID</th>
              <th>User Location</th>
              <th>Driver</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rides.map((ride) => (
              <tr key={ride.id} className={`status-${ride.status}`}>
                <td>#{ride.id}</td>
                <td>({ride.user_x}, {ride.user_y})</td>
                <td>{ride.driver_name || 'N/A'}</td>
                <td>
                  <span className={`status-badge ${ride.status}`}>
                    {ride.status === 'assigned' ? '🚗 Assigned' : '✅ Completed'}
                  </span>
                </td>
                <td>
                  {ride.status === 'assigned' && (
                    <button
                      className="btn-complete"
                      onClick={() => handleCompleteRide(ride.id)}
                    >
                      Complete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default RidesList;
