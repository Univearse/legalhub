'use client';

// tomiwa: Pending Verification Component
// Status screen for lawyers awaiting manual approval.

import React from 'react';

export default function PendingVerification({ onGoToDashboard }) {
  return (
    <div className="w-full animate-fade-in text-center py-8">
      <div className="w-24 h-24 bg-yellow-50 rounded-full mx-auto flex items-center justify-center mb-6 animate-pulse">
        <svg className="w-12 h-12 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
        Verification Pending
      </h2>
      
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8 text-left max-w-sm mx-auto">
        <h3 className="font-bold text-gray-900 mb-2">What happens next?</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li className="flex items-start">
            <span className="mr-2 text-green-500">✓</span>
            Your documents have been received.
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-blue-500">→</span>
            Our legal compliance team is reviewing your Bar credentials.
          </li>
          <li className="flex items-start">
            <span className="mr-2 text-gray-400">•</span>
            You will receive an SMS and Email upon approval.
          </li>
        </ul>
        <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 font-medium">Expected Response Time: <span className="text-gray-900">24 - 48 Hours</span></p>
        </div>
      </div>

      <p className="text-gray-500 mb-8 text-sm">
        You can still access your dashboard to complete your profile, but you cannot accept cases until verified.
      </p>

      <button
        onClick={onGoToDashboard}
        className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg"
      >
        Go to Dashboard
      </button>
    </div>
  );
}



