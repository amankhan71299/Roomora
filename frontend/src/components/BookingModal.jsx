import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { differenceInDays } from 'date-fns';
import { X } from 'lucide-react';

const BookingModal = ({ hotel, isOpen, onClose }) => {
  const { user } = useContext(AuthContext);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);

  if (!isOpen) return null;

  const calculateTotal = () => {
    if (!checkIn || !checkOut) return 0;
    const days = differenceInDays(new Date(checkOut), new Date(checkIn));
    if (days <= 0) return 0;
    return days * hotel.pricePerNight;
  };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to book');
      return;
    }
    const days = differenceInDays(new Date(checkOut), new Date(checkIn));
    if (days <= 0) {
      toast.error('Checkout date must be after checkin date');
      return;
    }

    setLoading(true);
    try {
      await api.post('/bookings', {
        hotelId: hotel._id,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        guests,
        totalAmount: calculateTotal()
      });
      setBooked(true);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
          <X className="h-6 w-6" />
        </button>

        {booked ? (
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">✅</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Hotel Booked Successfully</h2>
            <p className="text-gray-600 mb-8">Your stay at {hotel.name} has been confirmed.</p>
            <button onClick={onClose} className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-600 transition w-full">
              Done
            </button>
          </div>
        ) : (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Book Your Stay</h2>
            <form onSubmit={handleBook} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check In</label>
                  <input type="date" required className="w-full border rounded-md py-2 px-3" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check Out</label>
                  <input type="date" required className="w-full border rounded-md py-2 px-3" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Number of Guests</label>
                <input type="number" min="1" max="10" required className="w-full border rounded-md py-2 px-3" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg mt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">₹{hotel.pricePerNight} x {calculateTotal() / hotel.pricePerNight || 0} nights</span>
                  <span className="font-medium">₹{calculateTotal()}</span>
                </div>
                <div className="flex justify-between border-t pt-2 font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">₹{calculateTotal()}</span>
                </div>
              </div>

              <button type="submit" disabled={loading} className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-blue-600 transition mt-6 disabled:opacity-50">
                {loading ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
