import React, { useState } from 'react';
import AnalyticsOverview from '../components/AnalyticsOverview';
import UserManagementTable from '../components/UserManagementTable';
import AdminEventManagement from '../components/AdminEventManagement';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('analytics');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`pb-2 px-4 ${
              activeTab === 'analytics'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`pb-2 px-4 ${
              activeTab === 'users'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            User Management
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`pb-2 px-4 ${
              activeTab === 'events'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            Event Management
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'analytics' && <AnalyticsOverview />}
        {activeTab === 'users' && <UserManagementTable />}
        {activeTab === 'events' && <AdminEventManagement />}
      </div>
    </div>
  );
};

export default AdminDashboard;
