# 🔧 Debugging Guide - Fix 404 Errors

## ✅ What Was Fixed

1. **Added Request Logging** - Backend logs every API request
2. **Better Error Handling** - Server won't crash on database errors
3. **Improved Error Messages** - Frontend and backend show meaningful errors
4. **Server Status Check** - Frontend displays backend connection status
5. **Axios Interceptors** - Log all HTTP requests/responses in console

---

## 🚀 Step 1: Verify Backend is Running

### Terminal Test (Hit Enter to execute):
```bash
curl http://localhost:5000/health
```

Should return:
```json
{"message":"✅ Server is running"}
```

If that fails, the backend is not running.

---

## 🔍 Step 2: Check Backend Console for Errors

When backend starts, you should see:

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
...
```

**If you see errors, check:**
- Is MySQL running? (`mysql -u root -p`)
- Are credentials correct in `.env`?
- Does database exist? (`SHOW DATABASES;`)

---

## 🧪 Step 3: Test API with Postman or cURL

### Test Add Driver:
```bash
curl -X POST http://localhost:5000/api/drivers/add \
  -H "Content-Type: application/json" \
  -d '{"name":"John","x":10,"y":20}'
```

Expected response:
```json
{
  "success": true,
  "message": "Driver added successfully",
  "driverId": 1,
  "data": {
    "id": 1,
    "name": "John",
    "x": 10,
    "y": 20,
    "available": true
  }
}
```

### Test Get Drivers:
```bash
curl http://localhost:5000/api/drivers
```

### Test Request Ride:
```bash
curl -X POST http://localhost:5000/api/rides/request \
  -H "Content-Type: application/json" \
  -d '{"user_x":30,"user_y":30}'
```

**If any of these fail, the backend is the problem.**

---

## 🔍 Step 4: Check Frontend Console

Open browser DevTools: **F12 → Console Tab**

Should see:
```
🔗 API Base URL: http://localhost:5000/api
🔍 Checking server status...
📤 GET /health
📥 200 OK
✅ Server is running!
```

**Look for:**
- ✅ Green checkmarks = Working
- ❌ Red errors = Problems
- 404 errors = Route doesn't exist
- CORS errors = Backend CORS issue

---

## 🎯 Complete Testing Workflow

### 1. Start MySQL (if not running)
```bash
mysql.server start        # Mac
mysqld.exe               # Windows
# Or use MySQL Workbench
```

### 2. Start Backend (Terminal 1)
```bash
cd backend
npm start
```

Wait for:
```
✅ Database initialized successfully
📍 Server running on: http://localhost:5000
```

### 3. Start Frontend (Terminal 2)
```bash
cd frontend
npm start
```

Should open: `http://localhost:3000`

### 4. Check Frontend Status Bar
- Green ✅ = Server is connected
- Red ❌ = Server is down

### 5. Test in UI
1. Add Driver: Name "Alice", X=5, Y=5
2. Should show: "✅ Driver "Alice" added successfully!"
3. Check "All Drivers" table below
4. Request Ride: X=20, Y=20
5. Should show: "🎉 Driver Assigned! Alice"

---

## 🐛 Common Issues & Solutions

### Issue 1: 404 Not Found

**Backend console should show:**
```
📍 GET /api/drivers
```

If it doesn't show this, the request isn't reaching the backend.

**Solution:**
- Check frontend api.js uses `http://localhost:5000/api`
- Check backend routes are mounted: `app.use('/api/drivers', driverRoutes)`
- Restart both frontend and backend

### Issue 2: 500 Internal Server Error

**Check backend console for:**
```
❌ Error: ...
```

**Solutions:**
- MySQL isn't running
- Database credentials are wrong
- Database table doesn't exist

### Issue 3: CORS Error

**Frontend shows:**
```
Access to XMLHttpRequest blocked by CORS
```

**Solution:**
- Backend should have: `app.use(cors())`
- Check server.js has cors middleware
- Restart backend

### Issue 4: Connection Refused

**Frontend error:**
```
Error: connect ECONNREFUSED 127.0.0.1:5000
```

**Solutions:**
- Backend not running
- Backend is running on different port
- Check .env PORT=5000
- Kill any process on port 5000:
  ```
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

---

## 📝 Debug Checklist

- [ ] MySQL is running
- [ ] Backend is running (no errors)
- [ ] Frontend is running
- [ ] Frontend shows "✅ Connected" in header
- [ ] Backend console shows request logs when you click buttons
- [ ] Frontend console shows "📤" and "📥" messages
- [ ] Add driver works
- [ ] Ride request works
- [ ] Drivers appear in table
- [ ] Rides appear in history

---

## 🔗 Key URLs

| Purpose | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend Health | http://localhost:5000/health |
| Add Driver API | http://localhost:5000/api/drivers/add |
| Get Drivers API | http://localhost:5000/api/drivers |
| Request Ride API | http://localhost:5000/api/rides/request |
| Get Rides API | http://localhost:5000/api/rides |

---

## 📊 Console Logs

### Backend Logs (Terminal)
```
📍 POST /api/drivers/add {"name":"John","x":10,"y":20}  ← Request
❌ Missing required fields: undefined              ← Validation error (if any)
✅ Result: {"success": true, ...}                  ← Success
```

### Frontend Logs (F12 Console)
```
🔗 API Base URL: http://localhost:5000/api        ← Configured URL
📤 POST /drivers/add                              ← Outgoing request
📥 201 Created                                     ← Response status
📤 Adding driver: {name: "John", x: 10, y: 20}   ← Data being sent
📥 Response: {success: true, ...}                 ← Response data
```

---

## 🧹 Reset Everything

If things are broken, start fresh:

### 1. Kill all Node processes
```bash
# Windows: Task Manager → End task (node.exe)
# Mac/Linux: killall node
```

### 2. Reset Database
```bash
mysql -u root -p
DROP DATABASE cab_db;
CREATE DATABASE cab_db;
EXIT;
```

### 3. Clear Frontend Cache
- Delete `frontend/node_modules` and `frontend/package-lock.json`
- Run: `npm install`

### 4. Restart Everything
```bash
# Terminal 1
cd backend
npm install
npm start

# Terminal 2
cd frontend
npm install
npm start
```

---

## 🎯 Expected Behavior

**After All Fixes:**

1. ✅ Add driver → Shows success message
2. ✅ Driver appears in table
3. ✅ Request ride → Shows assigned driver
4. ✅ Ride appears in history
5. ✅ No 404 errors
6. ✅ No CORS errors
7. ✅ Console shows request/response logs
8. ✅ Header says "✅ Connected"

---

## 📞 Getting More Help

1. **Check browser console** (F12)
   - Look for red errors
   - Look for 404 errors
   - Check network tab

2. **Check backend terminal**
   - Look for error messages
   - Look for request logs (should start with 📍)

3. **Try curl commands** above to test APIs directly

4. **Check .env files**
   - `backend/.env` - Has MySQL credentials
   - No frontend .env needed (uses defaults)

5. **Use Postman**
   - Test API endpoints without frontend
   - See exact request/response

---

**All debugging logs are now in place. Follow this guide to diagnose any 404 or connection issues!**
