import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AcceptedConnectionsList = () => {
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAcceptedConnections();
  }, []);

  const fetchAcceptedConnections = async () => {
    try {
      const response = await axios.get('/api/connections?status=accepted');
      setConnections(response.data.connections);
    } catch (error) {
      console.error('Error fetching connections:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">My Connections</h2>
        
        {connections.length === 0 ? (
          <p className="text-gray-600 text-center py-8">
            No active connections yet. Accept connection requests to start mentoring!
          </p>
        ) : (
          <div className="grid gap-4">
            {connections.map((conn) => (
              <div
                key={conn.id}
                className="border rounded-lg p-4 flex items-center justify-between hover:bg-gray-50"
              >
                <div>
                  <h3 className="font-semibold">{conn.studentName}</h3>
                  <p className="text-sm text-gray-600">
                    Connected on {new Date(conn.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => navigate(`/messages/${conn.studentId}`)}
                  className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Message
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AcceptedConnectionsList;
