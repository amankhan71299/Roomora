import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { MapPin, Search } from 'lucide-react';

const HotelList = () => {
  const [searchParams] = useSearchParams();
  const initialCity = searchParams.get('city') || '';
  const initialName = searchParams.get('name') || '';

  const [hotels, setHotels] = useState([]);
  const [city, setCity] = useState(initialCity);
  const [name, setName] = useState(initialName);
  const [loading, setLoading] = useState(true);

  const fetchHotels = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/hotels?city=${city}&name=${name}`);
      setHotels(res.data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchHotels();
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search Bar */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input 
                type="text" 
                placeholder="E.g. Mumbai" 
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Hotel Name</label>
              <input 
                type="text" 
                placeholder="Search by name" 
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className="w-full md:w-auto bg-primary text-white px-8 py-2 rounded-md font-bold hover:bg-blue-600 transition flex items-center justify-center">
                <Search className="mr-2 h-5 w-5" /> Filter
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-20 text-xl text-gray-500">Loading hotels...</div>
        ) : hotels.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No hotels found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hotels.map(hotel => (
              <Link to={`/hotels/${hotel._id}`} key={hotel._id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition group flex flex-col">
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
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{hotel.name}</h3>
                    <div className="flex items-center text-gray-500 mb-4">
                      <MapPin className="h-4 w-4 mr-1" />
                      {hotel.city} - {hotel.address}
                    </div>
                    <p className="text-gray-600 line-clamp-2 mb-4">{hotel.description}</p>
                  </div>
                  <button className="w-full py-2 border border-primary text-primary rounded hover:bg-primary hover:text-white transition font-medium">
                    View Details
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HotelList;
