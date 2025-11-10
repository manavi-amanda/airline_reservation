const express = require("express");
const Booking = require("../models/Booking");
const Flight = require("../models/Flight");

const router = express.Router();

// Create a booking
router.post("/", async (req, res) => {
  try {
    const { user, flight, seatClass, seatsBooked, departureDate, returnDate } = req.body;
    // find flight
    const flightDoc = await Flight.findById(flight);
    if (!flightDoc) return res.status(404).json({ msg: "Flight not found" });

    // check seat availability
    if (flightDoc.seats[seatClass] < seatsBooked) {
      return res.status(400).json({ msg: "Not enough seats available" });
    }

    // reduce available seats
    flightDoc.seats[seatClass] -= seatsBooked;
    await flightDoc.save();

    // create booking
    const booking = new Booking({ user, flight, seatClass, seatsBooked, departureDate, returnDate });
    await booking.save();

    res.status(201).json({ msg: "Booking confirmed", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Get booking by ID
router.get("/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("user flight");
    if (!booking) return res.status(404).json({ msg: "Booking not found" });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all bookings for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId }).populate("flight");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update booking
router.put("/:id", async (req, res) => {
  try {
    const { seatClass, seatsBooked } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ msg: "Booking not found" });

    const flight = await Flight.findById(booking.flight);

    // Restore previous seats
    flight.seats[booking.seatClass] += booking.seatsBooked;

    // Check availability for new request
    if (flight.seats[seatClass] < seatsBooked) {
      return res.status(400).json({ msg: "Not enough seats available" });
    }

    // Deduct new seats
    flight.seats[seatClass] -= seatsBooked;
    await flight.save();

    // Update booking
    booking.seatClass = seatClass;
    booking.seatsBooked = seatsBooked;
    await booking.save();

    res.json({ msg: "Booking updated", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cancel booking
router.put("/cancel/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ msg: "Booking not found" });

    if (booking.status === "cancelled") return res.status(400).json({ msg: "Booking already cancelled" });

    // Restore seats in flight
    const flight = await Flight.findById(booking.flight);
    flight.seats[booking.seatClass] += booking.seatsBooked;
    await flight.save();

    booking.status = "cancelled";
    await booking.save();

    res.json({ msg: "Booking cancelled", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//get all bookings for logged in user
router.get("/", async (req, res) => {
  try {
    const userId = req.user.id;
    const bookings = await Booking.find({ user: userId })
      .populate("flight"); // ✅ Populate flight details

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




module.exports = router;
