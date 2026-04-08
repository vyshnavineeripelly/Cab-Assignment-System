require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { initializeDatabase } = require('./db');
const driverRoutes = require('./routes/driverRoutes');
const rideRoutes = require('./routes/rideRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`📍 ${req.method} ${req.path}`, req.body);
  next();
});

// Routes
app.use('/api/drivers', driverRoutes);
app.use('/api/rides', rideRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ message: '✅ Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Initialize and start server
async function startServer() {
  try {
    console.log('\n🔄 Initializing database...');
    // Initialize database tables
    await initializeDatabase();
    console.log('✅ Database initialized successfully\n');
  } catch (dbError) {
    console.warn('⚠️ Database initialization warning:', dbError.message);
    console.warn('⚠️ Server will continue but database features may not work');
    console.warn('⚠️ Make sure MySQL is running and credentials in .env are correct\n');
  }

  // Start server with port conflict handling
  const server = app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║  🚕 CAB ASSIGNMENT SYSTEM SERVER 🚕   ║
╚════════════════════════════════════════╝
📍 Server running on: http://localhost:${PORT}
🔗 API Base URL: http://localhost:${PORT}/api
🔗 Health Check: http://localhost:${PORT}/health
    `);
    console.log('ℹ️ Available Endpoints:');
    console.log(`   POST   http://localhost:${PORT}/api/drivers/add`);
    console.log(`   GET    http://localhost:${PORT}/api/drivers`);
    console.log(`   GET    http://localhost:${PORT}/api/drivers/available`);
    console.log(`   POST   http://localhost:${PORT}/api/rides/request`);
    console.log(`   POST   http://localhost:${PORT}/api/rides/:id/complete`);
    console.log(`   GET    http://localhost:${PORT}/api/rides\n`);
  });

  // Handle port conflict errors
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n❌ Port ${PORT} is already in use!`);
      console.error('\n🔧 SOLUTION:');
      console.error('   Option 1: Kill the process using port ' + PORT);
      console.error('   Windows: netstat -ano | findstr :' + PORT);
      console.error('   Then: taskkill /PID <PID> /F');
      console.error('');
      console.error('   Option 2: Use a different port');
      console.error('   Set: PORT=5001 in .env (or another free port)');
      console.error('   Then update frontend API URL to http://localhost:5001/api\n');
    } else {
      console.error('❌ Server error:', err.message);
    }
    process.exit(1);
  });
}

startServer();
