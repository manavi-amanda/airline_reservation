const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");

const User = require("../models/User");

const router = express.Router();
const SECRET_KEY=process.env.SECRET_KEY;

// Register
router.post(
  "/register",
  [
    body("username").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 })
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { username, email, password, firstName, lastName, phone } = req.body;

      // check if user exists
      let existing = await User.findOne({ email });
      if (existing) return res.status(400).json({ msg: "User already exists" });

      // hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = new User({
        username,
        email,
        passwordHash: hashedPassword,
        firstName,
        lastName,
        phone
      });

      await user.save();
      res.status(201).json({ msg: "User registered successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

///Login
router.post(
  "/login",
  [
    body("email").isEmail(),
    body("password").notEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ msg: "User not found" });

      const validPassword = await bcrypt.compare(password, user.passwordHash);
      if (!validPassword) return res.status(400).json({ msg: "Invalid password" });

      const token = jwt.sign(
        { id: user._id, email: user.email, username: user.username },
        SECRET_KEY,
        { expiresIn: "1h" }
      );

      // ✅ send a full user object here
      const userData = {
        id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
      };

      res.json({ token, user: userData });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);


// Logout
router.post("/logout", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(400).json({ message: "Token missing" });

  blacklistedTokens.push(token);
  res.json({ message: "User logged out successfully" });
});


module.exports = router;
