'use client';

// tomiwa: Role Selection Component for Legal Hub
// Features two distinct cards for Client and Lawyer selection with hover effects
// and responsive layout adjustments.

import React from 'react';

export default function RoleSelection({ onSelect, onLoginClick }) {
  return (
    <div className="w-full animate-fade-in-up">
      {/* tomiwa: Header Section */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
          Choose Your Path
        </h2>
        <p className="text-gray-600 text-lg font-light">
          Select how you would like to use Legal Hub
        </p>
      </div>

      {/* tomiwa: Role Cards Container 
          Responsive Layout: Stacked on mobile, side-by-side on tablet/desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        
        {/* tomiwa: Client Selection Card */}
        <button
          onClick={() => onSelect('client')}
          className="group relative p-6 sm:p-8 border-2 border-gray-200 rounded-xl hover:border-gray-900 hover:bg-gray-50 transition-all duration-300 text-left flex flex-col justify-between h-full min-h-[200px]"
        >
          <div className="mb-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              {/* User Icon */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">Client</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              I need legal assistance, consultation, or document review services.
            </p>
          </div>
          <div className="flex items-center text-sm font-semibold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Continue as Client <span className="ml-2">&rarr;</span>
          </div>
        </button>

        {/* tomiwa: Lawyer Selection Card */}
        <button
          onClick={() => onSelect('lawyer')}
          className="group relative p-6 sm:p-8 border-2 border-gray-200 rounded-xl hover:border-gray-900 hover:bg-gray-50 transition-all duration-300 text-left flex flex-col justify-between h-full min-h-[200px]"
        >
          <div className="mb-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              {/* Scale Icon */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">Lawyer</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              I am a legal professional looking to provide services and manage cases.
            </p>
          </div>
          <div className="flex items-center text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Continue as Lawyer <span className="ml-2">&rarr;</span>
          </div>
        </button>

      </div>

      {/* tomiwa: Login Redirection */}
      <div className="text-center">
        <p className="text-gray-600">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onLoginClick}
            className="text-gray-900 hover:text-black font-bold transition-colors duration-200 underline decoration-gray-300 hover:decoration-gray-900"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}



