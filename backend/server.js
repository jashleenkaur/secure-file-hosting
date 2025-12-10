// backend/server.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

// load env variables
dotenv.config();

// DB connection
const connectDB = require("./src/config/db");

// routes
const authRoutes = require("./src/routes/authRoutes");
const fileRoutes = require("./src/routes/fileRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// connect to database
connectDB();

// use routes
app.use("/api/auth", authRoutes);   // <-- REGISTER & LOGIN ENDPOINTS
app.use("/api/files", fileRoutes);  // <-- FILE UPLOAD/DELETE/LIST ENDPOINTS

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
