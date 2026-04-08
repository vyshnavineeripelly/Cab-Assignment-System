const express = require('express');
const router = express.Router();
const driverController = require('../controllers/driverController');

/**
 * POST /api/drivers/add
 * Add a new driver
 */
router.post('/add', async (req, res) => {
  console.log('  ➡️  POST /api/drivers/add', req.body);
  const { name, x, y } = req.body;

  // Validate input
  if (!name || x === undefined || y === undefined) {
    console.log('  ❌ Missing required fields:', { name, x, y });
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: name, x, y'
    });
  }

  const result = await driverController.addDriver({ name, x, y });
  console.log('  ✅ Result:', result);
  res.status(result.success ? 201 : 400).json(result);
});

/**
 * GET /api/drivers
 * Get all drivers
 */
router.get('/', async (req, res) => {
  console.log('  ➡️  GET /api/drivers');
  const result = await driverController.getAllDrivers();
  console.log(`  ✅ Found ${result.data?.length || 0} drivers`);
  res.status(result.success ? 200 : 400).json(result);
});

/**
 * GET /api/drivers/available
 * Get all available drivers
 */
router.get('/available', async (req, res) => {
  console.log('  ➡️  GET /api/drivers/available');
  const result = await driverController.getAvailableDrivers();
  console.log(`  ✅ Found ${result.data?.length || 0} available drivers`);
  res.status(result.success ? 200 : 400).json(result);
});

/**
 * GET /api/drivers/:id
 * Get driver by ID
 */
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  console.log(`  ➡️  GET /api/drivers/${id}`);
  const result = await driverController.getDriverById(id);
  res.status(result.success ? 200 : 404).json(result);
});

module.exports = router;
