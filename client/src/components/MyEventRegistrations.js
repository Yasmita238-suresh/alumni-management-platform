import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MyEventRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const response = await axios.get('/api/event-registrations/my-registrations');
      setRegistrations(response.data.registrations);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRegistration = async (registrationId, eventTitle) => {
    if (window.confirm(`Are you sure you want to cancel your registration for "${eventTitle}"?`)) {
      try {
        await axios.delete(`/api/event-registrations/${registrationId}`);
        alert('Registration cancelled successfully');
        fetchRegistrations();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to cancel registration');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading your registrations...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">My Event Registrations</h2>

      {registrations.length === 0 ? (
        <p className="text-gray-600 text-center py-8">
          You haven't registered for any events yet.
        </p>
      ) : (
        <div className="space-y-4">
          {registrations.map((reg) => (
            <div
              key={reg._id}
              className="border rounded-lg p-4 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-primary">{reg.event.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      reg.status === 'Registered' ? 'bg-green-100 text-green-700' :
                      reg.status === 'Attended' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {reg.status}
                    </span>
                  </div>
                  <div className="flex gap-2 mb-2">
                    <span className="px-3 py-1 bg-secondary text-text rounded-full text-sm">
                      {reg.event.eventType}
                    </span>
                    <span className="px-3 py-1 bg-lavender text-text rounded-full text-sm">
                      {reg.event.mode}
                    </span>
                  </div>
                  <div className="flex gap-4 mt-2 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {new Date(reg.event.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {reg.event.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {reg.event.location}
                    </span>
                  </div>
                  {reg.event.meetingLink && (
                    <div className="mt-2">
                      <a
                        href={reg.event.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline text-sm flex items-center gap-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        Join Meeting
                      </a>
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    Registered on: {new Date(reg.registeredAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => navigate(`/event/${reg.event._id}`)}
                    className="text-primary hover:underline text-sm"
                  >
                    View Details
                  </button>
                  {reg.status === 'Registered' && new Date(reg.event.date) > new Date() && (
                    <button
                      onClick={() => handleCancelRegistration(reg._id, reg.event.title)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Cancel Registration
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEventRegistrations;
