import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { FaBell, FaTrash, FaBriefcase, FaEdit } from 'react-icons/fa';

export default function Dashboard() {
  const [notifs, setNotifs] = useState([]);
  const [postedJobs, setPostedJobs] = useState([]);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [token, setToken] = useState('');
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: '', description: '', location: '', contact: '', salary: ''
  });

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) return;

    setToken(storedToken);
    const decoded = jwtDecode(storedToken);
    setUserName(decoded.name || 'User');
    setUserRole(decoded.role);

    axios.get('/api/notifications', {
      headers: { Authorization: `Bearer ${storedToken}` }
    }).then(res => setNotifs(res.data));

    if (decoded.role === 'employer') {
      axios.get(`/api/jobs/employer/${decoded.id}`, {
        headers: { Authorization: `Bearer ${storedToken}` }
      }).then(res => setPostedJobs(res.data));
    }
  }, []);

  const handleDeleteJob = async (jobId) => {
    const confirmed = window.confirm('Are you sure you want to delete this job?');
    if (!confirmed) return;

    try {
      await axios.delete(`/api/jobs/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPostedJobs(prev => prev.filter(job => job._id !== jobId));
    } catch (err) {
      console.error('Delete job failed:', err);
      alert('Failed to delete job');
    }
  };

  const handleDeleteNotification = async (id) => {
  try {
    await axios.delete(`/api/notifications/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setNotifs(prev => prev.filter(n => n._id !== id));
  } catch (err) {
    console.error('Delete notification failed:', err);
    alert('Failed to delete notification');
  }
};


  const openEditModal = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      description: job.description,
      location: job.location,
      contact: job.contact,
      salary: job.salary
    });
  };

  const handleUpdateJob = async () => {
    try {
      const res = await axios.put(`/api/jobs/${editingJob._id}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPostedJobs(prev =>
        prev.map(j => j._id === res.data._id ? res.data : j)
      );
      setEditingJob(null);
    } catch (err) {
      console.error('Update failed:', err);
      alert('Failed to update job');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Welcome, <span className="text-blue-600">{userName}</span>!</h1>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">🔔 Notifications</h2>
          {notifs.length === 0 ? (
            <p className="text-gray-500">No notifications yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {notifs.map(notif => (
                <div key={notif._id} className="bg-white p-4 rounded shadow relative">
                  <div className="flex items-center gap-2 text-blue-600 font-semibold mb-2">
                    <FaBell /> Notification
                  </div>
                  <button
  onClick={() => handleDeleteNotification(notif._id)}
  className="absolute top-2 right-2 text-red-500 hover:text-red-700"
  title="Delete Notification"
>
  <FaTrash />
</button>

                  <p className="text-gray-800">{notif.message}</p>
                  {notif.cv && (
  <a
    href={`http://localhost:5000/${notif.cv.replace(/\\/g, '/')}`}
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 underline text-sm mt-2 block"
  >
    📄 View CV
  </a>
)}

                  {notif.match && (
                    <p className="text-sm text-green-600 font-semibold mt-2">✅ Job matches desired position</p>
                  )}
                  <p className="text-sm text-gray-500 mt-1">
                    Received on {new Date(notif.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {userRole === 'employer' && (
          <section>
            <h2 className="text-xl font-semibold mb-4">📋 Jobs You Posted</h2>
            {postedJobs.length === 0 ? (
              <p className="text-gray-500">No jobs posted yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {postedJobs.map(job => (
                  <div key={job._id} className="bg-white p-4 rounded shadow relative">
                    <h3 className="text-lg font-bold text-blue-700 flex items-center gap-2">
                      <FaBriefcase /> {job.title}
                    </h3>
                    <p className="text-gray-600 text-sm">Company: {job.company}</p>
                    <p className="text-gray-600 text-sm">Location: {job.location}</p>
                    <p className="text-gray-600 text-sm">Salary: Rs. {job.salary}</p>
                    <p className="text-gray-600 text-sm mb-6">Contact: {job.contact}</p>
                    <button
                      onClick={() => handleDeleteJob(job._id)}
                      className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                    <button
                      onClick={() => openEditModal(job)}
                      className="absolute bottom-2 right-2 text-blue-500 hover:text-blue-700"
                    >
                      <FaEdit />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {editingJob && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-lg shadow-lg relative">
              <h3 className="text-lg font-bold mb-4">Edit Job: {editingJob.title}</h3>
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full mb-3 p-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                placeholder="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full mb-3 p-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                placeholder="Contact"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                className="w-full mb-3 p-2 border border-gray-300 rounded"
              />
              <input
                type="number"
                placeholder="Salary"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                className="w-full mb-3 p-2 border border-gray-300 rounded"
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full mb-4 p-2 border border-gray-300 rounded h-24"
              />
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setEditingJob(null)}
                  className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateJob}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
