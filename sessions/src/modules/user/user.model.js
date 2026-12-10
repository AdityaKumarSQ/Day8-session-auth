const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullname: {
      required: true,
      type: String,
      trim: true,
    },
    email: {
      unique: true,
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    password: {
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      type: String,
      select: false, // Excludes password from find, findOne, findById, etc.
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);
module.exports = User;
