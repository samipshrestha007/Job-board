// client/src/components/NavBar.jsx
import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  FaHome,
  FaBriefcase,
  FaUsers,
  FaPlusCircle,
  FaSignOutAlt,
  FaUserCircle,
  FaSignInAlt,
  FaUserPlus
} from 'react-icons/fa';

// Simple JWT parser to extract the payload
function parseJwt(token) {
  try {
    const base64 = token.split('.')[1];
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

export default function NavBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const payload = token ? parseJwt(token) : null;
  const role = payload?.role;

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          JobBoard
        </Link>
        <div className="flex items-center space-x-4">
          <NavLink
            to="/"
            className="flex items-center space-x-1 text-gray-700 hover:text-blue-600"
          >
            <FaHome /> <span>Home</span>
          </NavLink>

          {/* Job Seekers see “Jobs” */}
          {role === 'jobseeker' && (
            <NavLink
              to="/jobs"
              className="flex items-center space-x-1 text-gray-700 hover:text-blue-600"
            >
              <FaBriefcase /> <span>Jobs</span>
            </NavLink>
          )}

          {/* Employers see “Post Job” instead */}
          {role === 'employer' && (
            <NavLink
              to="/post-job"
              className="flex items-center space-x-1 text-gray-700 hover:text-blue-600"
            >
              <FaPlusCircle /> <span>Post Job</span>
            </NavLink>
          )}

          {/* Employers also see “Employees” */}
          {role === 'employer' && (
            <NavLink
              to="/employees"
              className="flex items-center space-x-1 text-gray-700 hover:text-blue-600"
            >
              <FaUsers /> <span>Employees</span>
            </NavLink>
          )}

          {/* Both roles see Dashboard */}
          {(role === 'jobseeker' || role === 'employer') && (
            <NavLink
              to="/dashboard"
              className="flex items-center space-x-1 text-gray-700 hover:text-blue-600"
            >
              <FaUserCircle /> <span>Dashboard</span>
            </NavLink>
          )}

          {/* Login/Register or Logout */}
          {token ? (
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 text-red-600 hover:text-red-800"
            >
              <FaSignOutAlt /> <span>Logout</span>
            </button>
          ) : (
            <>
              <NavLink
                to="/login"
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600"
              >
                <FaSignInAlt /> <span>Login</span>
              </NavLink>
              <NavLink
                to="/register"
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600"
              >
                <FaUserPlus /> <span>Register</span>
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
