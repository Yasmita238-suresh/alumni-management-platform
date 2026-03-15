import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Toast from './Toast';

const AdminEventManagement = () => {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showRegistrations, setShowRegistrations] = useState(false);
  const [registrations, setRegistrations] = useState([]);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const authHeader = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    eventType: 'Webinar',
    date: '',
    time: '',
    duration: '',
    location: '',
    mode: 'Online',
    meetingLink: '',
    maxAttendees: '',
    registrationDeadline: '',
    agenda: '',
    speakers: []
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('/api/events/admin/my-events', authHeader());
      setEvents(response.data.events);
    } catch (error) {
      console.error('Error fetching events:', error);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/events', formData, authHeader());
      showToast('Event created successfully! Notifications sent to all alumni.', 'success');
      setShowForm(false);
      fetchEvents();
      resetForm();
    } catch (error) {
      console.error('Event creation error:', error);
      showToast(error.response?.data?.message || 'Failed to create event', 'error');
    }
  };

  const handleDelete = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event? All registrations will be removed.')) {
      try {
        await axios.delete(`/api/events/${eventId}`, authHeader());
        showToast('Event deleted successfully', 'success');
        fetchEvents();
      } catch (error) {
        showToast('Failed to delete event', 'error');
      }
    }
  };

  const viewRegistrations = async (event) => {
    try {
      const response = await axios.get(`/api/events/${event._id}/registrations`, authHeader());
      setRegistrations(response.data.registrations);
      setSelectedEvent(event);
      setShowRegistrations(true);
    } catch (error) {
      showToast('Failed to fetch registrations', 'error');
    }
  };

  const exportRegistrations = () => {
    const csv = [
      ['Name', 'Email', 'Role', 'Phone', 'Company', 'Designation', 'Graduation Year', 'Status', 'Registered At'],
      ...registrations.map(reg => [
        reg.userName,
        reg.userEmail,
        reg.userRole,
        reg.phone || '',
        reg.company || '',
        reg.designation || '',
        reg.graduationYear || '',
        reg.status,
        new Date(reg.registeredAt).toLocaleString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedEvent.title}_registrations.csv`;
    a.click();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      eventType: 'Webinar',
      date: '',
      time: '',
      duration: '',
      location: '',
      mode: 'Online',
      meetingLink: '',
      maxAttendees: '',
      registrationDeadline: '',
      agenda: '',
      speakers: []
    });
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (showRegistrations) {
    return (
      <>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
        
        <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold">Event Registrations</h2>
            <p className="text-gray-600">{selectedEvent.title}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={exportRegistrations}
              className="bg-secondary text-text px-4 py-2 rounded hover:bg-secondary-dark"
            >
              Export CSV
            </button>
            <button
              onClick={() => setShowRegistrations(false)}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
            >
              Back
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registered</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {registrations.map((reg) => (
                <tr key={reg._id}>
                  <td className="px-6 py-4 whitespace-nowrap">{reg.userName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{reg.userEmail}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full bg-primary text-white">
                      {reg.userRole}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{reg.phone || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{reg.company || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      reg.status === 'Registered' ? 'bg-green-100 text-green-700' :
                      reg.status === 'Attended' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {reg.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(reg.registeredAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {registrations.length === 0 && (
          <p className="text-center text-gray-600 py-8">No registrations yet</p>
        )}
      </div>
      </>
    );
  }

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      
      <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Event Management</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
        >
          {showForm ? 'Cancel' : 'Create New Event'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 border p-4 rounded bg-gray-50">
          <h3 className="text-lg font-bold mb-4">Create New Event</h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Event Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Event Type *</label>
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="Reunion">Reunion</option>
                <option value="Webinar">Webinar</option>
                <option value="Workshop">Workshop</option>
                <option value="Conference">Conference</option>
                <option value="Networking">Networking</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Time *</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Duration *</label>
              <input
                type="text"
                name="duration"
                placeholder="e.g., 2 hours"
                value={formData.duration}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Mode *</label>
              <select
                name="mode"
                value={formData.mode}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Location *</label>
              <input
                type="text"
                name="location"
                placeholder="Venue or Platform"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Meeting Link (Optional)</label>
              <input
                type="url"
                name="meetingLink"
                placeholder="https://..."
                value={formData.meetingLink}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Max Attendees (Optional)</label>
              <input
                type="number"
                name="maxAttendees"
                placeholder="Leave empty for unlimited"
                value={formData.maxAttendees}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-1">Registration Deadline *</label>
              <input
                type="date"
                name="registrationDeadline"
                value={formData.registrationDeadline}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          </div>
          
          <div className="mt-4">
            <label className="block text-sm font-semibold mb-1">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
              rows="4"
              required
            />
          </div>
          
          <div className="mt-4">
            <label className="block text-sm font-semibold mb-1">Agenda (Optional)</label>
            <textarea
              name="agenda"
              value={formData.agenda}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
              rows="4"
              placeholder="Event schedule and topics..."
            />
          </div>
          
          <button
            type="submit"
            className="mt-4 bg-primary text-white px-6 py-2 rounded hover:bg-primary-dark"
          >
            Create Event
          </button>
        </form>
      )}

      <div className="space-y-4">
        {events.length === 0 ? (
          <p className="text-gray-600 text-center py-8">
            No events created yet. Click "Create New Event" to get started!
          </p>
        ) : (
          events.map((event) => (
            <div key={event._id} className="border rounded-lg p-4 hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-primary">{event.title}</h3>
                  <div className="flex gap-2 mt-2">
                    <span className="px-3 py-1 bg-secondary text-text rounded-full text-sm">
                      {event.eventType}
                    </span>
                    <span className="px-3 py-1 bg-lavender text-text rounded-full text-sm">
                      {event.mode}
                    </span>
                  </div>
                  <div className="flex gap-4 mt-2 text-sm text-gray-600">
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                    <span>{event.time}</span>
                    <span>{event.location}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Registrations: {event.totalRegistrations}
                    {event.maxAttendees && ` / ${event.maxAttendees}`}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => viewRegistrations(event)}
                    className="text-primary hover:underline text-sm"
                  >
                    View Registrations
                  </button>
                  <button
                    onClick={() => navigate(`/event/${event._id}`)}
                    className="text-primary hover:underline text-sm"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleDelete(event._id)}
                    className="text-red-600 hover:underline text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      </div>
    </>
  );
};

export default AdminEventManagement;
