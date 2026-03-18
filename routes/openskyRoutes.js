const express = require("express");
const axios = require("axios");

const router = express.Router();

// GET live flights
router.get("/live", async (req, res) => {
  try {
    const response = await axios.get(
      "https://opensky-network.org/api/states/all"
    );

    res.json(response.data);
  } catch (error) {
    console.error("OpenSky Error:", error.message);
    res.status(500).json({ error: "Failed to fetch flight data" });
  }
});

module.exports = router;