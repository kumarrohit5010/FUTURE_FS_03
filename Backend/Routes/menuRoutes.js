const express = require("express");
const router = express.Router();

const protect = require("../Middleware/authMiddleware");

const {
  getMenu,
  getFeaturedMenu,
  addMenu,
  updateMenu,
  deleteMenu
} = require("../Controllers/menuController");

router.get("/", getMenu);
router.get("/featured", getFeaturedMenu);

router.post("/", protect, addMenu);
router.put("/:id", protect, updateMenu);
router.delete("/:id", protect, deleteMenu);

module.exports = router;