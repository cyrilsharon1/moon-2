const path = require("path");
const dotenv = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

// Load the local database URI and server port from config/.env.
dotenv.config({ path: path.join(__dirname, "config", ".env") });

const app = express();
const port = Number(process.env.PORT) || 3000;

// Parse JSON request bodies before they reach the route handlers.
app.use(express.json());

// Return all users from MongoDB.
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Could not retrieve users.", error: error.message });
  }
});

// Validate and save a new user from the JSON request body.
app.post("/api/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    const status = error.name === "ValidationError" || error.code === 11000 ? 400 : 500;
    res.status(status).json({ message: "Could not create user.", error: error.message });
  }
});

// Find a user by ID, apply the supplied fields, and return the updated document.
app.put("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) return res.status(404).json({ message: "User not found." });
    res.status(200).json(user);
  } catch (error) {
    const status = error.name === "ValidationError" || error.name === "CastError" ? 400 : 500;
    res.status(status).json({ message: "Could not update user.", error: error.message });
  }
});

// Find a user by ID and delete it from MongoDB.
app.delete("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found." });
    res.status(200).json({ message: "User deleted.", user });
  } catch (error) {
    const status = error.name === "CastError" ? 400 : 500;
    res.status(status).json({ message: "Could not delete user.", error: error.message });
  }
});

// Connect to MongoDB Atlas before accepting requests.
async function startServer() {
  if (!process.env.MONGO_URI) {
    throw new Error("Add your MongoDB Atlas connection string to config/.env as MONGO_URI.");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB Atlas.");
  app.listen(port, () => console.log(`API server listening at http://localhost:${port}`));
}

startServer().catch((error) => {
  console.error("Server startup failed:", error.message);
  process.exitCode = 1;
});
