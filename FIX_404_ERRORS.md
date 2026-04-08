# 🚀 FIX 404 ERRORS - Step by Step

## 🎯 What Was Wrong

1. ❌ Backend crashes on startup (MySQL connection issue)
2. ❌ No logging to debug what's happening
3. ❌ Weak error messages
4. ❌ Frontend can't see if backend is running

## ✅ What Was Fixed

1. ✅ Added detailed logging on every request
2. ✅ Better error handling (server won't crash)
3. ✅ Meaningful error messages
4. ✅ Frontend shows backend connection status
5. ✅ Console logs for debugging

---

## 🛠️ FIX 1: Ensure MySQL is Running

### Windows:
```bash
# Option 1: Use MySQL Workbench
# Option 2: Command line
mysqld.exe
```

### Mac:
```bash
brew services start mysql
# or
mysql.server start
```

### Linux:
```bash
sudo systemctl start mysql
```

### Verify MySQL is Running:
```bash
mysql -u root -p
# (Just press enter for password if default)
```

Should connect successfully.

---

## 🛠️ FIX 2: Create Database

```bash
mysql -u root -p
# Press Enter if no password set (default is blank)

CREATE DATABASE cab_db;
EXIT;
```

Done! Database is ready.

---

## 🛠️ FIX 3: Start Backend (Terminal 1)

```bash
cd d:\CAB\backend
npm install
npm start
```

### Expected Output:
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

**If you see errors:**
- Check MySQL is running
- Check credentials in `backend/.env`
- Check database exists: `mysql -u root -p -e "SHOW DATABASES;"`

---

## 🛠️ FIX 4: Start Frontend (New Terminal 2)

```bash
cd d:\CAB\frontend
npm install
npm start
```

### Expected Output:
```
Compiled successfully!

You can now view cab-assignment-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

Browser opens automatically.

---

## ✅ Testing After Fixes

### 1. Check Header Status
Go to http://localhost:3000

Look at top of page for:
```
Server Status: ✅ Connected
```

If it says "❌ Backend Down", the backend isn't running.

### 2. Open Browser Console
Press **F12** → **Console Tab**

Should see:
```
🔗 API Base URL: http://localhost:5000/api
🔍 Checking server status...
📤 GET /health
📥 200 OK
✅ Server is running!
```

If not, backend is down.

### 3. Test Add Driver
- Name: "John"
- X: 10
- Y: 20
- Click "Add Driver"

Should show: ✅ Driver "John" added successfully!

Check console (F12) for:
```
📤 Adding driver: {name: "John", x: 10, y: 20}
📥 Response: {success: true, ...}
```

### 4. Check Backend Console (Terminal 1)
Should show:
```
📍 POST /api/drivers/add {"name":"John","x":10,"y":20}
  ➡️  POST /api/drivers/add {"name":"John","x":10,"y":20}
  ✅ Result: {success: true, ...}
```

### 5. Test Request Ride
- User X: 30
- User Y: 30
- Click "Request Ride"

Should show: 🎉 Driver Assigned! John (distance: 28.28)

### 6. Check Driver List
Scroll down to "All Drivers" table.

Should see:
```
ID  Name  X   Y   Status
1   John  10  20  🔴 Busy
```

### 7. View Ride History
Scroll down to "Ride History" table.

Should see:
```
Ride ID  User Location  Driver  Status      Actions
#1       (30, 30)      John    🚗 Assigned  [Complete]
```

---

## 🔍 If You Still Get 404 Errors

### Step 1: Check Backend Console

When you click a button in frontend, backend terminal should show:
```
📍 POST /api/drivers/add
📍 GET /api/drivers
📍 POST /api/rides/request
```

**If you don't see these logs:**
- Backend is not receiving requests
- Check CORS: Should have `app.use(cors())`
- Restart both frontend and backend

### Step 2: Check Frontend Console (F12)

Should show:
```
📤 POST /api/drivers/add
📥 201 Created
```

**If you see 404:**
```
❌ Response error: 404 Not Found
```

Solutions:
- Check URL: Should be `http://localhost:5000/api/drivers/add`
- Not `/add-driver` or just `/drivers/add`
- Restart backend

### Step 3: Test with cURL

Open cmd/terminal and run:
```bash
curl -X POST http://localhost:5000/api/drivers/add -H "Content-Type: application/json" -d "{\"name\":\"Test\",\"x\":10,\"y\":20}"
```

If this works but frontend doesn't, it's a frontend issue.

---

## 📋 Complete Checklist

- [ ] MySQL is running
- [ ] Database `cab_db` exists
- [ ] Backend started successfully (no errors)
- [ ] Frontend started successfully
- [ ] Frontend header shows "✅ Connected"
- [ ] Add driver works
- [ ] Drivers appear in table
- [ ] Request ride works
- [ ] Rides appear in history
- [ ] No 404 errors

---

## 🎉 Success Indicators

✅ All of these should be true:

1. Browser shows "✅ Connected" in header
2. Add driver shows success message
3. Driver appears in "All Drivers" table with 🟢 or 🔴 status
4. Request ride shows assigned driver
5. Ride appears in "Ride History" table
6. Backend console shows request logs (📍, ➡️, ✅)
7. Frontend console shows (📤, 📥) logs
8. No red errors in any console
9. No 404 errors

---

## 🆘 Quick Fixes for Common Issues

### Backend Won't Start
```bash
# Kill all node processes
taskkill /F /IM node.exe

# Check MySQL
mysql -u root -p

# Restart
cd backend
npm start
```

### Can't Connect to MySQL
```bash
# Check MySQL is running
mysql -u root -p

# If fails, start MySQL:
mysql.server start  # Mac
mysqld.exe         # Windows
```

### Frontend Shows 404
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Port Already in Use
```bash
# Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use different port
set PORT=5001 && npm start
```

---

## 📞 Final Debugging

If still not working:

1. **Check all 3 are running:**
   - MySQL in background
   - Backend terminal showing no errors
   - Frontend running at localhost:3000

2. **Run test commands:**
   ```bash
   curl http://localhost:5000/health
   curl http://localhost:5000/api/drivers
   ```

3. **Check frontend console (F12):**
   - Look for red error messages
   - Look for 404 errors
   - Check network tab for failed requests

4. **Restart everything:**
   - Kill both terminals (Ctrl+C)
   - Close browser
   - Start MySQL again
   - Start backend
   - Start frontend
   - Open localhost:3000 again

5. **Reset database:**
   ```bash
   mysql -u root -p
   DROP DATABASE cab_db;
   CREATE DATABASE cab_db;
   EXIT;
   ```

---

**Run these commands in order and your 404 errors will be FIXED! 🚀**
