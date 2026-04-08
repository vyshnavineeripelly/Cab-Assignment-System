# 📡 API Documentation

Complete reference for all Cab Assignment System API endpoints.

## Base URL
```
http://localhost:5000/api
```

---

## 🚗 Driver Endpoints

### 1. Add New Driver

**Endpoint:** `POST /drivers/add`

**Description:** Register a new driver with name and coordinates.

**Request:**
```json
{
  "name": "John Doe",
  "x": 10,
  "y": 20
}
```

**Response (201 Created):**
```json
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

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Missing required fields: name, x, y"
}
```

**curl Example:**
```bash
curl -X POST http://localhost:5000/api/drivers/add \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "x": 10,
    "y": 20
  }'
```

---

### 2. Get All Drivers

**Endpoint:** `GET /drivers`

**Description:** Retrieve all registered drivers.

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "x": 10,
      "y": 20,
      "available": true,
      "created_at": "2026-04-08T12:00:00.000Z"
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "x": 50,
      "y": 60,
      "available": false,
      "created_at": "2026-04-08T12:05:00.000Z"
    }
  ]
}
```

**curl Example:**
```bash
curl http://localhost:5000/api/drivers
```

---

### 3. Get Available Drivers

**Endpoint:** `GET /drivers/available`

**Description:** Get only drivers who are currently available.

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "x": 10,
      "y": 20,
      "available": true,
      "created_at": "2026-04-08T12:00:00.000Z"
    }
  ]
}
```

**curl Example:**
```bash
curl http://localhost:5000/api/drivers/available
```

---

### 4. Get Driver by ID

**Endpoint:** `GET /drivers/:id`

**Description:** Retrieve a specific driver by their ID.

**Parameters:**
- `id` (Path) - Driver ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "x": 10,
    "y": 20,
    "available": true,
    "created_at": "2026-04-08T12:00:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Driver not found"
}
```

**curl Example:**
```bash
curl http://localhost:5000/api/drivers/1
```

---

## 🚕 Ride Endpoints

### 1. Request a Ride

**Endpoint:** `POST /rides/request`

**Description:** Request a ride from a location. System finds and assigns the nearest available driver.

**Request:**
```json
{
  "user_x": 50,
  "user_y": 60
}
```

**Response (201 Created):**
```json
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

**Response (400 Bad Request - No drivers available):**
```json
{
  "success": false,
  "message": "No available drivers at the moment",
  "assignedDriver": null
}
```

**Response (400 Bad Request - Missing fields):**
```json
{
  "success": false,
  "message": "Missing required fields: user_x, user_y"
}
```

**Algorithm:**
1. Fetch all available drivers
2. Calculate Euclidean distance: `√((user_x - driver_x)² + (user_y - driver_y)²)`
3. Find driver with minimum distance
4. Create ride record in database
5. Mark driver as unavailable
6. Return driver details and distance

**curl Example:**
```bash
curl -X POST http://localhost:5000/api/rides/request \
  -H "Content-Type: application/json" \
  -d '{
    "user_x": 50,
    "user_y": 60
  }'
```

---

### 2. Complete a Ride

**Endpoint:** `POST /rides/:id/complete`

**Description:** Mark a ride as completed and make the assigned driver available again.

**Parameters:**
- `id` (Path) - Ride ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Ride completed successfully",
  "driverId": 1
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Failed to complete ride",
  "error": "..."
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Ride not found"
}
```

**Effect:**
- Updates ride status to "completed"
- Sets ride's "completed_at" timestamp
- Sets assigned driver's "available" to true

**curl Example:**
```bash
curl -X POST http://localhost:5000/api/rides/1/complete \
  -H "Content-Type: application/json"
```

---

### 3. Get All Rides

**Endpoint:** `GET /rides`

**Description:** Retrieve all ride requests with driver information.

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_x": 50,
      "user_y": 60,
      "driver_id": 1,
      "driver_name": "John Doe",
      "driver_x": 10,
      "driver_y": 20,
      "status": "assigned",
      "created_at": "2026-04-08T12:10:00.000Z",
      "completed_at": null
    },
    {
      "id": 2,
      "user_x": 30,
      "user_y": 40,
      "driver_id": 2,
      "driver_name": "Jane Smith",
      "driver_x": 50,
      "driver_y": 60,
      "status": "completed",
      "created_at": "2026-04-08T12:15:00.000Z",
      "completed_at": "2026-04-08T12:25:00.000Z"
    }
  ]
}
```

**curl Example:**
```bash
curl http://localhost:5000/api/rides
```

---

### 4. Get Ride by ID

**Endpoint:** `GET /rides/:id`

**Description:** Retrieve a specific ride with driver details.

**Parameters:**
- `id` (Path) - Ride ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_x": 50,
    "user_y": 60,
    "driver_id": 1,
    "driver_name": "John Doe",
    "driver_x": 10,
    "driver_y": 20,
    "status": "assigned",
    "created_at": "2026-04-08T12:10:00.000Z",
    "completed_at": null
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Ride not found"
}
```

**curl Example:**
```bash
curl http://localhost:5000/api/rides/1
```

---

## 🏥 Health Check

**Endpoint:** `GET /health`

**Description:** Check if the server is running.

**Response:**
```json
{
  "message": "✅ Server is running"
}
```

**curl Example:**
```bash
curl http://localhost:5000/health
```

---

## 📋 Status Codes Reference

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input or no drivers available |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

---

## 🧮 Distance Formula

The system uses **Euclidean distance**:

```
distance = √((x1 - x2)² + (y1 - y2)²)
```

**Example:**
- User location: (50, 60)
- Driver location: (10, 20)
- Distance = √((50-10)² + (60-20)²) = √3200 ≈ 56.57

---

## 📊 Data Types

### Driver Object
```json
{
  "id": "number",
  "name": "string",
  "x": "number (integer or decimal)",
  "y": "number (integer or decimal)",
  "available": "boolean",
  "created_at": "ISO 8601 timestamp"
}
```

### Ride Object
```json
{
  "id": "number",
  "user_x": "number",
  "user_y": "number",
  "driver_id": "number (nullable)",
  "driver_name": "string (from JOIN)",
  "status": "string: 'assigned' | 'completed'",
  "created_at": "ISO 8601 timestamp",
  "completed_at": "ISO 8601 timestamp (nullable)"
}
```

---

## 🔄 Request/Response Format

All requests and responses use **JSON** format.

**Required Headers:**
```
Content-Type: application/json
```

**CORS:** Enabled - Requests from `http://localhost:3000` are allowed

---

## 💡 Common Patterns

### Pattern 1: Workflow of Ride Assignment
```
1. POST /drivers/add (Add some drivers)
2. POST /rides/request (Request a ride)
   → Returns assigned driver
3. POST /rides/:id/complete (Complete the ride)
   → Driver becomes available
4. POST /rides/request (Request another ride)
   → Nearest driver gets assigned
```

### Pattern 2: Monitoring System
```
1. GET /drivers (View all drivers)
2. GET /drivers/available (Check available drivers)
3. GET /rides (Check all rides)
4. Repeat steps 1-3 for monitoring
```

### Pattern 3: Error Handling
```
if response.success {
  // Process successful response
  use response.data or response.assignedDriver
} else {
  // Handle error
  show response.message to user
}
```

---

## 🚀 Advanced Usage Examples

### Get statistics about drivers
```bash
# Get all drivers, parse with jq
curl http://localhost:5000/api/drivers | jq '.data | length'
```

### Find specific ride details
```bash
# Get ride and parse driver name
curl http://localhost:5000/api/rides/1 | jq '.data.driver_name'
```

### Simulate multiple requests
```bash
# Add 3 drivers
for i in {1..3}; do
  curl -X POST http://localhost:5000/api/drivers/add \
    -H "Content-Type: application/json" \
    -d "{\"name\":\"Driver$i\",\"x\":$((RANDOM % 100)),\"y\":$((RANDOM % 100))}"
  sleep 1
done

# Request 3 rides
for i in {1..3}; do
  curl -X POST http://localhost:5000/api/rides/request \
    -H "Content-Type: application/json" \
    -d "{\"user_x\":$((RANDOM % 100)),\"user_y\":$((RANDOM % 100))}"
  sleep 1
done
```

---

## ⚠️ Error Scenarios

### Scenario 1: No drivers available
```json
{
  "success": false,
  "message": "No available drivers at the moment",
  "assignedDriver": null
}
```

### Scenario 2: Invalid coordinates
```json
{
  "success": false,
  "message": "Coordinates must be valid numbers"
}
```

### Scenario 3: Database error
```json
{
  "success": false,
  "message": "Failed to add driver",
  "error": "..."
}
```

---

## 📌 Rate Limiting

Currently, there is **no rate limiting** implemented. 
For production, consider adding:
- Express rate limiter package
- IP-based limits
- User-based limits

---

## 🔒 Security Notes

- No authentication currently implemented
- All endpoints are public
- CORS allows localhost:3000 only
- Implement authentication for production

---

## 🎯 Testing Checklist

- [ ] Add multiple drivers
- [ ] Verify driver availability status
- [ ] Request ride and verify nearest driver assignment
- [ ] Complete ride and verify driver becomes available
- [ ] Request another ride and verify correct assignment
- [ ] Test with no drivers available
- [ ] View ride history and driver list

---

For more information, see [README.md](./README.md)
