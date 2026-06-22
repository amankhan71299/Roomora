const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  city: { type: String, required: true },
  address: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  amenities: [{ type: String }],
  images: [{
    url: { type: String, required: true },
    public_id: { type: String, required: true }
  }],
}, { timestamps: true });

module.exports = mongoose.model('Hotel', hotelSchema);
