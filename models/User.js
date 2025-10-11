const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    firstName: { type: String },
    lastName: { type: String },
    phone: { type: String },
    address:{type:String},
    passportNumber:{type:String},
    role: { type: String, enum: ["passenger", "admin"], default: "passenger" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
