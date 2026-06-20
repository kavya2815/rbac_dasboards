const express = require("express");
const router = express.Router();

const UserController = require("../controllers/UserController");
const AuthMiddleware = require("../middleware/AuthMiddleware");
const RoleMiddleware = require("../middleware/RoleMiddleware");

// PROFILE (ALL LOGGED USERS)
router.get(
  "/profile",
  AuthMiddleware,
  UserController.getProfile
);

// ADMIN ONLY - GET ALL USERS
router.get(
  "/",
  AuthMiddleware,
  RoleMiddleware(1),
  UserController.getAllUsers
);

module.exports = router;