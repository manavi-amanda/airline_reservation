const mongoose = require("mongoose");

const flightSchema = new mongoose.Schema(
  {
    flightNumber: { type: String, required: true, unique: true },
    airline: { type: String, required: true },
    origin: { type: String, required: true },       // e.g. "CMB"
    destination: { type: String, required: true },  // e.g. "DXB"
    departureTime: { type: Date, required: true },
    arrivalTime: { type: Date, required: true },
    status: { 
      type: String, 
      enum: ["scheduled", "delayed", "cancelled", "completed"], 
      default: "scheduled" 
    },
    aircraft: { type: String },
    seats: {
      economy: { type: Number, default: 0 },
      business: { type: Number, default: 0 },
      firstClass: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Flight", flightSchema);
