import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const EventDetailsPage = () => {
  const { eventId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    company: '',
    designation: '',
    graduationYear: '',
    specialRequirements: ''
  });

  useEffect(() => {
    fetchEvent();
  }, [eventId]);

  const fetchEvent = async () => {
    try {
      const response = await axios.get(`/api/events/${eventId}`);
      setEvent(response.data.event);
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmitRegistration = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post('/api/event-registrations', {
        eventId: event._id,
        ...formData
      });

      alert('Successfully registered for the event!');
      setShowRegistrationForm(false);
      fetchEvent(); // Refresh event data
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to register for event');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading event details...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Event not found</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const isPastEvent = new Date(event.date) < new Date();
  const isRegistrationClosed = new Date(event.registrationDeadline) < new Date();
  const isFull = event.spotsLeft === 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="mb-4 text-primary hover:underline"
          >
            ← Back to Events
          </button>

          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center gap-2 mb-4">
              <h1 className="text-3xl font-bold">{event.title}</h1>
              {event.isRegistered && (
                <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full font-semibold">
                  ✓ Registered
                </span>
              )}
            </div>

            <div className="flex gap-2 mb-6">
              <span className="px-3 py-1 bg-secondary text-text rounded-full text-sm font-semibold">
                {event.eventType}
              </span>
              <span className="px-3 py-1 bg-lavender text-text rounded-full text-sm font-semibold">
                {event.mode}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="font-semibold">Date:</span>
                  {new Date(event.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-semibold">Time:</span>
                  {event.time}
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-semibold">Duration:</span>
                  {event.duration}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-semibold">Location:</span>
                  {event.location}
                </div>
                {event.meetingLink && (
                  <div className="flex items-center gap-2 text-gray-700">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <span className="font-semibold">Meeting Link:</span>
                    <a href={event.meetingLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      Join Here
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="font-semibold">Register by:</span>
                  {new Date(event.registrationDeadline).toLocaleDateString()}
                </div>
              </div>
            </div>

            {event.maxAttendees && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 text-gray-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="font-semibold">Registrations:</span>
                  {event.totalRegistrations} / {event.maxAttendees}
                  {event.spotsLeft > 0 && (
                    <span className="text-orange-600">({event.spotsLeft} spots left)</span>
                  )}
                  {isFull && <span className="text-red-600">(Event Full)</span>}
                </div>
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-lg font-bold mb-2">About This Event</h3>
              <p className="text-gray-700 whitespace-pre-line">{event.description}</p>
            </div>

            {event.agenda && (
              <div className="mb-6">
                <h3 className="text-lg font-bold mb-2">Agenda</h3>
                <p className="text-gray-700 whitespace-pre-line">{event.agenda}</p>
              </div>
            )}

            {event.speakers && event.speakers.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-bold mb-2">Speakers</h3>
                <div className="space-y-3">
                  {event.speakers.map((speaker, index) => (
                    <div key={index} className="border-l-4 border-primary pl-4">
                      <p className="font-semibold">{speaker.name}</p>
                      <p className="text-sm text-gray-600">{speaker.designation}</p>
                      {speaker.topic && <p className="text-sm text-gray-700 mt-1">Topic: {speaker.topic}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!event.isRegistered && !showRegistrationForm && !isPastEvent && !isRegistrationClosed && !isFull && (
              <button
                onClick={() => setShowRegistrationForm(true)}
                className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary-dark font-semibold"
              >
                Register Now
              </button>
            )}

            {isPastEvent && (
              <div className="bg-gray-100 p-4 rounded-lg text-gray-600">
                This event has already taken place.
              </div>
            )}

            {isRegistrationClosed && !isPastEvent && (
              <div className="bg-orange-100 p-4 rounded-lg text-orange-700">
                Registration deadline has passed.
              </div>
            )}

            {isFull && !event.isRegistered && (
              <div className="bg-red-100 p-4 rounded-lg text-red-700">
                This event is full. No more registrations are being accepted.
              </div>
            )}

            {showRegistrationForm && (
              <div className="mt-6 border-t pt-6">
                <h3 className="text-xl font-bold mb-4">Event Registration Form</h3>
                <form onSubmit={handleSubmitRegistration}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your contact number"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Company/Organization
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Current company"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Designation
                      </label>
                      <input
                        type="text"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your job title"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Graduation Year
                      </label>
                      <input
                        type="text"
                        name="graduationYear"
                        value={formData.graduationYear}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="e.g., 2020"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-gray-700 font-semibold mb-2">
                      Special Requirements (Optional)
                    </label>
                    <textarea
                      name="specialRequirements"
                      value={formData.specialRequirements}
                      onChange={handleChange}
                      rows="3"
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Any dietary restrictions, accessibility needs, or other requirements..."
                    />
                  </div>

                  <div className="flex gap-4 mt-6">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark disabled:bg-gray-400"
                    >
                      {submitting ? 'Submitting...' : 'Submit Registration'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowRegistrationForm(false)}
                      className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsPage;
