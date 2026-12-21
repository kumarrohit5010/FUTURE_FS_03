const Menu = require("../Models/Menu");

// Get all menu items
exports.getMenu = async (req, res) => {
  try {
    const menu = await Menu.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: menu.length,
      menu
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get featured menu
exports.getFeaturedMenu = async (req, res) => {
  try {
    const menu = await Menu.find({
      isFeatured: true,
      isAvailable: true
    }).limit(6);

    res.json({ success: true, menu });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Add menu item
exports.addMenu = async (req, res) => {
  try {
    const item = await Menu.create(req.body);

    res.status(201).json({
      success: true,
      message: "Menu item added.",
      item
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update menu item
exports.updateMenu = async (req, res) => {
  try {
    const item = await Menu.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found."
      });
    }

    res.json({ success: true, item });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete menu item
exports.deleteMenu = async (req, res) => {
  try {
    const item = await Menu.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found."
      });
    }

    res.json({
      success: true,
      message: "Menu item deleted."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};