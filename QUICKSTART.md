# 🚀 Quick Start Guide

Get the Cab Assignment System running in 5 minutes!

## Prerequisites
- Node.js installed (v14+)
- MySQL installed and running
- Two terminal windows

## 🚀 Quick Setup

### 1️⃣ Setup MySQL (1 minute)
```bash
mysql -u root -p
# Enter password (default: root)

CREATE DATABASE cab_db;
EXIT;
```

### 2️⃣ Setup Backend (2 minutes)

**Terminal 1:**
```bash
cd backend
npm install
npm start
```

✅ You should see:
```
📍 Server running on: http://localhost:5000
🔗 API Base URL: http://localhost:5000/api
✅ Database connected successfully
```

### 3️⃣ Setup Frontend (2 minutes)

**Terminal 2:**
```bash
cd frontend
npm install
npm start
```

✅ Browser opens automatically at `http://localhost:3000`

---

## 🧪 Test It Out!

### Step 1: Add Drivers (Try multiple)
```
Form: "Add New Driver"
- Name: John
- X: 10
- Y: 10
Click: "Add Driver" ✅
```

### Step 2: Request a Ride
```
Form: "Request a Ride"
- User X: 25
- User Y: 25
Click: "Request Ride" ✅
Result: Shows "John" assigned with distance
```

### Step 3: View Results
- Scroll down to "All Drivers" → John shows 🔴 Busy
- Scroll down to "Ride History" → Shows assigned ride

### Step 4: Complete Ride
- In "Ride History" table, click "Complete" button
- John becomes 🟢 Available again!

---

## 🔧 Important Files

| File | Purpose |
|------|---------|
| `backend/server.js` | Main server entry point |
| `backend/db.js` | Database connection & setup |
| `backend/controllers/` | Business logic |
| `backend/routes/` | API endpoints |
| `frontend/src/App.js` | Main React component |
| `frontend/src/components/` | UI components |
| `frontend/src/api.js` | API calls with Axios |

---

## 📊 Database Setup

The database is **automatically created** when you start the backend. Tables are created on first run:
- `drivers` - Store driver info
- `rides` - Store ride requests

---

## 🌐 Key URLs

| Purpose | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend Health | http://localhost:5000/health |
| Driver API | http://localhost:5000/api/drivers |
| Ride API | http://localhost:5000/api/rides |

---

## ⚡ Quick API Calls (with curl)

### Add Driver
```bash
curl -X POST http://localhost:5000/api/drivers/add \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","x":30,"y":40}'
```

### Request Ride
```bash
curl -X POST http://localhost:5000/api/rides/request \
  -H "Content-Type: application/json" \
  -d '{"user_x":50,"user_y":60}'
```

### Get All Drivers
```bash
curl http://localhost:5000/api/drivers
```

---

## ❌ Troubleshooting

**Problem:** "Cannot find module 'mysql2'"
```bash
cd backend
npm install mysql2
```

**Problem:** "Error: listen EADDRINUSE :::5000"
```bash
# Port 5000 is in use. Change PORT in backend/.env
PORT=5001
```

**Problem:** "MySQL connection error"
```bash
# Start MySQL
mysql.server start  # Mac
mysqld.exe         # Windows
# OR use MySQL Workbench
```

**Problem:** "Frontend shows blank page"
```bash
# Check browser console (F12)
# Ensure backend is running on :5000
# Hard refresh: Ctrl+Shift+R
```

---

## 🎯 Example Workflow

```
1. Add Driver: "John" at (10, 10) ✅
2. Add Driver: "Jane" at (50, 50) ✅
3. Request Ride from (15, 15)
   → Assigns "John" (distance 7.07) ✅
4. John is now BUSY 🔴
5. Request Ride from (45, 45)
   → Assigns "Jane" (distance 7.07) ✅
6. Complete first ride
   → John is now AVAILABLE 🟢
7. Request another Ride from (20, 20)
   → Assigns "John" again ✅
```

---

## 📚 Learning Resources

- Distance Formula: `√((x1-x2)² + (y1-y2)²)`
- React Hooks: useState for form state
- Axios: Promise-based HTTP calls
- Express: Simple middleware pattern
- MySQL: Basic CRUD operations

---

## ✨ Features You Can Test

✅ Add multiple drivers
✅ See real-time availability
✅ Auto-assign nearest driver
✅ Complete rides
✅ View ride history
✅ See all drivers in table

---

## 🎓 Next Steps

- Modify distance formula to use Haversine (real GPS)
- Add authentication
- Deploy to cloud (Heroku, AWS)
- Add realtime updates (WebSockets)
- Build mobile app
- Add payment integration

---

**Ready? Open two terminals and follow Steps 1-3 above! 🚀**
