const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");

const User = require("../models/User");

const router = express.Router();
const SECRET_KEY=process.env.SECRET_KEY;

//Fetch current user profile
router.get("/profile", async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-passwordHash");
    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Update current user profile
router.put("/profile",  async (req, res) => {
  try {
    const updates = req.body;

    // Prevent changing email or password here
    delete updates.email;
    delete updates.passwordHash;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true }
    ).select("-passwordHash");

    if (!updatedUser) return res.status(404).json({ msg: "User not found" });

    res.json({ msg: "Profile updated successfully", updatedUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Get user details by id(admin only).....Have to modify the code
router.get("/:id",  async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-passwordHash");
    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
