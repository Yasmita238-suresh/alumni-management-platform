import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Homepage from './pages/Homepage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import AlumniDashboard from './pages/AlumniDashboard';
import AdminDashboard from './pages/AdminDashboard';
import MessagingPage from './pages/MessagingPage';
import JobDetailsPage from './pages/JobDetailsPage';
import EventDetailsPage from './pages/EventDetailsPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            <Route
              path="/student-dashboard"
              element={
                <PrivateRoute allowedRoles={['Student']}>
                  <StudentDashboard />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/alumni-dashboard"
              element={
                <PrivateRoute allowedRoles={['Alumni']}>
                  <AlumniDashboard />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/admin-dashboard"
              element={
                <PrivateRoute allowedRoles={['Admin']}>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/messages/:userId"
              element={
                <PrivateRoute allowedRoles={['Student', 'Alumni']}>
                  <MessagingPage />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/job/:jobId"
              element={
                <PrivateRoute allowedRoles={['Student', 'Alumni']}>
                  <JobDetailsPage />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/event/:eventId"
              element={
                <PrivateRoute allowedRoles={['Student', 'Alumni', 'Admin']}>
                  <EventDetailsPage />
                </PrivateRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
