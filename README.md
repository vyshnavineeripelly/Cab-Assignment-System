# 🚕 Cab Assignment System

A full-stack web application for intelligent cab assignment based on driver proximity. Users request rides by providing their coordinates, and the system automatically assigns the nearest available driver using Euclidean distance calculation.

## 🌟 Features

✅ **Add Drivers** - Register drivers with name and location (x, y coordinates)
✅ **Request Ride** - Request a ride from your location; system assigns nearest driver
✅ **Distance Calculation** - Uses Euclidean distance formula to find closest driver
✅ **Driver Availability** - Tracks driver availability status (available/busy)
✅ **Complete Ride** - Mark rides as completed and make drivers available again
✅ **Ride History** - View all rides with driver details and status
✅ **Driver List** - See all registered drivers and their availability status

## 🛠️ Tech Stack

**Backend:**
- Node.js
- Express.js
- MySQL
- mysql2 package

**Frontend:**
- React
- Axios
- CSS3

## 📦 Prerequisites

You must have the following installed on your system:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- **npm** or **yarn** - Comes with Node.js

## 🚀 Installation & Setup

### Step 1: Set Up MySQL Database

1. Open MySQL command line or MySQL Workbench
2. Create the database:
```sql
CREATE DATABASE cab_db;
```

3. *(Optional)* If you want to use a different username/password, update the `.env` file in the backend folder

### Step 2: Set Up Backend

1. Navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (should already exist):
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=cab_db
```

4. Start the backend server:
```bash
npm start
```

✅ You should see:
```
╔════════════════════════════════════════╗
║  🚕 CAB ASSIGNMENT SYSTEM SERVER 🚕   ║
╚════════════════════════════════════════╝
📍 Server running on: http://localhost:5000
🔗 API Base URL: http://localhost:5000/api
✅ Database connected successfully
```

### Step 3: Set Up Frontend (New Terminal)

1. Navigate to the frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

✅ The application will automatically open at `http://localhost:3000`

## 📡 API Endpoints

### Driver Endpoints

#### Add a New Driver
```
POST /api/drivers/add
Content-Type: application/json

{
  "name": "John Doe",
  "x": 10,
  "y": 20
}

Response:
{
  "success": true,
  "message": "Driver added successfully",
  "driverId": 1,
  "data": {
    "id": 1,
    "name": "John Doe",
    "x": 10,
    "y": 20,
    "available": true
  }
}
```

#### Get All Drivers
```
GET /api/drivers

Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "x": 10,
      "y": 20,
      "available": true,
      "created_at": "2026-04-08T12:00:00Z"
    },
    ...
  ]
}
```

#### Get Available Drivers
```
GET /api/drivers/available

Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "x": 10,
      "y": 20,
      "available": true
    },
    ...
  ]
}
```

#### Get Driver by ID
```
GET /api/drivers/:id

Response:
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "x": 10,
    "y": 20,
    "available": true
  }
}
```

### Ride Endpoints

#### Request a Ride
```
POST /api/rides/request
Content-Type: application/json

{
  "user_x": 50,
  "user_y": 60
}

Response:
{
  "success": true,
  "message": "Ride assigned successfully",
  "rideId": 1,
  "assignedDriver": {
    "id": 1,
    "name": "John Doe",
    "x": 10,
    "y": 20,
    "distance": "50.99"
  }
}
```

#### Complete a Ride
```
POST /api/rides/:id/complete

Response:
{
  "success": true,
  "message": "Ride completed successfully",
  "driverId": 1
}
```

#### Get All Rides
```
GET /api/rides

Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_x": 50,
      "user_y": 60,
      "driver_id": 1,
      "driver_name": "John Doe",
      "status": "assigned",
      "created_at": "2026-04-08T12:00:00Z"
    },
    ...
  ]
}
```

#### Get Ride by ID
```
GET /api/rides/:id

Response:
{
  "success": true,
  "data": {
    "id": 1,
    "user_x": 50,
    "user_y": 60,
    "driver_id": 1,
    "driver_name": "John Doe",
    "status": "assigned",
    "created_at": "2026-04-08T12:00:00Z"
  }
}
```

## 💡 Usage Guide

### 1. Add Drivers
- Go to the **"🚗 Add New Driver"** form
- Enter driver name and coordinates (X, Y)
- Click **"Add Driver"**
- Success message will appear

### 2. Request a Ride
- Go to the **"🚕 Request a Ride"** form
- Enter your coordinates (X, Y)
- Click **"Request Ride"**
- The nearest available driver will be assigned
- Driver details will be displayed with distance

### 3. View Drivers
- Scroll down to see the **"📊 All Drivers"** table
- See driver name, location, and availability status
- 🟢 Green badge = Available
- 🔴 Red badge = Busy

### 4. View Ride History
- Scroll down to see the **"📋 Ride History"** table
- View all requested rides
- See assigned driver and ride status
- Complete rides to make drivers available again

## 📐 Distance Calculation

The system uses the **Euclidean Distance** formula:

```
distance = √((x1 - x2)² + (y1 - y2)²)
```

Where:
- (x1, y1) = User's location
- (x2, y2) = Driver's location

Example: If user is at (50, 60) and driver is at (10, 20):
```
distance = √((50 - 10)² + (60 - 20)²)
distance = √(40² + 40²)
distance = √(1600 + 1600)
distance = √3200
distance ≈ 56.57 units
```

## 📊 Database Schema

### Drivers Table
```sql
CREATE TABLE drivers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  x INT NOT NULL,
  y INT NOT NULL,
  available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Rides Table
```sql
CREATE TABLE rides (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_x INT NOT NULL,
  user_y INT NOT NULL,
  driver_id INT,
  status VARCHAR(50) DEFAULT 'assigned',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL,
  FOREIGN KEY (driver_id) REFERENCES drivers(id)
);
```

## 🔍 Project Structure

```
CAB/
├── backend/
│   ├── controllers/
│   │   ├── driverController.js
│   │   └── rideController.js
│   ├── routes/
│   │   ├── driverRoutes.js
│   │   └── rideRoutes.js
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── AddDriverForm.js
    │   │   ├── AddDriverForm.css
    │   │   ├── RequestRideForm.js
    │   │   ├── RequestRideForm.css
    │   │   ├── DriversList.js
    │   │   ├── DriversList.css
    │   │   ├── RidesList.js
    │   │   └── RidesList.css
    │   ├── api.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    ├── package.json
    ├── .gitignore
```

## 🐛 Troubleshooting

### MySQL Connection Error
- Ensure MySQL is running
- Check `.env` file has correct credentials
- Verify database `cab_db` exists

### Port Already in Use
- Backend runs on `:5000` - Check if port is free
- Frontend runs on `:3000` - Check if port is free
- Kill process: `lsof -i :5000` (Mac/Linux) or use Task Manager (Windows)

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Frontend Can't Connect to Backend
- Ensure backend is running on `:5000`
- Check `proxy` setting in `frontend/package.json`
- Verify CORS is enabled (it is by default)

## 🎯 Example Test Case

1. **Add 3 Drivers:**
   - Driver 1: "Alice" at (10, 10)
   - Driver 2: "Bob" at (50, 50)
   - Driver 3: "Charlie" at (90, 90)

2. **Request Ride from (20, 20):**
   - Alice (distance ≈ 14.14) ← Will be assigned ✅
   - Bob (distance ≈ 42.43)
   - Charlie (distance ≈ 98.99)

3. **Request another Ride from (45, 45):**
   - Alice is now BUSY ❌
   - Bob (distance ≈ 7.07) ← Will be assigned ✅
   - Charlie (distance ≈ 63.64)

4. **Complete the first Ride:**
   - Alice becomes AVAILABLE again ✅

## 📝 Notes

- All coordinates are numeric (integers or decimals)
- Drivers become unavailable when assigned to a ride
- Drivers become available again when ride is completed
- System shows real-time driver availability
- Distance is calculated in abstract units (not kilometers/miles)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and enhance this project!

## 📧 Support

For issues or questions, please refer to the code comments or create an issue in the repository.

---

**Happy Coding! 🚀**
