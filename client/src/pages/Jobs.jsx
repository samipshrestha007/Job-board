import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { FaBriefcase, FaBuilding, FaMapMarkerAlt } from 'react-icons/fa';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [userPosition, setUserPosition] = useState('');
  const [error, setError] = useState('');
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [cvFile, setCvFile] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');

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

  const matchesUserPosition = (jobTitle = '') => {
    return userPosition && jobTitle.toLowerCase().includes(userPosition);
  };

  const handleApply = (jobId) => {
    setSelectedJobId(jobId);
    setShowApplyModal(true);
  };

  const submitApplication = async () => {
    if (!cvFile) {
      alert('Please upload a CV (PDF or JPG)');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert('You must be logged in to apply');
      return;
    }

    const formData = new FormData();
    formData.append('cv', cvFile);
    formData.append('coverLetter', coverLetter);

    try {
      await axios.post(`http://localhost:5000/api/jobs/${selectedJobId}/apply`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      alert('Applied successfully with CV and cover letter!');
      setShowApplyModal(false);
      setCvFile(null);
      setCoverLetter('');
    } catch (err) {
      console.error('Apply job error:', err);
      alert(err.response?.data?.error || 'Failed to apply');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-4">Explore Job Opportunities</h1>

        {error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : jobs.length === 0 ? (
          <p className="text-center text-gray-500">No jobs found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map(job => {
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

      {showApplyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Apply to this Job</h2>
            <p className="mb-4">Do you want to apply? Please upload your CV (PDF or JPG) and write a cover letter.</p>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg"
              onChange={(e) => setCvFile(e.target.files[0])}
              className="mb-4 w-full border p-2 rounded"
            />
            <textarea
              value={coverLetter}
              onChange={e => setCoverLetter(e.target.value)}
              placeholder="Write your cover letter here..."
              className="mb-4 w-full border p-2 rounded min-h-[100px]"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowApplyModal(false);
                  setCvFile(null);
                  setCoverLetter('');
                }}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={submitApplication}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Upload & Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
