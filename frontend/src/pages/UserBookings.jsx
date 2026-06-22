import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { format } from 'date-fns';

const UserBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings');
        setBookings(res.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };
    fetchBookings();
  }, []);

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Bookings</h1>
        
        {bookings.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow text-center text-gray-500">
            You have no upcoming bookings.
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings.map(booking => (
              <div key={booking._id} className="bg-white p-6 rounded-xl shadow-md border flex flex-col md:flex-row gap-6 items-center hover:shadow-lg transition">
                <img 
                  src={booking.hotel?.images?.[0]?.url || 'https://via.placeholder.com/150'} 
                  alt={booking.hotel?.name} 
                  className="w-full md:w-48 h-32 object-cover rounded-lg"
                />
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{booking.hotel?.name}</h3>
                  <p className="text-gray-500 mb-4">{booking.hotel?.city}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm bg-gray-50 p-4 rounded-lg">
                    <div>
                      <p className="text-gray-500 mb-1">Check-in</p>
                      <p className="font-semibold">{format(new Date(booking.checkInDate), 'MMM dd, yyyy')}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Check-out</p>
                      <p className="font-semibold">{format(new Date(booking.checkOutDate), 'MMM dd, yyyy')}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Guests</p>
                      <p className="font-semibold">{booking.guests}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Total</p>
                      <p className="font-bold text-primary">₹{booking.totalAmount}</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-medium text-sm whitespace-nowrap">
                  Confirmed
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserBookings;
