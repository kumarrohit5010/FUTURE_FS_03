const express = require("express");
const router = express.Router();
const protect = require("../Middleware/authMiddleware");

const {
  setupAdmin,
  loginAdmin,
  deleteAdmin
} = require("../Controllers/authController");

router.post("/setup", setupAdmin);
router.post("/login", loginAdmin);
router.delete("/admin", protect, deleteAdmin);

module.exports = router;