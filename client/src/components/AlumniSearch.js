import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AlumniCard from './AlumniCard';

const AlumniSearch = () => {
  const [profiles, setProfiles] = useState([]);
  const [filters, setFilters] = useState({
    department: '',
    company: '',
    jobRole: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async (searchFilters = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchFilters.department) params.append('department', searchFilters.department);
      if (searchFilters.company) params.append('company', searchFilters.company);
      if (searchFilters.jobRole) params.append('jobRole', searchFilters.jobRole);

      const response = await axios.get(`/api/profiles?${params.toString()}`);
      setProfiles(response.data.profiles);
    } catch (error) {
      console.error('Error fetching profiles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = () => {
    fetchProfiles(filters);
  };

  const handleClearFilters = () => {
    setFilters({
      department: '',
      company: '',
      jobRole: ''
    });
    fetchProfiles();
  };

  return (
    <div>
      {/* Search Filters */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-bold mb-4">Search Alumni</h2>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            name="department"
            placeholder="Department"
            value={filters.department}
            onChange={handleFilterChange}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            name="company"
            placeholder="Company"
            value={filters.company}
            onChange={handleFilterChange}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            name="jobRole"
            placeholder="Job Role"
            value={filters.jobRole}
            onChange={handleFilterChange}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex space-x-4">
          <button
            onClick={handleSearch}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Search
          </button>
          <button
            onClick={handleClearFilters}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : profiles.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-md text-center text-gray-600">
          No alumni found. Try adjusting your search filters.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile) => (
            <AlumniCard key={profile.id} profile={profile} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AlumniSearch;
