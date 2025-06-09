import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { FaBriefcase, FaBuilding, FaMapMarkerAlt } from 'react-icons/fa';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [userPosition, setUserPosition] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const position = decoded.position?.toLowerCase().trim();
        if (position) setUserPosition(position);
      } catch (err) {
        console.error('Failed to decode token', err);
      }
    }

    axios.get('/api/jobs')
      .then(res => setJobs(res.data))
      .catch(err => {
        console.error('Fetch jobs error:', err);
        setError(err.response?.data?.error || 'Failed to load jobs');
      });
  }, []);

  const handleApply = async (jobId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('You must be logged in to apply');
      return;
    }
    try {
      await axios.post(
        `/api/jobs/${jobId}/apply`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Applied successfully!');
    } catch (err) {
      console.error('Apply job error:', err);
      alert(err.response?.data?.error || 'Failed to apply');
    }
  };

  const matchesUserPosition = (jobTitle = '') => {
    return userPosition && jobTitle.toLowerCase().includes(userPosition);
  };

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-4">Explore Job Opportunities</h1>

        {/* 🔍 Search Bar */}
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Search by job title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : filteredJobs.length === 0 ? (
          <p className="text-center text-gray-500">No jobs found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => {
              const isMatch = matchesUserPosition(job.title);

              return (
                <div key={job._id} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                  <div className="flex items-center gap-3 mb-2 text-blue-600">
                    <FaBriefcase className="text-xl" />
                    <h2 className="text-lg font-semibold">{job.title}</h2>
                    {isMatch && (
                      <span className="ml-auto text-green-600 text-sm font-semibold">✅ Match</span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <FaBuilding /> {job.company || 'N/A'}
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <FaMapMarkerAlt /> {job.location || 'Remote'}
                  </div>

                  <p className="text-sm text-gray-700 line-clamp-3 mb-2">{job.description}</p>

                  <p className="text-sm text-gray-600">
                    💰 Salary: <span className="font-medium text-gray-800">Rs. {job.salary}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    📞 Contact: <span className="font-medium text-gray-800">{job.contact}</span>
                  </p>

                  <button
                    onClick={() => handleApply(job._id)}
                    className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                  >
                    Apply Now
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
