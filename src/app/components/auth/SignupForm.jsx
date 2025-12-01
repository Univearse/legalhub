'use client';

// tomiwa: Signup Form Component
// Standard registration fields with support for both Client and Lawyer roles.

import React, { useState } from 'react';

export default function SignupForm({ role, onBack, onSubmit, onLoginClick, initialData }) {
  // tomiwa: Initialize with existing data if available
  const [formData, setFormData] = useState({
    firstName: initialData?.firstName || '',
    lastName: initialData?.lastName || '',
    email: initialData?.email || '',
    password: initialData?.password || '',
    confirmPassword: initialData?.confirmPassword || '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      // Pass data up to parent
      onSubmit({ ...formData, role });
    }, 1500);
  };

  return (
    <div className="w-full animate-fade-in">
      {/* tomiwa: Back Button */}
      <button 
        onClick={onBack}
        className="mb-6 flex items-center text-sm text-gray-500 hover:text-gray-900 transition-colors"
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Role Selection
      </button>

      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Create your {role === 'lawyer' ? 'Partner' : 'Client'} Account
        </h2>
        <p className="text-gray-600">
          Enter your details to get started
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
              placeholder="Jane"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
              placeholder="Doe"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
            placeholder="jane.doe@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
            placeholder="••••••••"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {isLoading ? 'Processing...' : 'Continue to Verification'}
        </button>

        <div className="text-center mt-6">
           <p className="text-sm text-gray-500">
            Already have an account?{' '}
            <button type="button" onClick={onLoginClick} className="text-gray-900 font-bold underline hover:text-black">
              Sign in
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
