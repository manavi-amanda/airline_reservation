const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");

const router = express.Router();

// GET /api/profile - fetch current user profile
router.get("/", async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-passwordHash");
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json(user);  // returns firstName, lastName, email, etc.
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/profile - update current user profile
router.put("/", authMiddleware, async (req, res) => {
  try {
    const updates = { ...req.body };

    // Prevent changing sensitive fields here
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
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/profile/:id - get user details by ID (admin only if needed)
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-passwordHash");
    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
