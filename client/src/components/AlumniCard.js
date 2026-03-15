import React, { useState } from 'react';
import axios from 'axios';
import Toast from './Toast';

const AlumniCard = ({ profile }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleSendRequest = async () => {
    try {
      await axios.post('/api/connections', {
        alumniId: profile.userId,
        message
      });
      setRequestSent(true);
      showToast('Connection request sent successfully!', 'success');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to send request', 'error');
    }
  };

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {profile.username.charAt(0).toUpperCase()}
          </div>
          <div className="ml-4">
            <h3 className="text-xl font-bold">{profile.username}</h3>
            <p className="text-gray-600">{profile.jobTitle}</p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <p className="text-gray-700">
            <span className="font-semibold">Company:</span> {profile.company}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Department:</span> {profile.department}
          </p>
        </div>

        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-primary hover:underline mb-4"
        >
          {showDetails ? 'Hide Details' : 'View Full Profile'}
        </button>

        {showDetails && (
          <div className="border-t pt-4 mb-4">
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Experience:</span> {profile.experience}
            </p>
            <p className="text-gray-700 mb-4">
              <span className="font-semibold">Career Journey:</span> {profile.careerJourney}
            </p>

            {!requestSent && (
              <div>
                <textarea
                  placeholder="Optional message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  rows="3"
                />
                <button
                  onClick={handleSendRequest}
                  className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Send Connection Request
                </button>
              </div>
            )}

            {requestSent && (
              <div className="bg-green-100 text-green-700 px-4 py-2 rounded">
                Request sent!
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default AlumniCard;
