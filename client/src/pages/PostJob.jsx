import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function PostJob() {
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    contact: '',
    salary: ''
  });
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (form.salary === '' || Number(form.salary) < 0) {
      alert('Please enter a valid salary');
      return;
    }
    const token = localStorage.getItem('token');
    try {
      await axios.post('/api/jobs', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Job posted!');
      navigate('/jobs');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to post job');
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-8 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Post a Job</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Job Title"
          required
          className="w-full p-2 border rounded"
        />
        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Company Name"
          required
          className="w-full p-2 border rounded"
        />
        <input
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location"
          required
          className="w-full p-2 border rounded"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full p-2 border rounded"
        />
        <input
          name="contact"
          value={form.contact}
          onChange={handleChange}
          placeholder="Contact Number"
          required
          className="w-full p-2 border rounded"
        />
        <input
          name="salary"
          type="number"
          min="0"
          value={form.salary}
          onChange={handleChange}
          placeholder="Salary"
          required
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded"
        >
          Submit Job
        </button>
      </form>
    </div>
  );
}
