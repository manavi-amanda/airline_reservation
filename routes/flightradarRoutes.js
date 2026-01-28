const express = require("express");
const router = express.Router();

// Import API functions (NOT a constructor)
//const { Flights, Airports } = require("flightradarapi");
const { Airports } = require("flightradarapi");
// GET all airports
router.get("/airports", async (req, res) => {
  try {
    const airports = await Airports.getAirports();
    res.json(airports);
  } catch (err) {
    console.error("Airport API Error:", err);
    res.status(500).json({ error: "Failed to fetch airports" });
  }
});

// GET live flights
router.get("/live-flights", async (req, res) => {
  try {
    const flights = await Flights.getFlights({ limit: 20 });
    res.json(flights);
  } catch (err) {
    console.error("Flights API Error:", err);
    res.status(500).json({ error: "Failed to fetch flights" });
  }
});

module.exports = router;
