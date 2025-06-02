// src/pages/Jobs.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaBriefcase, FaBuilding, FaMapMarkerAlt } from 'react-icons/fa';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/jobs')
      .then(res => {
        setJobs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch jobs error:', err);
        setError(err.response?.data?.error || 'Failed to load jobs');
        setLoading(false);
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

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Explore Job Opportunities</h1>

        {loading ? (
          <p className="text-center text-gray-600">Loading jobs...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map(job => (
              <div key={job._id} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                <div className="flex items-center gap-3 mb-2 text-blue-600">
                  <FaBriefcase className="text-xl" />
                  <h2 className="text-lg font-semibold">{job.title}</h2>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                  <FaBuilding /> {job.company || 'N/A'}
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <FaMapMarkerAlt /> {job.location || 'Remote'}
                </div>
                <p className="text-sm text-gray-700 line-clamp-3">{job.description}</p>
                <p className="text-sm text-gray-600 mt-2">
                  💰 Salary: <span className="font-medium text-gray-800">Rs. {job.salary}</span>
                </p><br />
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
