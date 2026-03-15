import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Toast from './Toast';

const IncomingRequestsList = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get('/api/connections?status=pending');
      setRequests(response.data.connections);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (id) => {
    try {
      await axios.put(`/api/connections/${id}/accept`);
      setRequests(requests.filter(req => req.id !== id));
      showToast('Connection request accepted!', 'success');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to accept request', 'error');
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`/api/connections/${id}/reject`);
      setRequests(requests.filter(req => req.id !== id));
      showToast('Connection request rejected', 'info');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to reject request', 'error');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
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
      <h2 className="text-xl font-bold mb-4">Pending Connection Requests</h2>

      {requests.length === 0 ? (
        <p className="text-gray-600 text-center py-8">
          No pending connection requests
        </p>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <div key={request.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg">{request.studentName}</h3>
                  <p className="text-gray-600">Student</p>
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(request.createdAt).toLocaleDateString()}
                </span>
              </div>

              {request.message && (
                <div className="bg-gray-50 p-3 rounded mb-3">
                  <p className="text-gray-700">{request.message}</p>
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={() => handleAccept(request.id)}
                  className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleReject(request.id)}
                  className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </>
  );
};

export default IncomingRequestsList;
