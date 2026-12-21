const Reservation = require("../Models/Reservation");

// Customer creates reservation
exports.createReservation = async (req, res) => {
  try {
    const {
      customerName,
      email,
      phone,
      date,
      time,
      guests,
      message
    } = req.body;

    if (
      !customerName ||
      !email ||
      !phone ||
      !date ||
      !time ||
      !guests
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    const bookingDate = new Date(date);

    if (
      Number.isNaN(bookingDate.getTime()) ||
      bookingDate < new Date(new Date().setHours(0, 0, 0, 0))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid future date."
      });
    }

    const reservation = await Reservation.create({
      customerName,
      email,
      phone,
      date: bookingDate,
      time,
      guests,
      message
    });

    res.status(201).json({
      success: true,
      message: "Reservation submitted successfully!",
      reservation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin views reservations
exports.getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      reservations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin updates reservation status
exports.updateReservation = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Confirmed", "Cancelled"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation status."
      });
    }

    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found."
      });
    }

    res.json({ success: true, reservation });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};