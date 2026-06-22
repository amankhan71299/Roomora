const User = require('../models/User');
const Hotel = require('../models/Hotel');

const seedData = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@hotelhub.com' });
    let adminId;
    if (!adminExists) {
      console.log('Seeding Admin User...');
      const adminUser = await User.create({
        name: 'Admin',
        email: 'admin@hotelhub.com',
        password: 'admin123',
        role: 'admin'
      });
      adminId = adminUser._id;
    } else {
      adminId = adminExists._id;
    }

    const hotelCount = await Hotel.countDocuments();
    if (hotelCount === 0) {
      console.log('Seeding 15 Hotels...');
      const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Pune', 'Goa', 'Jaipur'];
      
      const sampleHotels = [];
      for (let i = 1; i <= 15; i++) {
        const city = cities[i % cities.length];
        sampleHotels.push({
          name: `Luxury Hotel ${i}`,
          description: `A beautiful and luxurious stay in the heart of ${city}. Experience premium amenities and world-class service.`,
          city: city,
          address: `${i * 10} Main Street, ${city}`,
          pricePerNight: 1000 + (i * 500),
          amenities: ['Free WiFi', 'Pool', 'Spa', 'Gym', 'Restaurant'],
          images: [
            { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80', public_id: 'sample_id_1' },
            { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=80', public_id: 'sample_id_2' },
            { url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80', public_id: 'sample_id_3' },
            { url: 'https://images.unsplash.com/photo-1542314831-c6a4d1409e1c?w=500&q=80', public_id: 'sample_id_4' },
            { url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500&q=80', public_id: 'sample_id_5' }
          ]
        });
      }
      await Hotel.insertMany(sampleHotels);
      console.log('Hotels Seeded!');
    }
  } catch (error) {
    console.error('Error in Seeding:', error);
  }
};

module.exports = seedData;
