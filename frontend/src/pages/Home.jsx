import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Search, MapPin, Star } from 'lucide-react';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [city, setCity] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/hotels');
        setFeatured(res.data.slice(0, 3));
      } catch (error) {
        console.error(error);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      navigate(`/hotels?city=${city}`);
    } else {
      navigate('/hotels');
    }
  };

  return (
    <div className="bg-gray-50">
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1542314831-c6a4d1409e1c?w=1600&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Find Your Perfect Stay
          </h1>
          <p className="text-xl text-gray-200 mb-10">
            Discover luxury hotels, resorts, and premium accommodations worldwide.
          </p>
          
          <form onSubmit={handleSearch} className="bg-white p-4 rounded-lg shadow-xl flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
            <div className="flex-1 flex items-center bg-gray-100 rounded-md px-4 py-3">
              <MapPin className="text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Where do you want to go? (e.g. Mumbai, Delhi)" 
                className="bg-transparent w-full focus:outline-none text-gray-800"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <button type="submit" className="bg-primary text-white px-8 py-3 rounded-md font-bold hover:bg-blue-600 transition flex items-center justify-center">
              <Search className="mr-2 h-5 w-5" /> Search
            </button>
          </form>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Destinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map(hotel => (
            <Link to={`/hotels/${hotel._id}`} key={hotel._id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition group">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={hotel.images[0]?.url} 
                  alt={hotel.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-bold text-primary shadow">
                  ₹{hotel.pricePerNight} / night
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{hotel.name}</h3>
                <div className="flex items-center text-gray-500 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  {hotel.city}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex text-yellow-400">
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                  </div>
                  <span className="text-primary font-medium">View Details &rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">Why Choose Roomora?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Premium Selection</h3>
              <p className="text-gray-600">We carefully curate our hotel selection to ensure the highest quality standards for our guests.</p>
            </div>
            <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Prime Locations</h3>
              <p className="text-gray-600">Our properties are situated in the best neighborhoods of major cities across the world.</p>
            </div>
            <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Best Prices</h3>
              <p className="text-gray-600">We guarantee the best rates for all our properties with transparent pricing.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
