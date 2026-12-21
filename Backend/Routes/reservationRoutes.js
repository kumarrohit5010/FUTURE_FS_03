const express = require("express");
const router = express.Router();

const protect = require("../Middleware/authMiddleware");

const {
  createReservation,
  getReservations,
  updateReservation
} = require("../Controllers/reservationController");

router.post("/", createReservation);
router.get("/", protect, getReservations);
router.put("/:id", protect, updateReservation);

module.exports = router;