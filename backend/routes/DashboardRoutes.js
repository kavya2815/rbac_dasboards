const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const dashboardController = require("../controllers/dashboardController");

/* ================= ADMIN ================= */
router.get(
  "/admin",
  protect,
  dashboardController.getAdminDashboard
);

/* ================= MANAGER ================= */
router.get(
  "/manager",
  protect,
  dashboardController.getManagerDashboard
);

/* ================= INSTRUCTOR ================= */
router.get(
  "/instructor",
  protect,
  dashboardController.getInstructorDashboard
);

/* ================= STUDENT ================= */
router.get(
  "/student",
  protect,
  dashboardController.getStudentDashboard
);

module.exports = router;