const { pool } = require('../db');

/**
 * Add a new driver to the database
 * @param {Object} driverData - {name, x, y}
 */
async function addDriver(driverData) {
  const { name, x, y } = driverData;
  
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'INSERT INTO drivers (name, x, y, available) VALUES (?, ?, ?, 1)',
      [name, x, y]
    );
    connection.release();

    return {
      success: true,
      message: 'Driver added successfully',
      driverId: result.insertId,
      data: {
        id: result.insertId,
        name,
        x,
        y,
        available: 1
      }
    };
  } catch (error) {
    console.error('Error adding driver:', error.message);
    return {
      success: false,
      message: 'Failed to add driver',
      error: error.message
    };
  }
}

/**
 * Get all drivers
 */
async function getAllDrivers() {
  try {
    const connection = await pool.getConnection();
    const [drivers] = await connection.execute('SELECT * FROM drivers ORDER BY created_at DESC');
    connection.release();

    return {
      success: true,
      data: drivers
    };
  } catch (error) {
    console.error('Error fetching drivers:', error.message);
    return {
      success: false,
      message: 'Failed to fetch drivers',
      error: error.message
    };
  }
}

/**
 * Get all available drivers
 */
async function getAvailableDrivers() {
  try {
    const connection = await pool.getConnection();
    const [drivers] = await connection.execute('SELECT * FROM drivers WHERE available = 1');
    connection.release();

    return {
      success: true,
      data: drivers
    };
  } catch (error) {
    console.error('Error fetching available drivers:', error.message);
    return {
      success: false,
      message: 'Failed to fetch available drivers',
      error: error.message
    };
  }
}

/**
 * Update driver availability
 */
async function updateDriverAvailability(driverId, available) {
  try {
    const connection = await pool.getConnection();
    await connection.execute(
      'UPDATE drivers SET available = ? WHERE id = ?',
      [available, driverId]
    );
    connection.release();

    return {
      success: true,
      message: `Driver availability updated to ${available}`
    };
  } catch (error) {
    console.error('Error updating driver availability:', error.message);
    return {
      success: false,
      message: 'Failed to update driver availability',
      error: error.message
    };
  }
}

/**
 * Get driver by ID
 */
async function getDriverById(driverId) {
  try {
    const connection = await pool.getConnection();
    const [drivers] = await connection.execute('SELECT * FROM drivers WHERE id = ?', [driverId]);
    connection.release();

    if (drivers.length === 0) {
      return {
        success: false,
        message: 'Driver not found'
      };
    }

    return {
      success: true,
      data: drivers[0]
    };
  } catch (error) {
    console.error('Error fetching driver:', error.message);
    return {
      success: false,
      message: 'Failed to fetch driver',
      error: error.message
    };
  }
}

module.exports = {
  addDriver,
  getAllDrivers,
  getAvailableDrivers,
  updateDriverAvailability,
  getDriverById
};
