import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import { MapPin, Star, Check, Trash2 } from 'lucide-react';
import BookingModal from '../components/BookingModal';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

const HotelDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [hotel, setHotel] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(5);
  const [commentText, setCommentText] = useState('');

  const fetchData = async () => {
    try {
      const [hotelRes, reviewsRes, commentsRes] = await Promise.all([
        api.get(`/hotels/${id}`),
        api.get(`/hotels/${id}/reviews`),
        api.get(`/hotels/${id}/comments`)
      ]);
      setHotel(hotelRes.data);
      setReviews(reviewsRes.data);
      setComments(commentsRes.data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/hotels/${id}/reviews`, { rating, text: reviewText });
      toast.success('Review added');
      setReviewText('');
      fetchData();
    } catch (error) {
      toast.error('Failed to add review');
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/hotels/${id}/comments`, { text: commentText });
      toast.success('Comment added');
      setCommentText('');
      fetchData();
    } catch (error) {
      toast.error('Failed to add comment');
    }
  };

  const deleteReview = async (reviewId) => {
    try {
      await api.delete(`/hotels/${id}/reviews/${reviewId}`);
      toast.success('Review deleted');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete review');
    }
  };

  const deleteComment = async (commentId) => {
    try {
      await api.delete(`/hotels/${id}/comments/${commentId}`);
      toast.success('Comment deleted');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete comment');
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!hotel) return <div className="text-center py-20">Hotel not found</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{hotel.name}</h1>
            <div className="flex items-center text-gray-600">
              <MapPin className="h-5 w-5 mr-1 text-primary" />
              {hotel.address}, {hotel.city}
            </div>
          </div>
          <div className="mt-4 md:mt-0 text-right">
            <div className="text-3xl font-bold text-primary">₹{hotel.pricePerNight}</div>
            <div className="text-gray-500">per night</div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="mt-2 bg-primary text-white px-8 py-3 rounded-md font-bold hover:bg-blue-600 transition shadow-lg"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 h-auto md:h-[500px]">
          <div className="md:col-span-2 md:row-span-2">
            <img src={hotel.images[0]?.url} alt="Main" className="w-full h-64 md:h-full object-cover rounded-xl md:rounded-r-none md:rounded-l-xl shadow-sm" />
          </div>
          {hotel.images.slice(1, 5).map((img, idx) => (
            <div key={idx} className="hidden md:block">
              <img src={img.url} alt="Gallery" className={`w-full h-full object-cover shadow-sm ${idx === 1 ? 'rounded-tr-xl' : ''} ${idx === 3 ? 'rounded-br-xl' : ''}`} />
            </div>
          ))}
        </div>

        {/* Details & Amenities */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4 border-b pb-2">About this hotel</h2>
            <p className="text-gray-700 whitespace-pre-line text-lg leading-relaxed">{hotel.description}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border">
            <h3 className="text-xl font-bold mb-4">Amenities</h3>
            <ul className="space-y-3">
              {hotel.amenities.map((item, idx) => (
                <li key={idx} className="flex items-center text-gray-700 bg-gray-50 px-3 py-2 rounded">
                  <Check className="h-5 w-5 mr-3 text-green-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 border-b pb-2">Reviews</h2>
          
          {user && (
            <form onSubmit={handleReviewSubmit} className="bg-white p-6 rounded-xl shadow-sm mb-8 border">
              <h4 className="font-bold mb-4">Write a Review</h4>
              <div className="mb-4">
                <label className="block text-sm mb-1">Rating</label>
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="border rounded p-2 focus:ring-primary focus:border-primary">
                  {[5,4,3,2,1].map(num => <option key={num} value={num}>{num} Stars</option>)}
                </select>
              </div>
              <textarea
                required
                className="w-full border rounded-md p-3 mb-4 focus:ring-primary focus:border-primary"
                rows="3"
                placeholder="Share your experience..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              ></textarea>
              <button type="submit" className="bg-primary text-white px-6 py-2 rounded font-medium hover:bg-blue-600 transition">Submit Review</button>
            </form>
          )}

          <div className="space-y-4">
            {reviews.length === 0 ? <p className="text-gray-500">No reviews yet.</p> : reviews.map(review => (
              <div key={review._id} className="bg-white p-6 rounded-xl shadow-sm border flex justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-blue-100 text-primary rounded-full flex items-center justify-center font-bold mr-3">
                      {review.user?.name?.charAt(0)}
                    </div>
                    <span className="font-bold mr-3">{review.user?.name}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                    </div>
                  </div>
                  <p className="text-gray-700 mt-2">{review.text}</p>
                </div>
                {(user?.role === 'admin' || user?._id === review.user?._id) && (
                  <button onClick={() => deleteReview(review._id)} className="text-red-500 hover:bg-red-50 p-2 rounded transition h-fit">
                    <Trash2 className="h-5 w-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Comments Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6 border-b pb-2">Comments & Questions</h2>
          
          {user && (
            <form onSubmit={handleCommentSubmit} className="bg-white p-6 rounded-xl shadow-sm mb-8 border">
              <textarea
                required
                className="w-full border rounded-md p-3 mb-4 focus:ring-primary focus:border-primary"
                rows="2"
                placeholder="Ask a question or leave a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              ></textarea>
              <button type="submit" className="bg-gray-800 text-white px-6 py-2 rounded font-medium hover:bg-gray-700 transition">Post Comment</button>
            </form>
          )}

          <div className="space-y-4">
            {comments.length === 0 ? <p className="text-gray-500">No comments yet.</p> : comments.map(comment => (
              <div key={comment._id} className="bg-white p-5 rounded-xl shadow-sm border flex justify-between">
                <div>
                  <div className="font-bold mb-1 text-sm text-gray-500 flex items-center">
                    <div className="w-6 h-6 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center font-bold mr-2 text-xs">
                      {comment.user?.name?.charAt(0)}
                    </div>
                    {comment.user?.name}
                  </div>
                  <p className="text-gray-800 mt-1">{comment.text}</p>
                </div>
                {(user?.role === 'admin' || user?._id === comment.user?._id) && (
                  <button onClick={() => deleteComment(comment._id)} className="text-red-500 hover:bg-red-50 p-2 rounded transition h-fit">
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      <BookingModal hotel={hotel} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default HotelDetail;
