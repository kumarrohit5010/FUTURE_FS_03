const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Coffee",
        "Tea",
        "Cold Drinks",
        "Breakfast",
        "Desserts",
        "Snacks"
      ]
    },

    image: {
      type: String,
      required: true
    },

    isAvailable: {
      type: Boolean,
      default: true
    },

    isFeatured: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Menu", menuSchema);