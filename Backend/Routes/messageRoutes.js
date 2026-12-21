const express = require("express");
const router = express.Router();

const protect = require("../Middleware/authMiddleware");

const {
  createMessage,
  getMessages,
  markMessageRead
} = require("../Controllers/messageController");

router.post("/", createMessage);
router.get("/", protect, getMessages);
router.patch("/:id/read", protect, markMessageRead);

module.exports = router;