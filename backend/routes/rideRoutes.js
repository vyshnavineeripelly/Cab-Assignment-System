const express = require('express');
const router = express.Router();
const rideController = require('../controllers/rideController');

/**
 * POST /api/rides/request
 * Request a ride - assigns the nearest available driver
 */
router.post('/request', async (req, res) => {
  console.log('  ➡️  POST /api/rides/request', req.body);
  const { user_x, user_y } = req.body;

  // Validate input
  if (user_x === undefined || user_y === undefined) {
    console.log('  ❌ Missing required fields:', { user_x, user_y });
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: user_x, user_y'
    });
  }

  const result = await rideController.requestRide({ user_x, user_y });
  console.log('  ✅ Result:', result);
  res.status(result.success ? 201 : 400).json(result);
});

/**
 * POST /api/rides/:id/complete
 * Complete a ride and make driver available
 */
router.post('/:id/complete', async (req, res) => {
  console.log(`  ➡️  POST /api/rides/${req.params.id}/complete`);
  const { id } = req.params;
  const result = await rideController.completeRide(id);
  console.log('  ✅ Result:', result);
  res.status(result.success ? 200 : 400).json(result);
});

/**
 * GET /api/rides
 * Get all rides
 */
router.get('/', async (req, res) => {
  console.log('  ➡️  GET /api/rides');
  const result = await rideController.getAllRides();
  console.log(`  ✅ Found ${result.data?.length || 0} rides`);
  res.status(result.success ? 200 : 400).json(result);
});

/**
 * GET /api/rides/:id
 * Get ride by ID
 */
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  console.log(`  ➡️  GET /api/rides/${id}`);
  const result = await rideController.getRideById(id);
  res.status(result.success ? 200 : 404).json(result);
});

module.exports = router;
