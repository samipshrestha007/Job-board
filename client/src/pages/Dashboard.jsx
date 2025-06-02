// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { FaBell, FaTrash } from 'react-icons/fa';

export default function Dashboard() {
  const [notifs, setNotifs] = useState([]);
  const [userName, setUserName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('You must log in to see the dashboard');
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setUserName(decoded.name || 'User');
    } catch {
      setUserName('User');
    }

    axios.get('/api/notifications', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(r => {
      setNotifs(r.data);
      setError('');
    })
    .catch(err => {
      setError(err.response?.data?.error || 'Failed to load notifications');
    });
  }, []);

  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`/api/notifications/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifs(prev => prev.filter(n => n._id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Welcome, <span className="text-blue-600">{userName}</span>!</h1>
          <p className="text-gray-600">Your personal dashboard overview</p>
        </header>

        {/* Summary Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <SummaryCard icon={<FaBell />} label="Total Notifications" value={notifs.length} />
        </div>

        {/* Notifications */}
        <h2 className="text-xl font-semibold mb-4">🔔 Notifications</h2>
        {error && <p className="text-red-500">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {notifs.length === 0 ? (
            <p className="text-gray-500">No new notifications</p>
          ) : (
            notifs.map(notif => (
              <div
                key={notif._id}
                className="bg-white rounded-xl shadow-md p-4 relative transition-transform duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-2 mb-2 text-blue-600 font-semibold">
                  <FaBell /> Notification
                </div>
                <p className="text-gray-800">{notif.message}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Received on {new Date(notif.createdAt).toLocaleString()}
                </p>
                <button
                  onClick={() => handleDelete(notif._id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                  title="Delete"
                >
                  <FaTrash />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// Single summary card
function SummaryCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 flex items-center space-x-4 hover:shadow-xl transition duration-300">
      <div className="text-2xl text-blue-600">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}
