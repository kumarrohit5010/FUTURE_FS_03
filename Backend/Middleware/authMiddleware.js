const jwt = require("jsonwebtoken");
const User = require("../Models/User");

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Not authorized. Please login.",
    });
  }

  let decoded;
  try {
    const token = authHeader.split(" ")[1];
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }

  if (decoded.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required.",
    });
  }

  try {
    const userExists = await User.exists({ _id: decoded.id });

    if (!userExists) {
      return res.status(401).json({
        success: false,
        message: "Admin account no longer exists. Please sign in again.",
      });
    }

    req.user = decoded;
    return next();
  } catch (error) {
    console.error("Admin account verification failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to verify admin account.",
    });
  }
};

module.exports = protect;