require("dotenv").config();
const express = require("express");
const axios = require("axios");

const router = express.Router();

let cachedData = null;
let lastFetchTime = 0;
const CACHE_DURATION = 60 * 1000; // 60 seconds

router.get("/live", async (req, res) => {
  try {
    const now = Date.now();

    // Return cached data if still valid
    if (cachedData && now - lastFetchTime < CACHE_DURATION) {
      return res.json(cachedData);
    }

    const response = await axios.get("https://opensky-network.org/api/states/all", {
      headers: {
        "clientId": process.env.CLIENT_ID,
        "clientSecret": process.env.CLIENT_SECRET
      }
    });

    cachedData = response.data;
    lastFetchTime = now;

    res.json(response.data);
  } catch (error) {
    console.error("API Error:", error.message);

    if (error.response && error.response.status === 429) {
      return res.status(429).json({
        error: "Rate limit exceeded. Please try again later."
      });
    }

    res.status(500).json({ error: "Failed to fetch flight data" });
  }
});

module.exports = router;