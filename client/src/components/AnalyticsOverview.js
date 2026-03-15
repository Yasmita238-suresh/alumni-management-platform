import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AnalyticsOverview = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('/api/analytics');
      setAnalytics(response.data.analytics);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading analytics...</div>;
  }

  if (!analytics) {
    return <div className="text-center py-8">Failed to load analytics</div>;
  }

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-600 text-sm mb-2">Total Users</h3>
          <p className="text-3xl font-bold text-primary">{analytics.totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-600 text-sm mb-2">Students</h3>
          <p className="text-3xl font-bold text-green-600">{analytics.studentCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-600 text-sm mb-2">Alumni</h3>
          <p className="text-3xl font-bold text-blue-600">{analytics.alumniCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-600 text-sm mb-2">Admins</h3>
          <p className="text-3xl font-bold text-purple-600">{analytics.adminCount}</p>
        </div>
      </div>

      {/* Engagement Metrics */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-600 text-sm mb-2">Active Connections</h3>
          <p className="text-3xl font-bold text-primary">{analytics.activeConnections}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-600 text-sm mb-2">Total Messages</h3>
          <p className="text-3xl font-bold text-primary">{analytics.totalMessages}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-600 text-sm mb-2">Connection Requests</h3>
          <p className="text-3xl font-bold text-primary">{analytics.totalConnectionRequests}</p>
        </div>
      </div>

      {/* User Growth */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4">User Growth (Last 30 Days)</h3>
        {analytics.userGrowth.length === 0 ? (
          <p className="text-gray-600">No growth data available</p>
        ) : (
          <div className="space-y-2">
            {analytics.userGrowth.map((item, index) => (
              <div key={index} className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-700">{item.date}</span>
                <span className="font-semibold">{item.count} new users</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Connection Trends */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4">Connection Trends (Last 30 Days)</h3>
        {analytics.connectionTrends.length === 0 ? (
          <p className="text-gray-600">No trend data available</p>
        ) : (
          <div className="space-y-2">
            {analytics.connectionTrends.map((item, index) => (
              <div key={index} className="border-b pb-2">
                <div className="font-semibold mb-1">{item.date}</div>
                <div className="flex space-x-4 text-sm">
                  <span className="text-green-600">Accepted: {item.accepted}</span>
                  <span className="text-yellow-600">Pending: {item.pending}</span>
                  <span className="text-red-600">Rejected: {item.rejected}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsOverview;
