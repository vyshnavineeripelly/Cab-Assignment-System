# 💻 EXACT COMMANDS TO RUN (Copy & Paste)

**Open 3 separate terminals/command prompts. Run commands in order.**

---

## 🔧 Terminal 1: Ensure MySQL is Running

```bash
mysql -u root -p
```

If prompted for password, press **Enter** (if no password set) or enter your password.

**Expected result:**
```
Welcome to the MySQL monitor.  Commands end with ; or \g.
mysql>
```

If you see this, MySQL is running! Type `EXIT` and continue.

If you see error like `Can't connect to MySQL server`:
- **Windows:** Open MySQL Workbench or run `mysqld.exe`
- **Mac:** Run `brew services start mysql` or `mysql.server start`
- **Linux:** Run `sudo systemctl start mysql`

---

## 🗄️ Terminal 1: Create Database

**Still in the same terminal after MySQL connected, run:**

```bash
CREATE DATABASE cab_db;
SHOW DATABASES;
EXIT;
```

**Expected result:**
```
+--------------------+
| Database           |
+--------------------+
| cab_db             | ← Should see this
| information_schema |
| mysql              |
| test               |
+--------------------+
```

Done! Now proceed to Terminal 2.

---

## 🖥️ Terminal 2: Start Backend

**Open a NEW terminal/command prompt and run:**

```bash
cd d:\CAB\backend
npm start
```

**Expected result (should stay running):**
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

**DON'T CLOSE THIS TERMINAL!** Keep it running. Proceed to Terminal 3.

---

## ⚛️ Terminal 3: Start Frontend

**Open ANOTHER NEW terminal/command prompt and run:**

```bash
cd d:\CAB\frontend
npm start
```

**Expected result:**
```
Compiled successfully!

You can now view cab-assignment-frontend in the browser.

  Local:            http://localhost:3000
```

Browser should open automatically to http://localhost:3000

---

## 🧪 Test Everything (In Browser)

1. **Look at top of page** - Should show "✅ Connected" next to "Server Status"

2. **Add a Driver:**
   - Name: `John`
   - X: `10`
   - Y: `20`
   - Click "Add Driver"
   
   **Should see:** ✅ Driver "John" added successfully!

3. **Scroll down to "All Drivers" table**
   - Should see John listed

4. **Request a Ride:**
   - User X: `30`
   - User Y: `30`
   - Click "Request Ride"
   
   **Should see:** 🎉 Driver Assigned! John (distance: 28.28)

5. **Scroll down to "Ride History" table**
   - Should see the ride listed with John assigned

---

## 🚨 If You Get Errors

### Error: `EADDRINUSE: address already in use :::5000`
**In Terminal 2, you see this error when running `npm start`**

**Solution - Choose ONE:**

**Option A: Kill the process using port 5000**
```bash
netstat -ano | findstr :5000
```

You'll see a line like:
```
TCP    127.0.0.1:5000    0.0.0.0:0    LISTENING    12345
```

Copy the PID (12345) and run:
```bash
taskkill /PID 12345 /F
```

Then try `npm start` again in Terminal 2.

**Option B: Use a different port (5001)**
1. Edit `backend\.env`:
   - Change `PORT=5000` to `PORT=5001`

2. Edit `frontend\src\api.js`:
   - Change `'http://localhost:5000/api'` to `'http://localhost:5001/api'`
   - (Line 3)

3. Try `npm start` again in Terminal 2.

---

### Error: MySQL Connection Failed in Terminal 2

**Check these in order:**

1. **Is MySQL running?**
   ```bash
   mysql -u root -p
   ```
   If you can connect, MySQL is fine.

2. **Does database exist?**
   ```bash
   mysql -u root -p
   SHOW DATABASES;
   EXIT;
   ```
   Should see `cab_db` in the list. If not, create it:
   ```bash
   mysql -u root -p
   CREATE DATABASE cab_db;
   EXIT;
   ```

3. **Are credentials correct in `backend\.env`?**
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=root    (or blank if no password)
   DB_NAME=cab_db
   ```

4. **Try starting backend again:**
   ```bash
   cd backend
   npm start
   ```

---

### Error: Frontend shows 404 or "Backend Down"

1. **Check Terminal 2** - Is backend running without errors?

2. **Check browser console (F12 → Console tab)**
   - Should show: `🔗 API Base URL: http://localhost:5000/api`
   - When you click a button, should show: `📤 POST /api/drivers/add`

3. **If API URL shows `5000` but backend runs on `5001`:**
   - Edit `frontend/src/api.js` line 3
   - Change to `'http://localhost:5001/api'`
   - Save and browser should auto-refresh

4. **Restart both:**
   - Stop Terminal 2 (Ctrl+C), wait 2 seconds, restart `npm start`
   - Stop Terminal 3 (Ctrl+C), wait 2 seconds, restart `npm start`

---

## ✅ Success Indicators

You'll know everything is working when:

- ✅ Terminal 2 shows "Server running on http://localhost:5000"
- ✅ Browser shows "✅ Connected" in header
- ✅ Add driver works and shows success
- ✅ Driver appears in table
- ✅ Request ride works
- ✅ Ride appears in history
- ✅ No red errors in browser console (F12)

---

## 📊 Final Checklist

- [ ] MySQL running
- [ ] Database `cab_db` exists
- [ ] No errors in Terminal 2
- [ ] Backend running on correct port
- [ ] Browser shows frontend
- [ ] Browser shows "✅ Connected"
- [ ] Can add drivers
- [ ] Can request rides
- [ ] Data persists in tables

---

**If all checks pass, you're done! System is fully functional 🎉**

For detailed explanations, see:
- `SETUP_FIXES.md` - Detailed solutions
- `ERROR_ANALYSIS.md` - What caused each error
- `DEBUGGING.md` - Advanced debugging
