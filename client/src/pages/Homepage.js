import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Homepage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Don't auto-redirect, let users see the homepage
  // They can click "Dashboard" in navbar to go to their dashboard

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-background to-primary">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary via-lavender to-accent text-text py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 text-text">Alumni Management Platform</h1>
          <p className="text-xl mb-8">
            Connecting students with alumni mentors for career guidance and professional growth
          </p>
          
          {user ? (
            <div className="space-x-4">
              <Link
                to={`/${user.role.toLowerCase()}-dashboard`}
                className="bg-white text-text px-8 py-3 rounded-lg font-semibold hover:bg-cream transition shadow-lg inline-block"
              >
                Go to Dashboard →
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <p className="text-lg mb-4 font-semibold text-text">Login as:</p>
                <div className="flex justify-center gap-4 flex-wrap">
                  <Link
                    to="/login?role=Student"
                    className="bg-primary text-text px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition shadow-lg inline-block"
                  >
                    Student
                  </Link>
                  <Link
                    to="/login?role=Alumni"
                    className="bg-secondary text-text px-6 py-3 rounded-lg font-semibold hover:bg-secondary-dark transition shadow-lg inline-block"
                  >
                    Alumni
                  </Link>
                  <Link
                    to="/login?role=Admin"
                    className="bg-lavender text-text px-6 py-3 rounded-lg font-semibold hover:bg-lavender-dark transition shadow-lg inline-block"
                  >
                    Admin
                  </Link>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  to="/register"
                  className="border-2 border-white bg-white bg-opacity-20 backdrop-blur-sm text-text px-8 py-3 rounded-lg font-semibold hover:bg-white hover:bg-opacity-30 transition shadow-lg inline-block"
                >
                  New User? Register Here
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-text">Platform Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Student Features */}
          <div className="bg-gradient-to-br from-primary to-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-bold mb-4 text-text">For Students</h3>
            <ul className="space-y-2 text-text-light">
              <li>• Search alumni by department and company</li>
              <li>• Send mentorship connection requests</li>
              <li>• Track request status</li>
              <li>• Real-time messaging with mentors</li>
              <li>• Access career guidance and advice</li>
              <li>• Browse jobs and internships</li>
            </ul>
          </div>

          {/* Alumni Features */}
          <div className="bg-gradient-to-br from-secondary to-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-bold mb-4 text-text">For Alumni</h3>
            <ul className="space-y-2 text-text-light">
              <li>• Create professional profile</li>
              <li>• Share career journey and experience</li>
              <li>• Review connection requests</li>
              <li>• Mentor students in your field</li>
              <li>• Post job opportunities</li>
              <li>• Give back to your institution</li>
            </ul>
          </div>

          {/* Admin Features */}
          <div className="bg-gradient-to-br from-lavender to-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-bold mb-4 text-text">For Administrators</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Manage all platform users</li>
              <li>• View engagement analytics</li>
              <li>• Monitor active connections</li>
              <li>• Track platform growth</li>
              <li>• Generate activity reports</li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Connect?</h2>
          <p className="text-xl text-gray-700 mb-8">
            Join our community of students and alumni today
          </p>
          <Link
            to="/register"
            className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 inline-block"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
