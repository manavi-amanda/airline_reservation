const express = require("express");
const axios = require("axios");
const router = express.Router();

// POST /api/ml-predict
router.post("/ml-predict", async (req, res) => {
  try {
    const inputData = req.body.data; // expects { data: [feature1, feature2, ...] }

    // Call FastAPI
    const response = await axios.post("http://127.0.0.1:8000/predict", inputData, {
      headers: { "Content-Type": "application/json" },
    });

    res.json({ prediction: response.data.prediction });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Prediction failed" });
  }
});

module.exports = router;
