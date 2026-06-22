import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Plus, Trash2, X } from 'lucide-react';

const AdminDashboard = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '', description: '', city: '', address: '', pricePerNight: '', amenities: ''
  });
  const [images, setImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const fetchHotels = async () => {
    try {
      const res = await api.get('/hotels');
      setHotels(res.data);
    } catch (error) {
      toast.error('Failed to load hotels');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this hotel?')) {
      try {
        await api.delete(`/hotels/${id}`);
        toast.success('Hotel deleted successfully');
        fetchHotels();
      } catch (error) {
        toast.error('Failed to delete hotel');
      }
    }
  };

  const handleFileChange = (e) => {
    setImages(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length < 5 || images.length > 10) {
      toast.error('Please upload between 5 and 10 images');
      return;
    }

    setSubmitting(true);
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    for (let i = 0; i < images.length; i++) {
      data.append('images', images[i]);
    }

    try {
      await api.post('/hotels', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Hotel created successfully');
      setIsModalOpen(false);
      setFormData({ name: '', description: '', city: '', address: '', pricePerNight: '', amenities: '' });
      setImages([]);
      fetchHotels();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create hotel');
    }
    setSubmitting(false);
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Hotel Management</h1>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-white px-4 py-2 rounded-md font-medium hover:bg-blue-600 transition flex items-center shadow"
          >
            <Plus className="h-5 w-5 mr-1" /> Add Hotel
          </button>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hotel</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price/Night</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {hotels.map(hotel => (
                <tr key={hotel._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <img className="h-10 w-10 rounded object-cover" src={hotel.images[0]?.url} alt="" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{hotel.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{hotel.city}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ₹{hotel.pricePerNight}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleDelete(hotel._id)} className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded ml-2 transition">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Add Hotel Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden relative my-8">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold">Add New Hotel</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-800">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hotel Name</label>
                  <input required type="text" className="w-full border rounded-md py-2 px-3 focus:ring-primary focus:border-primary" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input required type="text" className="w-full border rounded-md py-2 px-3 focus:ring-primary focus:border-primary" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input required type="text" className="w-full border rounded-md py-2 px-3 focus:ring-primary focus:border-primary" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea required rows="3" className="w-full border rounded-md py-2 px-3 focus:ring-primary focus:border-primary" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price Per Night (₹)</label>
                  <input required type="number" className="w-full border rounded-md py-2 px-3 focus:ring-primary focus:border-primary" value={formData.pricePerNight} onChange={e => setFormData({...formData, pricePerNight: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Amenities (comma separated)</label>
                  <input required type="text" placeholder="WiFi, Pool, Spa" className="w-full border rounded-md py-2 px-3 focus:ring-primary focus:border-primary" value={formData.amenities} onChange={e => setFormData({...formData, amenities: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Images (Min 5, Max 10)</label>
                <input required type="file" multiple accept="image/*" onChange={handleFileChange} className="w-full border rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
                <p className="text-xs text-gray-500 mt-1">{images.length} files selected</p>
              </div>

              <div className="pt-4 border-t mt-6 flex justify-end">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 border rounded-md mr-3 hover:bg-gray-50 transition">Cancel</button>
                <button type="submit" disabled={submitting} className="bg-primary text-white px-6 py-2 rounded-md font-medium disabled:opacity-50 hover:bg-blue-600 transition">
                  {submitting ? 'Uploading...' : 'Create Hotel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
