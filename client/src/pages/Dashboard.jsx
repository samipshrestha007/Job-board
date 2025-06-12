
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { FaBell, FaTrash } from 'react-icons/fa';

export default function Dashboard() {
  const [notifs, setNotifs] = useState([]);
  const [userRole, setUserRole] = useState('');
  const [userName, setUserName] = useState('');
  const [token, setToken] = useState('');
  const [showEmployerModal, setShowEmployerModal] = useState(false);
  const [employerDetails, setEmployerDetails] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) return;

    setToken(storedToken);
    const decoded = jwtDecode(storedToken);
    setUserRole(decoded.role);
    setUserName(decoded.name || 'User');

    axios.get('/api/notifications', {
      headers: { Authorization: `Bearer ${storedToken}` }
    }).then(res => setNotifs(res.data));
  }, []);

  const handleDeleteNotification = async (id) => {
    try {
      await axios.delete(`/api/notifications/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifs(prev => prev.filter(n => n._id !== id));
    } catch (err) {
      alert('Failed to delete notification');
    }
  };

  const handleRespondToCV = async (notifId, approved) => {
    const message = approved
      ? '✅ Your CV has been approved. We will contact you for confirmation.'
      : '❌ Your CV has been declined. Thank you for applying.';

    try {
      await axios.post(`/api/notifications/respond/${notifId}`, { response: message }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setNotifs(prev =>
        prev.map(n => (n._id === notifId ? { ...n, response: message } : n))
      );
    } catch (err) {
      alert('Failed to send response');
    }
  };

  const fetchEmployerDetails = async (employerId) => {
    try {
      const res = await axios.get(`/api/users/${employerId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployerDetails(res.data);
      setShowEmployerModal(true);
    } catch (err) {
      alert('Failed to fetch employer details');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Welcome, <span className="text-blue-600">{userName}</span>!</h1>

        <h2 className="text-xl font-semibold mb-4">🔔 Notifications</h2>
        {notifs.length === 0 ? (
          <p className="text-gray-500">No notifications yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            {notifs.map(notif => (
              <div key={notif._id} className="bg-white p-4 rounded shadow relative flex flex-col justify-between min-h-[220px]">
                <div>
                  <div className="flex items-center gap-2 text-blue-600 font-semibold mb-2">
                    <FaBell /> Notification
                  </div>
                  <p className="text-gray-800">{notif.message}</p>

                  {notif.match && (
                    <p className="text-sm text-green-600 font-semibold mt-2">✅ Job matches desired position</p>
                  )}

                  <p className="text-sm text-gray-500 mt-1">
                    Received on {new Date(notif.createdAt).toLocaleString()}
                  </p>

                  {userRole === 'jobseeker' && notif.response && (
                    <div className="bg-indigo-50 border-l-4 border-indigo-500 text-indigo-800 p-3 rounded-md mt-3">
                      <p className="font-semibold text-sm">📩 CV Response</p>
                      <p className="text-sm mt-1">{notif.response}</p>
                    </div>
                  )}
                </div>

                {userRole === 'jobseeker' && (
                  <div className="mt-auto pt-4">
                    <button
                      onClick={() => fetchEmployerDetails(notif.from)}
                      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                    >
                      Employer's Details
                    </button>
                  </div>
                )}

                {userRole === 'employer' && notif.cv && !notif.response && (
                  <div className="mt-auto pt-4 space-y-2">
                    <a
                      href={`http://localhost:5000/${notif.cv.replace(/\\/g, '/')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline text-sm block"
                    >
                      📄 View CV
                    </a>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleRespondToCV(notif._id, true)}
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleRespondToCV(notif._id, false)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => handleDeleteNotification(notif._id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                  title="Delete Notification"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showEmployerModal && employerDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm relative">
            <h2 className="text-lg font-bold mb-4 text-blue-700">👤 Employer Details</h2>
            <p><strong>Name:</strong> {employerDetails.name}</p>
            <p><strong>Email:</strong> {employerDetails.email}</p>
            <p><strong>Contact:</strong> {employerDetails.contact || 'N/A'}</p>
            <button
              onClick={() => setShowEmployerModal(false)}
              className="mt-4 bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
