// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// -------------------- MIDDLEWARE --------------------
app.use(cors());               // Enable CORS for frontend-backend communication
app.use(express.json());       // Parse JSON request body

// -------------------- DATABASE CONNECTION --------------------
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error(" MongoDB connection error:", err));

// -------------------- ROUTES --------------------
const authRoutes = require("./routes/authRoutes");   
app.use("/api/auth", authRoutes);   // All auth routes start with /api/auth

// -------------------- ROOT CHECK --------------------
app.get("/", (req, res) => {
  res.send("API is running...");
});

// -------------------- START SERVER --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
