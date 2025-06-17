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
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    // Name validation: >5 characters, alphabets only
    if (!/^[A-Za-z\s]{5,}$/.test(form.name)) {
      newErrors.name = 'Name must be at least 5 characters long and contain only letters';
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation: >6 characters
    if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    // Contact validation: exactly 10 digits
    if (!/^\d{10}$/.test(form.contact)) {
      newErrors.contact = 'Contact number must be 10 digits';
    }

    // Position validation: alphabets only
    if (form.role === 'jobseeker' && !/^[A-Za-z\s]+$/.test(form.position)) {
      newErrors.position = 'Position must contain only letters';
    }

    // Years of experience validation: 0-50
    if (form.role === 'jobseeker') {
      const years = parseInt(form.yearsOfExperience);
      if (isNaN(years) || years < 0 || years > 50) {
        newErrors.yearsOfExperience = 'Years of experience must be between 0 and 50';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    
    // Prevent non-numeric input for contact
    if (name === 'contact' && !/^\d*$/.test(value)) {
      return;
    }

    // Prevent non-numeric input for years of experience
    if (name === 'yearsOfExperience' && !/^\d*$/.test(value)) {
      return;
    }

    // Prevent non-alphabetic input for name
    if (name === 'name' && !/^[A-Za-z\s]*$/.test(value)) {
      return;
    }

    // Prevent non-alphabetic input for position
    if (name === 'position' && !/^[A-Za-z\s]*$/.test(value)) {
      return;
    }

    setForm(f => ({ ...f, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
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
            <InputField 
              icon={<FaUser />} 
              name="name" 
              value={form.name} 
              onChange={handleChange} 
              placeholder="Full Name" 
              error={errors.name}
            />
            <InputField 
              icon={<FaEnvelope />} 
              name="email" 
              value={form.email} 
              onChange={handleChange} 
              placeholder="Email" 
              type="email" 
              error={errors.email}
            />
            <InputField 
              icon={<FaLock />} 
              name="password" 
              value={form.password} 
              onChange={handleChange} 
              placeholder="Password" 
              type="password" 
              error={errors.password}
            />
            <InputField 
              icon={<FaPhone />} 
              name="contact" 
              value={form.contact} 
              onChange={handleChange} 
              placeholder="Contact Number" 
              error={errors.contact}
            />

            <div>
              <label className="block mb-1 font-semibold">Role</label>
              <select 
                name="role" 
                value={form.role} 
                onChange={handleChange} 
                className="w-full border px-3 py-2 rounded outline-none"
              >
                <option value="jobseeker">Job Seeker</option>
                <option value="employer">Employer</option>
              </select>
            </div>

            {form.role === 'jobseeker' && (
              <>
                <InputField 
                  icon={<FaBriefcase />} 
                  name="position" 
                  value={form.position} 
                  onChange={handleChange} 
                  placeholder="Desired Position" 
                  error={errors.position}
                />
                <InputField 
                  icon={<FaClock />} 
                  name="yearsOfExperience" 
                  value={form.yearsOfExperience} 
                  onChange={handleChange} 
                  placeholder="Years of Experience" 
                  error={errors.yearsOfExperience}
                />
              </>
            )}
          </div>

          <button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 mt-6 rounded transition"
          >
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
function InputField({ icon, name, value, onChange, placeholder, type = "text", error }) {
  return (
    <div>
      <label className="block mb-1 font-semibold capitalize">{name}</label>
      <div className={`flex items-center border rounded px-3 ${error ? 'border-red-500' : ''}`}>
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
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
