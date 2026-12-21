const Message = require("../Models/Message");

// Customer sends message
exports.createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required."
      });
    }

    const newMessage = await Message.create({
      name,
      email,
      subject,
      message
    });

    res.status(201).json({
      success: true,
      message: "Your message has been submitted.",
      data: newMessage
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin views messages
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({
      createdAt: -1
    });

    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin marks a message as read
exports.markMessageRead = async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found."
      });
    }

    res.json({ success: true, message });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};