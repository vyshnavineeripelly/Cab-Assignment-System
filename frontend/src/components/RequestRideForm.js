import React, { useState } from 'react';
import { rideAPI } from '../api';
import './RequestRideForm.css';

function RequestRideForm({ onRideRequested }) {
  const [formData, setFormData] = useState({
    user_x: '',
    user_y: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [assignedDriver, setAssignedDriver] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setAssignedDriver(null);
    setUserLocation(null);

    try {
      // Validate input
      if (!formData.user_x || !formData.user_y) {
        setMessage('Please fill all fields');
        setMessageType('error');
        setLoading(false);
        return;
      }

      // Parse coordinates as numbers
      const user_x = parseInt(formData.user_x, 10);
      const user_y = parseInt(formData.user_y, 10);

      if (isNaN(user_x) || isNaN(user_y)) {
        setMessage('Coordinates must be valid numbers');
        setMessageType('error');
        setLoading(false);
        return;
      }

      console.log('📤 Requesting ride:', { user_x, user_y });
      const response = await rideAPI.requestRide(user_x, user_y);
      console.log('📥 Response:', response.data);

      if (response.data.success) {
        setMessage(`✅ Ride requested successfully!`);
        setMessageType('success');
        setUserLocation({ x: user_x, y: user_y });
        setAssignedDriver(response.data.assignedDriver);
        setFormData({ user_x: '', user_y: '' });
        
        // Trigger RidesList refresh
        if (onRideRequested) {
          onRideRequested();
        }
      } else {
        setMessage(`⚠️ ${response.data.message}`);
        setMessageType('warning');
      }
    } catch (error) {
      console.error('❌ Error:', error);
      setMessage(`❌ Error: ${error.response?.data?.message || error.message}`);
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container request-ride-form">
      <h2>🚕 Request a Ride</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="user_x">Your X Coordinate</label>
          <input
            type="number"
            id="user_x"
            name="user_x"
            value={formData.user_x}
            onChange={handleChange}
            placeholder="Enter your x coordinate"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="user_y">Your Y Coordinate</label>
          <input
            type="number"
            id="user_y"
            name="user_y"
            value={formData.user_y}
            onChange={handleChange}
            placeholder="Enter your y coordinate"
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading} className="btn btn-success">
          {loading ? 'Requesting...' : 'Request Ride'}
        </button>
      </form>

      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      {assignedDriver && (
        <div className="assigned-driver">
          <h3>🎉 Driver Assigned!</h3>
          <div className="driver-info">
            <p><strong>Your Location:</strong> ({userLocation?.x}, {userLocation?.y})</p>
            <p><strong>Driver Name:</strong> {assignedDriver.name}</p>
            <p><strong>Driver Location:</strong> ({assignedDriver.x}, {assignedDriver.y})</p>
            <p><strong>Distance:</strong> {assignedDriver.distance} units</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default RequestRideForm;
