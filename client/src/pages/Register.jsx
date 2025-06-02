// src/pages/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaBriefcase, FaClock } from 'react-icons/fa';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'jobseeker',
    contact: '',
    position: '',
    yearsOfExperience: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.password || !form.contact) {
      setError('Please fill out all required fields.');
      return;
    }
    if (form.role === 'jobseeker' && (!form.position.trim() || !form.yearsOfExperience)) {
      setError('Jobseekers must enter position and years of experience.');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.');
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left image */}
      <div className="hidden md:flex w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('/hero-bg.jpg')" }} />

      {/* Right form */}
      <div className="flex items-center justify-center w-full md:w-1/2 bg-gray-100">
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-xl shadow-xl w-full max-w-lg">
          <h2 className="text-2xl font-bold text-center mb-4">Create Account</h2>

          {error && <p className="text-red-600 text-sm mb-4 text-center">{error}</p>}

          <div className="space-y-3">
            <InputField icon={<FaUser />} name="name" value={form.name} onChange={handleChange} placeholder="Full Name" />
            <InputField icon={<FaEnvelope />} name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" />
            <InputField icon={<FaLock />} name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" />
            <InputField icon={<FaPhone />} name="contact" value={form.contact} onChange={handleChange} placeholder="Contact Number" />

            <div>
              <label className="block mb-1 font-semibold">Role</label>
              <select name="role" value={form.role} onChange={handleChange} className="w-full border px-3 py-2 rounded outline-none">
                <option value="jobseeker">Job Seeker</option>
                <option value="employer">Employer</option>
              </select>
            </div>

            {form.role === 'jobseeker' && (
              <>
                <InputField icon={<FaBriefcase />} name="position" value={form.position} onChange={handleChange} placeholder="Desired Position" />
                <InputField icon={<FaClock />} name="yearsOfExperience" value={form.yearsOfExperience} onChange={handleChange} placeholder="Years of Experience" />
              </>
            )}
          </div>

          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 mt-6 rounded transition">
            Register
          </button>

          <p className="text-center mt-4 text-sm">
            Already have an account? <Link to="/login" className="text-blue-600 font-semibold">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

// Reusable input field with icon
function InputField({ icon, name, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block mb-1 font-semibold capitalize">{name}</label>
      <div className="flex items-center border rounded px-3">
        <span className="text-gray-500 mr-2">{icon}</span>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full py-2 outline-none"
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}
