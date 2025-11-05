require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); // <--- import cors

const app = express();
app.use(express.json());

// Enable CORS for frontend
app.use(cors({
  origin: "http://localhost:3000", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// Import middleware
const authMiddleware = require("./middleware/authMiddleware");

// Import routes
const userRoutes = require("./routes/userRoutes");       // login/register
const flightRoutes = require("./routes/flightRoutes");   // flights
const bookingRoutes = require("./routes/bookingRoutes"); // bookings
const profileRoutes = require("./routes/profileRoutes"); // Profile operations

// Routes that don't require authentication
app.use("/api/users", userRoutes); 

// Routes that require authentication
app.use("/api/flights", authMiddleware, flightRoutes);  
app.use("/api/bookings", authMiddleware, bookingRoutes);
app.use("/api/profile", authMiddleware, profileRoutes);

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error(err));
