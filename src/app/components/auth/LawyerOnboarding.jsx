'use client';

// tomiwa: Lawyer Onboarding Component
// Collects additional profile details for lawyers after verification approval.

import React, { useState } from 'react';

export default function LawyerOnboarding({ onComplete }) {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    specialization: '',
    hourlyRate: '',
    bio: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API
    setTimeout(() => {
      onComplete(formData);
    }, 1500);
  };

  return (
    <div className="w-full animate-fade-in">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto flex items-center justify-center mb-4">
           <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
           </svg>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Complete Your Partner Profile
        </h2>
        <p className="text-gray-600">
          Set up your public profile to attract clients.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
            placeholder="+234..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Primary Specialization</label>
          <select
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
          >
            <option value="">Select Specialization</option>
            <option value="Corporate">Corporate Law</option>
            <option value="Criminal">Criminal Defense</option>
            <option value="Family">Family Law</option>
            <option value="Property">Property Law</option>
            <option value="IP">Intellectual Property</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Consultation Rate (₦/hr)</label>
          <input
            type="number"
            name="hourlyRate"
            value={formData.hourlyRate}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
            placeholder="50000"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Professional Bio</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            required
            rows="4"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
            placeholder="Tell clients about your experience and expertise..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg"
        >
          {isLoading ? 'Saving Profile...' : 'Complete Onboarding'}
        </button>
      </form>
    </div>
  );
}


