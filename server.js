require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const mlRoutes = require("./routes/mlRoutes");
const flightRadarRoutes = require("./routes/flightradarRoutes");

const app = express();
app.use(express.json());

// Enable CORS for frontend
app.use(cors({
  origin: "http://localhost:3000", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// ML Routes
app.use("/api/ml", mlRoutes);

// Import middleware
const authMiddleware = require("./middleware/authMiddleware");

// Import other routes
const userRoutes = require("./routes/userRoutes");
const flightRoutes = require("./routes/flightRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const profileRoutes = require("./routes/profileRoutes");
const openSkyRoutes = require("./routes/openskyRoutes");

// Public routes
app.use("/api/users", userRoutes);
app.use("/api/opensky", openSkyRoutes);

// Protected routes
app.use("/api/flights", flightRoutes);  
app.use("/api/bookings", authMiddleware, bookingRoutes);
app.use("/api/profile", authMiddleware, profileRoutes);
app.use("/api/fr24", flightRadarRoutes);

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error(err));
