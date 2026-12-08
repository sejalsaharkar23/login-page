
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import MongoDB connection
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Test API
app.get("/", (req, res) => {
    res.send("MERN Backend Server is Running!");
});
app.use("/api/auth", authRoutes);

// Server
const PORT = process.env.PORT || 5000;
app.get("/api/dashboard", protect, (req, res) => {
  res.status(200).json({
    message: "Welcome to your protected dashboard!",
    userId: req.user.id,
  });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
