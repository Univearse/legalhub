'use client';

// tomiwa: Client Onboarding Component
// Collects additional profile details for clients to complete their registration.

import React, { useState } from 'react';

export default function ClientOnboarding({ onComplete }) {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    businessType: 'Individual', // Individual or Company
    companyName: '',
    paymentPreference: 'card',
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
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
           </svg>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Complete Your Profile
        </h2>
        <p className="text-gray-600">
          Help us tailor the legal experience to your needs.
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
          <label className="block text-sm font-semibold text-gray-800 mb-2">Account Type</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setFormData({...formData, businessType: 'Individual'})}
              className={`py-3 px-4 rounded-lg border-2 font-medium transition-all ${
                formData.businessType === 'Individual' 
                ? 'border-gray-900 bg-gray-900 text-white' 
                : 'border-gray-200 text-gray-600 hover:border-gray-400'
              }`}
            >
              Individual
            </button>
            <button
              type="button"
              onClick={() => setFormData({...formData, businessType: 'Company'})}
              className={`py-3 px-4 rounded-lg border-2 font-medium transition-all ${
                formData.businessType === 'Company' 
                ? 'border-gray-900 bg-gray-900 text-white' 
                : 'border-gray-200 text-gray-600 hover:border-gray-400'
              }`}
            >
              Company
            </button>
          </div>
        </div>

        {formData.businessType === 'Company' && (
          <div className="animate-fade-in-down">
            <label className="block text-sm font-semibold text-gray-800 mb-2">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
              placeholder="Legal Corp Ltd."
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Preferred Payment Method</label>
          <select
            name="paymentPreference"
            value={formData.paymentPreference}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
          >
            <option value="card">Credit/Debit Card</option>
            <option value="transfer">Bank Transfer</option>
            <option value="ussd">USSD</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg"
        >
          {isLoading ? 'Saving Profile...' : 'Finish & Go to Dashboard'}
        </button>
      </form>
    </div>
  );
}



