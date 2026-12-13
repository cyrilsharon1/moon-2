const mongoose = require("mongoose");

// Define and validate the fields stored for each user.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    age: { type: Number, min: 0 },
  },
  { timestamps: true }
);

// Export the model so the Express routes can query the users collection.
module.exports = mongoose.model("User", userSchema);
