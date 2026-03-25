# ✈️ Airline Reservation System

<div align="center">


**A modern, full-featured airline booking platform built with Node.js and MongoDB. Seamlessly manage flights, book seats, and track reservations with real-time flight data integration.**


</div>

---

## 🌟 Features

### 🔐 **User Management & Authentication**
- Secure user registration and login with JWT tokens
- Role-based access control (Passenger & Admin)
- Comprehensive user profiles with personal details
- Password encryption with bcryptjs

### ✈️ **Flight Management**
- Browse available flights with detailed information
- Real-time flight status tracking (scheduled, delayed, cancelled, completed)
- Multiple seating options (Economy, Business, First Class)
- Flight data from multiple sources (OpenSky, FlightRadar24)

### 🎫 **Booking System**
- Reserve seats for your desired flights
- Flexible multi-class booking options
- Booking confirmation and cancellation
- Track booking history and status

### 📊 **Advanced Features**
- Machine Learning integration for predictive analytics
- FlightRadar24 API integration for real-time flight data
- OpenSky API for aircraft tracking
- CORS-enabled for frontend integration
- Comprehensive error handling and validation

### 👤 **User Profiles**
- Manage personal and travel information
- Store passport details for international flights
- View and manage all your bookings

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (local or cloud instance)
- **npm**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd airline_reservation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/airline_reservation
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Start the server**
   ```bash
   npm start
   ```

   The server will start on `http://localhost:5000`

---

## 📚 API Documentation

### **Authentication Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register a new user |
| POST | `/api/users/login` | Login and get JWT token |

### **Flight Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/flights` | Get all available flights |
| GET | `/api/flights/:id` | Get flight details |
| POST | `/api/flights` | Create new flight (Admin) |
| PUT | `/api/flights/:id` | Update flight (Admin) |
| DELETE | `/api/flights/:id` | Delete flight (Admin) |

### **Booking Endpoints** (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bookings` | Get user's bookings |
| POST | `/api/bookings` | Create new booking |
| PUT | `/api/bookings/:id` | Update booking |
| DELETE | `/api/bookings/:id` | Cancel booking |

### **Profile Endpoints** (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profile` | Get user profile |
| PUT | `/api/profile` | Update user profile |

### **Flight Tracking Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/fr24/:flightId` | Get FlightRadar24 data |
| GET | `/api/opensky/flights` | Get OpenSky flight data |

### **Machine Learning Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ml/predict` | ML predictions for flights |

---

## 🛠️ Tech Stack

```
Frontend Compatible:     React, Vue.js, Angular
Backend Framework:       Express.js 5.1.0
Database:               MongoDB with Mongoose 8.18.1
Authentication:         JWT (jsonwebtoken 9.0.2)
Security:               bcryptjs 3.0.2, CORS
Validation:             express-validator 7.2.1
HTTP Client:            Axios 1.13.2
External APIs:          FlightRadar24, OpenSky, OpenWeather
Environment:            dotenv 17.2.2
```

---

## 📁 Project Structure

```
airline_reservation/
├── models/                 # Database schemas
│   ├── User.js            # User model with authentication fields
│   ├── Flight.js          # Flight data model
│   └── Booking.js         # Booking reservation model
├── routes/                # API endpoints
│   ├── userRoutes.js      # Authentication & user management
│   ├── flightRoutes.js    # Flight management
│   ├── bookingRoutes.js   # Booking operations
│   ├── profileRoutes.js   # User profile management
│   ├── flightradarRoutes.js # FlightRadar24 integration
│   ├── openskyRoutes.js   # OpenSky API integration
│   └── mlRoutes.js        # Machine Learning endpoints
├── middleware/
│   └── authMiddleware.js  # JWT authentication middleware
├── server.js              # Application entry point
├── package.json           # Project dependencies
└── README.md             # This file
```

---

## 🔒 Security Features

✅ **JWT-based Authentication** - Secure token-based access control  
✅ **Password Hashing** - bcryptjs encryption for user passwords  
✅ **CORS Protection** - Cross-origin resource sharing configuration  
✅ **Route Protection** - Middleware-based authorization  
✅ **Input Validation** - express-validator for request sanitization  
✅ **Role-Based Access Control** - Passenger and Admin roles  

---

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MONGO_URI` | MongoDB connection string | mongodb://localhost:27017/airline_reservation |
| `JWT_SECRET` | JWT signing secret | your_secret_key_here |

---

## 📋 API Usage Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "secure_password",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Get All Flights
```bash
curl http://localhost:5000/api/flights
```

### Create Booking (Protected)
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "flight": "flight_id",
    "seatClass": "economy",
    "seatsBooked": 2,
    "departureDate": "2024-12-25"
  }'
```

---

## 🐛 Debugging & Support

For issues or questions:
- Check the logs in the console
- Verify MongoDB connection
- Ensure environment variables are correctly set
- Test endpoints using Postman

---


## 🙏 Acknowledgments

- FlightRadar24 API for real-time flight tracking
- OpenSky Network for aircraft data
- MongoDB for reliable data persistence
- Express.js community for robust framework

---


</div>
