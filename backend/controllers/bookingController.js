const Booking = require('../models/Booking');

const createBooking = async (req, res) => {
  try {
    const { hotelId, checkInDate, checkOutDate, guests, totalAmount } = req.body;
    
    const booking = await Booking.create({
      user: req.user._id,
      hotel: hotelId,
      checkInDate,
      checkOutDate,
      guests,
      totalAmount
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('hotel', 'name images city');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getUserBookings };
