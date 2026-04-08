const { pool } = require('../db');
const driverController = require('./driverController');

/**
 * Calculate Euclidean distance between two points
 * Formula: distance = sqrt((x1 - x2)^2 + (y1 - y2)^2)
 */
function calculateDistance(userX, userY, driverX, driverY) {
  const dx = userX - driverX;
  const dy = userY - driverY;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Request a ride and assign the nearest available driver
 */
async function requestRide(rideData) {
  const { user_x, user_y } = rideData;

  try {
    // Get all available drivers
    const availableDriversResult = await driverController.getAvailableDrivers();
    
    if (!availableDriversResult.success || availableDriversResult.data.length === 0) {
      return {
        success: false,
        message: 'No available drivers at the moment',
        assignedDriver: null
      };
    }

    // Calculate distances for all available drivers
    const drivers = availableDriversResult.data;
    let nearestDriver = null;
    let minDistance = Infinity;

    for (const driver of drivers) {
      const distance = calculateDistance(user_x, user_y, driver.x, driver.y);
      if (distance < minDistance) {
        minDistance = distance;
        nearestDriver = {
          ...driver,
          distance: distance
        };
      }
    }

    if (!nearestDriver) {
      return {
        success: false,
        message: 'Failed to find nearest driver',
        assignedDriver: null
      };
    }

    // Create ride record in database
    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'INSERT INTO rides (user_x, user_y, driver_id, status) VALUES (?, ?, ?, ?)',
      [user_x, user_y, nearestDriver.id, 'assigned']
    );

    // Mark driver as unavailable
    await connection.execute(
      'UPDATE drivers SET available = 0 WHERE id = ?',
      [nearestDriver.id]
    );

    connection.release();

    return {
      success: true,
      message: 'Ride assigned successfully',
      rideId: result.insertId,
      assignedDriver: {
        id: nearestDriver.id,
        name: nearestDriver.name,
        x: nearestDriver.x,
        y: nearestDriver.y,
        distance: nearestDriver.distance.toFixed(2)
      }
    };
  } catch (error) {
    console.error('Error requesting ride:', error.message);
    return {
      success: false,
      message: 'Failed to request ride',
      error: error.message,
      assignedDriver: null
    };
  }
}

/**
 * Complete a ride and make driver available again
 */
async function completeRide(rideId) {
  try {
    const connection = await pool.getConnection();

    // Get the ride details
    const [rides] = await connection.execute('SELECT * FROM rides WHERE id = ?', [rideId]);

    if (rides.length === 0) {
      connection.release();
      return {
        success: false,
        message: 'Ride not found'
      };
    }

    const ride = rides[0];
    const driverId = ride.driver_id;

    // Update ride status to completed
    await connection.execute(
      'UPDATE rides SET status = ?, completed_at = CURRENT_TIMESTAMP WHERE id = ?',
      ['completed', rideId]
    );

    // Make driver available again
    await connection.execute(
      'UPDATE drivers SET available = 1 WHERE id = ?',
      [driverId]
    );

    connection.release();

    return {
      success: true,
      message: 'Ride completed successfully',
      driverId: driverId
    };
  } catch (error) {
    console.error('Error completing ride:', error.message);
    return {
      success: false,
      message: 'Failed to complete ride',
      error: error.message
    };
  }
}

/**
 * Get all rides
 */
async function getAllRides() {
  try {
    const connection = await pool.getConnection();
    const [rides] = await connection.execute(`
      SELECT r.*, d.name as driver_name, d.x as driver_x, d.y as driver_y 
      FROM rides r 
      LEFT JOIN drivers d ON r.driver_id = d.id 
      ORDER BY r.created_at DESC
    `);
    connection.release();

    return {
      success: true,
      data: rides
    };
  } catch (error) {
    console.error('Error fetching rides:', error.message);
    return {
      success: false,
      message: 'Failed to fetch rides',
      error: error.message
    };
  }
}

/**
 * Get ride by ID
 */
async function getRideById(rideId) {
  try {
    const connection = await pool.getConnection();
    const [rides] = await connection.execute(`
      SELECT r.*, d.name as driver_name, d.x as driver_x, d.y as driver_y 
      FROM rides r 
      LEFT JOIN drivers d ON r.driver_id = d.id 
      WHERE r.id = ?
    `, [rideId]);
    connection.release();

    if (rides.length === 0) {
      return {
        success: false,
        message: 'Ride not found'
      };
    }

    return {
      success: true,
      data: rides[0]
    };
  } catch (error) {
    console.error('Error fetching ride:', error.message);
    return {
      success: false,
      message: 'Failed to fetch ride',
      error: error.message
    };
  }
}

module.exports = {
  calculateDistance,
  requestRide,
  completeRide,
  getAllRides,
  getRideById
};
