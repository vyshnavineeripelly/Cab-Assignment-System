# 🚀 ERROR FIX GUIDE - All Solutions

## ❌ Error 1: EADDRINUSE (Port 5000 Already in Use)

### What This Means
Another process is already using port 5000.

### 🔧 Solution A: Kill the Process Using Port 5000

**Windows:**
```bash
# Find the process
netstat -ano | findstr :5000

# Kill it (replace <PID> with the actual number)
taskkill /PID <PID> /F

# Then restart backend
cd backend
npm start
```

**Mac/Linux:**
```bash
# Find and kill
lsof -i :5000
kill -9 <PID>

# Then restart
cd backend
npm start
```

### 🔧 Solution B: Use a Different Port

1. Open `backend/.env` and change:
```
PORT=5000
```
to:
```
PORT=5001
```

2. Restart backend
3. **Also update frontend:** Open `frontend/src/api.js` and change:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```
to:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';
```

---

## ❌ Error 2: MySQL Connection Error

### What This Means
MySQL is either:
- Not running
- Wrong password
- Database doesn't exist

### 🔧 Solution: Ensure MySQL is Running

**Windows:**
```bash
# Option 1: Use MySQL Workbench (GUI)
# Option 2: Command line
mysqld.exe

# Then test
mysql -u root -p
```

**Mac:**
```bash
brew services start mysql
# or
mysql.server start

# Test
mysql -u root -p
```

**Linux:**
```bash
sudo systemctl start mysql

# Test
mysql -u root -p
```

### 🔧 Create Database

Once MySQL is running:
```bash
mysql -u root -p
# Press Enter if no password, or enter your password

# Then run:
CREATE DATABASE cab_db;
EXIT;
```

### 🔧 Verify Credentials in .env

Open `backend/.env` and ensure:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=cab_db
```

If your password is different, update it. If no password, make it empty:
```
DB_PASSWORD=
```

---

## ❌ Error 3: 404 - API Endpoints Not Found

### What This Means
Frontend can't find the backend API routes.

### 🔧 Solution: Verify Backend Endpoints

Backend should have these routes:
```
POST   /api/drivers/add
GET    /api/drivers
GET    /api/drivers/available
POST   /api/rides/request
POST   /api/rides/:id/complete
GET    /api/rides
```

**Test with curl:**
```bash
# Test server is running
curl http://localhost:5000/health

# Should return: {"message":"✅ Server is running"}

# Test driver endpoint
curl http://localhost:5000/api/drivers
```

If this works, the backend is fine. The issue is in the frontend.

### 🔧 Verify Frontend API URL

Check `frontend/src/api.js`:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

Make sure it matches your backend port!

---

## ✅ Complete Startup Checklist

Follow these steps in order:

### Step 1: Ensure MySQL is Running
```bash
mysql -u root -p
# Should connect successfully
```

### Step 2: Create Database
```bash
mysql -u root -p
CREATE DATABASE cab_db;
EXIT;
```

### Step 3: Kill Any Process on Port 5000
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Step 4: Start Backend
```bash
cd backend
npm install  # if you haven't already
npm start
```

Should see:
```
✅ Database initialized successfully
📍 Server running on: http://localhost:5000
```

### Step 5: Start Frontend (New Terminal)
```bash
cd frontend
npm install  # if you haven't already
npm start
```

Should open http://localhost:3000 automatically.

### Step 6: Test in UI
- Open http://localhost:3000
- Add a driver with name "Test", X=10, Y=10
- Should see success message
- Driver should appear in table

---

## 🧪 Test Each Component

### Test 1: MySQL Connection
```bash
mysql -u root -p
SHOW DATABASES;
USE cab_db;
SHOW TABLES;
```

### Test 2: Backend Running
```bash
curl http://localhost:5000/health
```

Expected: `{"message":"✅ Server is running"}`

### Test 3: Backend API
```bash
curl http://localhost:5000/api/drivers
```

Expected: Data with drivers or empty array

### Test 4: Frontend Connection
- Open http://localhost:3000
- Open Browser DevTools (F12)
- Open Console tab
- Should see: `🔗 API Base URL: http://localhost:5000/api`

### Test 5: Full Workflow
1. Add driver: Name "Alice", X=5, Y=5
2. Check console (F12) shows request logs
3. See success message
4. Scroll down to see "Alice" in driver list

---

## 📋 Quick Reference

| Error | Solution |
|-------|----------|
| EADDRINUSE | Kill port 5000 or change to 5001 |
| Cannot connect to MySQL | Start MySQL server |
| Database doesn't exist | Run `CREATE DATABASE cab_db;` |
| 404 errors | Check frontend API URL matches backend port |
| No data in database | Ensure MySQL is connected and database exists |

---

## 🔍 Debugging Tips

### If Backend Won't Start:
```bash
# Check error message carefully
# Usually says what's wrong (port, database, etc.)

# Try these:
npm install  # Install dependencies again
npm start    # Restart
```

### If Frontend Shows 404:
```bash
# Open Developer Tools (F12)
# Go to Console tab
# Look for error messages
# Should show API URL being used

# Check that URL matches your backend port
```

### If Database Errors:
```bash
# Check MySQL is running
mysql -u root -p

# Check database exists
SHOW DATABASES;

# Check tables exist
USE cab_db;
SHOW TABLES;
```

---

## 🎯 Expected Final Output

### Backend Console:
```
🔄 Initializing database...
  📝 Creating drivers table...
  ✅ Drivers table ready
  📝 Creating rides table...
  ✅ Rides table ready
✅ Database initialized successfully

╔════════════════════════════════════════╗
║  🚕 CAB ASSIGNMENT SYSTEM SERVER 🚕   ║
╚════════════════════════════════════════╝
📍 Server running on: http://localhost:5000
🔗 API Base URL: http://localhost:5000/api
```

### Browser:
- Header shows "✅ Connected"
- Can add drivers
- Can request rides
- See data in tables

---

**Follow the Startup Checklist above and all errors should be fixed!**
