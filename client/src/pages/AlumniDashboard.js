import React, { useState } from 'react';
import ProfileEditor from '../components/ProfileEditor';
import IncomingRequestsList from '../components/IncomingRequestsList';
import AcceptedConnectionsList from '../components/AcceptedConnectionsList';
import AlumniJobManagement from '../components/AlumniJobManagement';
import CommunityFeed from '../components/CommunityFeed';
import EventList from '../components/EventList';
import MyEventRegistrations from '../components/MyEventRegistrations';

const AlumniDashboard = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Alumni Dashboard</h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-2 px-4 ${
              activeTab === 'profile'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            My Profile
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`pb-2 px-4 ${
              activeTab === 'requests'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            Connection Requests
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`pb-2 px-4 ${
              activeTab === 'messages'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            Messages
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`pb-2 px-4 ${
              activeTab === 'jobs'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            Job Portal
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`pb-2 px-4 ${
              activeTab === 'events'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            Events
          </button>
          <button
            onClick={() => setActiveTab('myEvents')}
            className={`pb-2 px-4 ${
              activeTab === 'myEvents'
                ? 'border-b-2 border-primary text-primary font-semibold'
                : 'text-gray-600'
            }`}
          >
            My Registrations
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
        {activeTab === 'profile' && <ProfileEditor />}
        {activeTab === 'requests' && <IncomingRequestsList />}
        {activeTab === 'messages' && <AcceptedConnectionsList />}
        {activeTab === 'jobs' && <AlumniJobManagement />}
        {activeTab === 'events' && <EventList />}
        {activeTab === 'myEvents' && <MyEventRegistrations />}
        {activeTab === 'community' && <CommunityFeed />}
      </div>
    </div>
  );
};

export default AlumniDashboard;
