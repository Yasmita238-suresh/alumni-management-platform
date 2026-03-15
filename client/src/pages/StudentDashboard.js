import React, { useState } from 'react';
import AlumniSearch from '../components/AlumniSearch';
import ConnectionRequestList from '../components/ConnectionRequestList';
import JobList from '../components/JobList';
import CommunityFeed from '../components/CommunityFeed';
import EventList from '../components/EventList';
import MyEventRegistrations from '../components/MyEventRegistrations';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('search');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Student Dashboard</h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab('search')}
            className={`pb-2 px-4 ${
              activeTab === 'search'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            Search Alumni
          </button>
          <button
            onClick={() => setActiveTab('connections')}
            className={`pb-2 px-4 ${
              activeTab === 'connections'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            My Connections
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`pb-2 px-4 ${
              activeTab === 'jobs'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            Jobs & Internships
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`pb-2 px-4 ${
              activeTab === 'community'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            Community Feed
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'search' && <AlumniSearch />}
        {activeTab === 'connections' && <ConnectionRequestList />}
        {activeTab === 'jobs' && <JobList />}
        {activeTab === 'community' && <CommunityFeed />}
      </div>
    </div>
  );
};

export default StudentDashboard;
