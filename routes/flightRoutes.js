const express = require("express");
const Flight = require("../models/Flight");

const router = express.Router();

//  Add new flight (admin feature in future)
router.post("/", async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    res.status(201).json(flight);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Get all flights
router.get("/", async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single flight by ID
router.get("/api/flights/:id", async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) return res.status(404).json({ msg: "Flight not found" });
    res.json(flight);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Get flight by ID
router.get("/:id", async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) return res.status(404).json({ msg: "Flight not found" });
    res.json(flight);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update flight by ID
router.put("/:id", async (req, res) => {
  try {
    const flight = await Flight.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!flight) return res.status(404).json({ msg: "Flight not found" });
    res.json(flight);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete flight by ID
router.delete("/:id", async (req, res) => {
  try {
    const flight = await Flight.findByIdAndDelete(req.params.id);
    if (!flight) return res.status(404).json({ msg: "Flight not found" });
    res.json({ msg: "Flight deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update flight status (e.g., delayed, cancelled)
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const updatedFlight = await Flight.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updatedFlight);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
