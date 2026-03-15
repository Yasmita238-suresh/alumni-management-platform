import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-primary via-secondary to-cream text-text shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-text hover:text-primary-dark transition">
            Alumni Platform
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Link to={`/${user.role.toLowerCase()}-dashboard`} className="text-text hover:text-primary-dark font-semibold transition">
                  Dashboard
                </Link>
                <NotificationBell />
                <span className="text-sm text-text-light">({user.username})</span>
                <button
                  onClick={handleLogout}
                  className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent-dark transition shadow-md"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-text font-semibold">Login as:</span>
                  <Link 
                    to="/login?role=Student" 
                    className="px-3 py-1 bg-primary text-text rounded-lg hover:bg-primary-dark transition shadow-md font-semibold"
                  >
                    Student
                  </Link>
                  <Link 
                    to="/login?role=Alumni" 
                    className="px-3 py-1 bg-secondary text-text rounded-lg hover:bg-secondary-dark transition shadow-md font-semibold"
                  >
                    Alumni
                  </Link>
                  <Link 
                    to="/login?role=Admin" 
                    className="px-3 py-1 bg-lavender text-text rounded-lg hover:bg-lavender-dark transition shadow-md font-semibold"
                  >
                    Admin
                  </Link>
                </div>
                <span className="text-text-light">|</span>
                <Link to="/register" className="bg-peach text-text px-4 py-2 rounded-lg hover:opacity-90 transition shadow-md font-semibold">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            {user ? (
              <>
                <Link
                  to={`/${user.role.toLowerCase()}-dashboard`}
                  className="block py-2 hover:text-gray-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left py-2 hover:text-gray-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <div className="py-2">
                  <p className="text-sm mb-2">Login as:</p>
                  <Link
                    to="/login?role=Student"
                    className="block py-2 pl-4 hover:bg-blue-600 rounded"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Student
                  </Link>
                  <Link
                    to="/login?role=Alumni"
                    className="block py-2 pl-4 hover:bg-green-600 rounded"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Alumni
                  </Link>
                  <Link
                    to="/login?role=Admin"
                    className="block py-2 pl-4 hover:bg-purple-600 rounded"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin
                  </Link>
                </div>
                <Link
                  to="/register"
                  className="block py-2 hover:text-gray-200 border-t border-blue-400 mt-2 pt-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
