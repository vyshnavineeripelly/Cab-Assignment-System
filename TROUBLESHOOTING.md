# 🔧 Troubleshooting Guide

Solutions for common issues and problems.

---

## Backend Issues

### ❌ "Error: connect ECONNREFUSED 127.0.0.1:3306"

**Cause:** MySQL server is not running

**Solution:**
```bash
# macOS
brew services start mysql

# Windows - MySQL Workbench
# Open MySQL Workbench → Click "Start MySQL Server"

# Or from command line (Windows)
mysqld.exe

# Linux
sudo service mysql start
```

**Verify MySQL is running:**
```bash
mysql -u root -p
# Should prompt for password, then connect
```

---

### ❌ "Error: ER_ACCESS_DENIED_FOR_USER"

**Cause:** Wrong MySQL username or password

**Solution:**
1. Check MySQL credentials
2. Update `.env` file:
```
DB_USER=root
DB_PASSWORD=your_password
```

3. Test connection:
```bash
mysql -u root -p
# Enter your password
```

---

### ❌ "Error: ER_NO_REFERENCED_TABLE"

**Cause:** Database `cab_db` doesn't exist

**Solution:**
```bash
mysql -u root -p
CREATE DATABASE cab_db;
EXIT;
```

Then restart the backend server.

---

### ❌ "Error: listen EADDRINUSE :::5000"

**Cause:** Port 5000 is already in use

**Solution:**

**Option 1: Change the port**
```bash
# Edit backend/.env
PORT=5001
```

**Option 2: Kill the process using port 5000**

Windows:
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

Mac/Linux:
```bash
lsof -i :5000
kill -9 <PID>
```

---

### ❌ "Cannot find module 'mysql2'"

**Cause:** Dependencies not installed

**Solution:**
```bash
cd backend
npm install
```

If still failing:
```bash
npm install mysql2 --save
npm install express cors body-parser --save
```

---

### ❌ "Cannot find module 'express'"

**Cause:** Dependencies not installed completely

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

---

### ❌ Server starts but database tables not created

**Cause:** Database connection issue or missing credentials

**Solution:**
1. Verify MySQL is running
2. Check `.env` file credentials
3. Check database exists:
```bash
mysql -u root -p
SHOW DATABASES;
```

4. Check tables created:
```sql
USE cab_db;
SHOW TABLES;
```

---

## Frontend Issues

### ❌ "npm: command not found"

**Cause:** Node.js not installed

**Solution:**
1. Download Node.js from https://nodejs.org/
2. Install with default settings
3. Verify installation:
```bash
node --version
npm --version
```

---

### ❌ "Error: Cannot find module 'react'"

**Cause:** Dependencies not installed

**Solution:**
```bash
cd frontend
npm install
```

If port 3000 is in use:
```bash
PORT=3001 npm start
```

---

### ❌ Frontend shows blank page or white screen

**Cause:** Several possible issues

**Solution:**
1. Open browser Developer Tools (F12)
2. Check Console tab for errors
3. Check Network tab for failed requests
4. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

---

### ❌ "Failed to fetch from API" or "Connection refused"

**Cause:** Backend not running or wrong API URL

**Solution:**
1. Verify backend is running on `:5000`
```bash
curl http://localhost:5000/health
```

2. Check API URL in `frontend/src/api.js`:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

3. Check `proxy` in `frontend/package.json`:
```json
"proxy": "http://localhost:5000"
```

---

### ❌ CORS Error: "Access to XMLHttpRequest blocked"

**Cause:** CORS not properly configured

**Solution:**
- Backend should have CORS enabled (already configured)
- Make sure backend is running on `:5000`
- In development, use `proxy` in `package.json`

Check backend `server.js`:
```javascript
const cors = require('cors');
app.use(cors());
```

---

### ❌ "Error: Module not found: 'axios'"

**Cause:** Axios not installed

**Solution:**
```bash
cd frontend
npm install axios --save
```

---

### ❌ "Port 3000 is already in use"

**Cause:** Another process using port 3000

**Solution:**

**Option 1: Use different port**
```bash
PORT=3001 npm start
```

**Option 2: Kill process using port 3000**

Windows:
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Mac/Linux:
```bash
lsof -i :3000
kill -9 <PID>
```

---

## API/Integration Issues

### ❌ "POST /api/drivers/add returns 400"

**Cause:** Missing or invalid input

**Check request body:**
```bash
curl -X POST http://localhost:5000/api/drivers/add \
  -H "Content-Type: application/json" \
  -d '{"name":"John","x":10,"y":20}'
```

**Ensure:**
- `name` is provided (string)
- `x` is a number
- `y` is a number

---

### ❌ "POST /api/rides/request returns 'No available drivers'"

**Cause:** All drivers are busy or no drivers exist

**Solution:**
1. Add more drivers:
```bash
curl -X POST http://localhost:5000/api/drivers/add \
  -H "Content-Type: application/json" \
  -d '{"name":"Driver1","x":10,"y":10}'
```

2. Complete current rides:
```bash
curl -X POST http://localhost:5000/api/rides/1/complete
```

3. Check available drivers:
```bash
curl http://localhost:5000/api/drivers/available
```

---

### ❌ Distance calculation seems wrong

**Cause:** Misunderstanding of the formula

**Verify with example:**
```
User: (50, 60)
Driver: (10, 20)

Distance = √((50-10)² + (60-20)²)
         = √(40² + 40²)
         = √(1600 + 1600)
         = √3200
         ≈ 56.57
```

Use online calculator to verify: https://www.calculator.net/distance-calculator.html

---

## File Permission Issues

### ❌ "Permission denied" when running npm

**Solution (Mac/Linux):**
```bash
sudo npm install
# Or fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

---

## Git/Version Control Issues

### ❌ ".gitignore not working"

**Solution:**
```bash
cd backend  # or frontend
git rm -r --cached .
git add .
git commit -m "Fix gitignore"
```

---

## Database Issues

### ❌ "Cannot delete driver because of foreign key constraint"

**Cause:** Rides are referencing the driver

**Solution:**
```sql
-- First delete associated rides
DELETE FROM rides WHERE driver_id = 1;
-- Then delete driver
DELETE FROM drivers WHERE id = 1;
```

Note: Currently, the app doesn't have a delete driver endpoint. This would happen if you delete manually.

---

### ❌ "Duplicate entry for driver ID"

**Cause:** Something went wrong with auto-increment

**Solution:**
```sql
-- Reset auto-increment
ALTER TABLE drivers AUTO_INCREMENT = 1;
ALTER TABLE rides AUTO_INCREMENT = 1;
```

---

## Performance Issues

### ❌ API requests are very slow

**Check 1: Backend performance**
```bash
# Test backend directly
time curl http://localhost:5000/api/drivers
```

**Check 2: Database performance**
```bash
# Count drivers
mysql -u root -p cab_db -e "SELECT COUNT(*) FROM drivers;"
```

**Solution:**
- Add database indexes for faster queries
- Limit query results with pagination
- Cache frequently accessed data

---

## Windows-Specific Issues

### ❌ "npm not found" on Windows

**Solution:**
1. Download Node.js installer
2. Run installer as Administrator
3. Restart Command Prompt or PowerShell
4. Verify: `node --version`

---

### ❌ MySQL "Access Error" on Windows

**Solution:**
1. Open MySQL Workbench
2. Create connection or start existing connection
3. In command line (Administrator):
```bash
mysql -u root -p
```

---

### ❌ PORT variable in npm doesn't work

**Windows Solution:**
```bash
set PORT=3001 && npm start
# Or use cross-env package
npm install cross-env --save-dev
```

Update `package.json`:
```json
"scripts": {
  "start": "cross-env PORT=3001 react-scripts start"
}
```

---

## Mac-Specific Issues

### ❌ MySQL not starting on Mac

**Solution:**
```bash
# Check MySQL status
brew services list

# Start MySQL
brew services start mysql

# Stop MySQL
brew services stop mysql

# Restart MySQL
brew services restart mysql
```

---

### ❌ "zsh: command not found: npm"

**Solution:**
```bash
# Reinstall node
brew install node

# Or use nvm (Node Version Manager)
brew install nvm
nvm install node
```

---

## Linux-Specific Issues

### ❌ MySQL service won't start

**Solution:**
```bash
# Start MySQL service
sudo systemctl start mysql
sudo systemctl enable mysql  # Enable auto-start

# Check status
sudo systemctl status mysql
```

---

## Getting More Help

1. **Check error messages carefully** - They often contain the solution
2. **Check browser Console** (F12) for frontend errors
3. **Check terminal output** for backend errors
4. **Search Stack Overflow** with exact error message
5. **Check package documentation:**
   - Express: https://expressjs.com
   - React: https://react.dev
   - MySQL: https://dev.mysql.com
   - Axios: https://axios-http.com

---

## Debug Mode

### Enable verbose logging

**Backend (`server.js`):**
```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  next();
});
```

**Frontend (check network in DevTools):**
- Open F12 → Network tab
- Perform action
- Check request/response headers and body

---

## Still Stuck?

If you've tried all solutions above:

1. **Delete everything and reinstall:**
```bash
# Backend
rm -rf node_modules package-lock.json
npm install

# Frontend
rm -rf node_modules package-lock.json
npm install
```

2. **Check all .env files exist:**
   - `backend/.env` ✅
   - `frontend/.env.example` ✅ (optional)

3. **Restart MySQL and all servers:**
   - Kill all Node processes
   - Restart MySQL
   - Start backend fresh
   - Start frontend fresh

4. **Check file paths** - All paths are case-sensitive on Mac/Linux

---

**Remember:** Most errors are due to missing dependencies or incorrect credentials. Always check those first!
