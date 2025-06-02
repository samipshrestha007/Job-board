// client/src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <motion.section
      className="relative h-96 flex items-center justify-center text-white"
      style={{
        background: "url('/hero-bg.jpg') center/cover no-repeat"
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="bg-black bg-opacity-50 p-8 rounded text-center">
        <h1 className="text-4xl font-bold mb-4">Find Talent • Get Hired</h1>
        <p className="mb-6">Connect employers and job-seekers in one place.</p>
        <Link
          to="/register"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded text-lg font-medium"
        >
          Get Started
        </Link>
      </div>
    </motion.section>
  );
}
