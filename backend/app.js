const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// =======================
// ROUTES (IMPORTANT FIX)
// =======================

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);

// =======================
// TEST ROUTE
// =======================

app.get("/", (req, res) => {
  res.send("RBAC API Running");
});

module.exports = app;