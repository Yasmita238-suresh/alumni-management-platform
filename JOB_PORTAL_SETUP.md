# Job Portal & Notifications Setup Guide

## ✅ What's Been Created

### Backend (Complete)
1. ✅ `server/models/Job.js` - Job posting model
2. ✅ `server/models/JobApplication.js` - Job application model
3. ✅ `server/models/Notification.js` - Notification model
4. ✅ `server/routes/jobs.js` - Job CRUD operations
5. ✅ `server/routes/jobApplications.js` - Application management
6. ✅ `server/routes/notifications.js` - Notification management
7. ✅ Updated `server/routes/messages.js` - Added message notifications
8. ✅ Updated `server/index.js` - Registered new routes

### Frontend (Partial)
1. ✅ `client/src/components/JobList.js` - Job listing component
2. ✅ `client/src/pages/JobDetailsPage.js` - Job details & application
3. ✅ `client/src/components/NotificationBell.js` - Notification dropdown
4. ✅ Updated `client/src/components/Navbar.js` - Added notification bell

## 🔧 What Needs to Be Done

### Step 1: Update MongoDB Connection
Your `.env` file is now set to use local MongoDB:
```
MONGODB_URI=mongodb://localhost:27017/alumni_platform
```

**You need to:**
1. Install MongoDB Community Server: https://www.mongodb.com/try/download/community
2. Install MongoDB Compass: https://www.mongodb.com/try/download/compass
3. Start MongoDB service
4. Open Compass and connect to `mongodb://localhost:27017`
5. Create database: `alumni_platform`

### Step 2: Add Job Route to App.js
Add this to `client/src/App.js`:

```javascript
import JobDetailsPage from './pages/JobDetailsPage';

// In Routes section, add:
<Route
  path="/job/:jobId"
  element={
    <PrivateRoute allowedRoles={['Student', 'Alumni']}>
      <JobDetailsPage />
    </PrivateRoute>
  }
/>
```

### Step 3: Update Student Dashboard
Add "Jobs" tab to `client/src/pages/StudentDashboard.js`:

```javascript
import JobList from '../components/JobList';

// Add tab button:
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

// Add tab content:
{activeTab === 'jobs' && <JobList />}
```

### Step 4: Create Alumni Job Management Component
Create `client/src/components/AlumniJobManagement.js`:

```javascript
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AlumniJobManagement = () => {
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    jobType: 'Full-time',
    description: '',
    requirements: '',
    salary: '',
    applicationDeadline: ''
  });

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const response = await axios.get('/api/jobs/my/posted');
      setJobs(response.data.jobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/jobs', formData);
      alert('Job posted successfully!');
      setShowForm(false);
      fetchMyJobs();
      // Reset form
      setFormData({
        title: '',
        company: '',
        location: '',
        jobType: 'Full-time',
        description: '',
        requirements: '',
        salary: '',
        applicationDeadline: ''
      });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to post job');
    }
  };

  const handleDelete = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await axios.delete(`/api/jobs/${jobId}`);
        alert('Job deleted successfully');
        fetchMyJobs();
      } catch (error) {
        alert('Failed to delete job');
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Job Postings</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Post New Job'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 border p-4 rounded">
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Job Title *"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="px-4 py-2 border rounded"
              required
            />
            <input
              type="text"
              placeholder="Company *"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
              className="px-4 py-2 border rounded"
              required
            />
            <input
              type="text"
              placeholder="Location *"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="px-4 py-2 border rounded"
              required
            />
            <select
              value={formData.jobType}
              onChange={(e) => setFormData({...formData, jobType: e.target.value})}
              className="px-4 py-2 border rounded"
              required
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
              <option value="Remote">Remote</option>
            </select>
            <input
              type="text"
              placeholder="Salary (Optional)"
              value={formData.salary}
              onChange={(e) => setFormData({...formData, salary: e.target.value})}
              className="px-4 py-2 border rounded"
            />
            <input
              type="date"
              placeholder="Application Deadline *"
              value={formData.applicationDeadline}
              onChange={(e) => setFormData({...formData, applicationDeadline: e.target.value})}
              className="px-4 py-2 border rounded"
              required
            />
          </div>
          <textarea
            placeholder="Job Description *"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full px-4 py-2 border rounded mt-4"
            rows="4"
            required
          />
          <textarea
            placeholder="Requirements *"
            value={formData.requirements}
            onChange={(e) => setFormData({...formData, requirements: e.target.value})}
            className="w-full px-4 py-2 border rounded mt-4"
            rows="4"
            required
          />
          <button
            type="submit"
            className="mt-4 bg-primary text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Post Job
          </button>
        </form>
      )}

      <div className="space-y-4">
        {jobs.length === 0 ? (
          <p className="text-gray-600 text-center py-8">
            No jobs posted yet. Click "Post New Job" to get started!
          </p>
        ) : (
          jobs.map((job) => (
            <div key={job._id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{job.title}</h3>
                  <p className="text-gray-700">{job.company} - {job.location}</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Posted: {new Date(job.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600">
                    Deadline: {new Date(job.applicationDeadline).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDelete(job._id)}
                    className="text-red-600 hover:underline"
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
  );
};

export default AlumniJobManagement;
```

### Step 5: Update Alumni Dashboard
Add "Jobs" tab to `client/src/pages/AlumniDashboard.js`:

```javascript
import AlumniJobManagement from '../components/AlumniJobManagement';

// Add tab button:
<button
  onClick={() => setActiveTab('jobs')}
  className={`pb-2 px-4 ${
    activeTab === 'jobs'
      ? 'border-b-2 border-primary text-primary font-semibold'
      : 'text-gray-600'
  }`}
>
  Job Postings
</button>

// Add tab content:
{activeTab === 'jobs' && <AlumniJobManagement />}
```

## 🚀 How to Test

### 1. Start MongoDB
```bash
# Windows: MongoDB should start automatically after installation
# Or manually start the service
```

### 2. Start Backend
```bash
npm run server
```

You should see:
```
Server running on port 5000
MongoDB connected
```

### 3. Start Frontend
```bash
cd client
npm start
```

### 4. Test Features

**As Alumni:**
1. Login as Alumni
2. Go to "Job Postings" tab
3. Click "Post New Job"
4. Fill in job details
5. Submit
6. Job appears in your list

**As Student:**
1. Login as Student
2. Go to "Jobs & Internships" tab
3. Browse available jobs
4. Click on a job to view details
5. Click "Apply Now"
6. Upload resume (PDF)
7. Write cover letter (optional)
8. Submit application

**Notifications:**
1. Send a message - recipient gets notification
2. Apply for a job - alumni gets notification
3. Click bell icon in navbar to see notifications
4. Click notification to mark as read

## 📋 Features Summary

### Job Portal
- ✅ Alumni can post jobs/internships
- ✅ Students can browse and search jobs
- ✅ Students can apply with resume upload (PDF)
- ✅ Alumni can view applications
- ✅ Filter by job type, location, search

### Notifications
- ✅ New message notifications
- ✅ Job application notifications
- ✅ Connection request notifications
- ✅ Real-time notification bell
- ✅ Unread count badge
- ✅ Mark as read functionality

## 🎯 Next Steps

1. Install MongoDB locally
2. Update App.js with job route
3. Update Student Dashboard with Jobs tab
4. Create AlumniJobManagement component
5. Update Alumni Dashboard with Jobs tab
6. Test all features
7. Enjoy your complete platform!
