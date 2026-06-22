import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User, Building } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center text-2xl font-bold text-primary">
              <Building className="h-8 w-8 mr-2" />
              Roomora
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/hotels" className="text-gray-700 hover:text-primary px-3 py-2 rounded-md font-medium transition-colors">Hotels</Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-gray-700 hover:text-primary px-3 py-2 rounded-md font-medium transition-colors">Dashboard</Link>
                )}
                {user.role === 'user' && (
                  <Link to="/my-bookings" className="text-gray-700 hover:text-primary px-3 py-2 rounded-md font-medium transition-colors">My Bookings</Link>
                )}
                <div className="flex items-center text-gray-700 px-3 py-2 font-medium">
                  <User className="h-5 w-5 mr-1 text-primary" />
                  {user.name}
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center text-red-600 hover:text-red-800 px-3 py-2 rounded-md font-medium transition-colors"
                >
                  <LogOut className="h-5 w-5 mr-1" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-primary px-3 py-2 rounded-md font-medium transition-colors">Login</Link>
                <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-md font-medium hover:bg-blue-600 shadow hover:shadow-lg transition-all">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
