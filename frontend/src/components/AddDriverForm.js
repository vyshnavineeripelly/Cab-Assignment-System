import React, { useState } from 'react';
import { driverAPI } from '../api';
import './AddDriverForm.css';

function AddDriverForm({ onDriverAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    x: '',
    y: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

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

    try {
      // Validate input
      if (!formData.name || !formData.x || !formData.y) {
        setMessage('Please fill all fields');
        setMessageType('error');
        setLoading(false);
        return;
      }

      // Parse coordinates as numbers
      const x = parseInt(formData.x, 10);
      const y = parseInt(formData.y, 10);

      if (isNaN(x) || isNaN(y)) {
        setMessage('Coordinates must be valid numbers');
        setMessageType('error');
        setLoading(false);
        return;
      }

      console.log('📤 Adding driver:', { name: formData.name, x, y });
      const response = await driverAPI.addDriver(formData.name, x, y);
      console.log('📥 Response:', response.data);

      if (response.data.success) {
        setMessage(`✅ Driver "${formData.name}" added successfully!`);
        setMessageType('success');
        setFormData({ name: '', x: '', y: '' });
        onDriverAdded(response.data.data);
      } else {
        setMessage(`❌ ${response.data.message}`);
        setMessageType('error');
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
    <div className="form-container add-driver-form">
      <h2>🚗 Add New Driver</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Driver Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter driver name"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="x">X Coordinate</label>
          <input
            type="number"
            id="x"
            name="x"
            value={formData.x}
            onChange={handleChange}
            placeholder="Enter x coordinate"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="y">Y Coordinate</label>
          <input
            type="number"
            id="y"
            name="y"
            value={formData.y}
            onChange={handleChange}
            placeholder="Enter y coordinate"
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? 'Adding...' : 'Add Driver'}
        </button>
      </form>

      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default AddDriverForm;
