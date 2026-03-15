import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ProfileEditor = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    jobTitle: '',
    company: '',
    department: '',
    experience: '',
    careerJourney: '',
    profileImage: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/profiles');
      const userProfile = response.data.profiles.find(p => p.userId === user.id);
      if (userProfile) {
        setProfile(userProfile);
        setIsEdit(true);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      if (isEdit) {
        await axios.put(`/api/profiles/${profile.id}`, profile);
      } else {
        await axios.post('/api/profiles', profile);
        setIsEdit(true);
      }
      setMessage('Profile saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  const requiredFields = ['jobTitle', 'company', 'department', 'experience', 'careerJourney'];
  const missingFields = requiredFields.filter(field => !profile[field]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-4">Professional Profile</h2>

      {missingFields.length > 0 && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
          Please complete all required fields: {missingFields.join(', ')}
        </div>
      )}

      {message && (
        <div className={`px-4 py-3 rounded mb-4 ${
          message.includes('success') 
            ? 'bg-green-100 border border-green-400 text-green-700'
            : 'bg-red-100 border border-red-400 text-red-700'
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-2">Job Title *</label>
          <input
            type="text"
            name="jobTitle"
            value={profile.jobTitle}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Company *</label>
          <input
            type="text"
            name="company"
            value={profile.company}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Department *</label>
          <input
            type="text"
            name="department"
            value={profile.department}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Experience *</label>
          <textarea
            name="experience"
            value={profile.experience}
            onChange={handleChange}
            required
            rows="3"
            maxLength="500"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-sm text-gray-500 mt-1">Max 500 characters</p>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Career Journey *</label>
          <textarea
            name="careerJourney"
            value={profile.careerJourney}
            onChange={handleChange}
            required
            rows="5"
            maxLength="2000"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-sm text-gray-500 mt-1">Max 2000 characters</p>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Profile Image URL (optional)</label>
          <input
            type="text"
            name="profileImage"
            value={profile.profileImage}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
        >
          {saving ? 'Saving...' : isEdit ? 'Update Profile' : 'Create Profile'}
        </button>
      </form>
    </div>
  );
};

export default ProfileEditor;
