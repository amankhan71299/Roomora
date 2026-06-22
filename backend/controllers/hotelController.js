const Hotel = require('../models/Hotel');
const cloudinary = require('../config/cloudinary');

const getHotels = async (req, res) => {
  try {
    const { city, name } = req.query;
    const filter = {};
    if (city) filter.city = { $regex: city, $options: 'i' };
    if (name) filter.name = { $regex: name, $options: 'i' };

    const hotels = await Hotel.find(filter).sort({ createdAt: -1 });
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (hotel) res.json(hotel);
    else res.status(404).json({ message: 'Hotel not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createHotel = async (req, res) => {
  try {
    const { name, description, city, address, pricePerNight, amenities } = req.body;
    const imageFiles = req.files;
    
    if (!imageFiles || imageFiles.length < 5 || imageFiles.length > 10) {
      return res.status(400).json({ message: 'Please upload between 5 and 10 images' });
    }

    const images = imageFiles.map(file => ({
      url: file.path,
      public_id: file.filename
    }));

    const hotel = await Hotel.create({
      name, description, city, address, pricePerNight,
      amenities: typeof amenities === 'string' ? amenities.split(',') : amenities,
      images
    });

    res.status(201).json(hotel);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });

    Object.assign(hotel, req.body);
    if (req.body.amenities && typeof req.body.amenities === 'string') {
        hotel.amenities = req.body.amenities.split(',');
    }

    const updatedHotel = await hotel.save();
    res.json(updatedHotel);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });

    for (const image of hotel.images) {
      if (image.public_id && !image.public_id.startsWith('sample_')) {
         await cloudinary.uploader.destroy(image.public_id);
      }
    }

    await hotel.deleteOne();
    res.json({ message: 'Hotel removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getHotels, getHotelById, createHotel, updateHotel, deleteHotel };
