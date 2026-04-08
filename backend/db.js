const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create SQLite database connection
const dbPath = path.join(__dirname, 'cab_db.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ SQLite connection error:', err.message);
  } else {
    console.log('  ✅ SQLite connected at:', dbPath);
  }
});

// Wrapper for promise-based queries
const dbRun = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
};

const dbAll = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows || []);
    });
  });
};

const dbGet = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

// Create a pool-like interface for compatibility
const pool = {
  execute: async (sql, params = []) => {
    try {
      // Handle INSERT statements
      if (sql.trim().toUpperCase().startsWith('INSERT')) {
        const result = await dbRun(sql, params);
        return [{
          insertId: result.lastID,
          affectedRows: result.changes
        }, null];
      }
      // Handle UPDATE/DELETE statements
      else if (sql.trim().toUpperCase().startsWith('UPDATE') || sql.trim().toUpperCase().startsWith('DELETE')) {
        const result = await dbRun(sql, params);
        return [{
          affectedRows: result.changes
        }, null];
      }
      // Handle SELECT statements
      else {
        const results = await dbAll(sql, params);
        return [results, null];
      }
    } catch (err) {
      throw err;
    }
  },
  query: async (sql, params = []) => {
    try {
      const results = await dbAll(sql, params);
      return [results, null];
    } catch (err) {
      throw err;
    }
  },
  getConnection: async () => {
    return {
      execute: async (sql, params = []) => {
        // Handle INSERT statements
        if (sql.trim().toUpperCase().startsWith('INSERT')) {
          const result = await dbRun(sql, params);
          return [{
            insertId: result.lastID,
            affectedRows: result.changes
          }, null];
        }
        // Handle UPDATE/DELETE statements
        else if (sql.trim().toUpperCase().startsWith('UPDATE') || sql.trim().toUpperCase().startsWith('DELETE')) {
          const result = await dbRun(sql, params);
          return [{
            affectedRows: result.changes
          }, null];
        }
        // Handle SELECT statements
        else {
          const results = await dbAll(sql, params);
          return [results, null];
        }
      },
      query: async (sql, params = []) => {
        const results = await dbAll(sql, params);
        return [results, null];
      },
      release: () => {}
    };
  }
};

/**
 * Initialize database tables
 */
async function initializeDatabase() {
  try {
    console.log('  📝 Creating drivers table...');
    // Create drivers table
    await dbRun(`
      CREATE TABLE IF NOT EXISTS drivers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        x INTEGER NOT NULL,
        y INTEGER NOT NULL,
        available INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('  ✅ Drivers table ready');

    console.log('  📝 Creating rides table...');
    // Create rides table
    await dbRun(`
      CREATE TABLE IF NOT EXISTS rides (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_x INTEGER NOT NULL,
        user_y INTEGER NOT NULL,
        driver_id INTEGER,
        status TEXT DEFAULT 'assigned',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        completed_at DATETIME,
        FOREIGN KEY (driver_id) REFERENCES drivers(id)
      )
    `);
    console.log('  ✅ Rides table ready');

    console.log('✅ Database initialized successfully (SQLite)');
    return true;
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    throw error;
  }
}

module.exports = {
  pool,
  initializeDatabase,
  db,
  dbRun,
  dbAll,
  dbGet
};
