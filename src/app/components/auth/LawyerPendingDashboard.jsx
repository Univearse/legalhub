'use client';

// tomiwa: Lawyer Pending Dashboard Component
// A restricted dashboard view for lawyers awaiting manual verification.
// Shows read-only profile and task inbox preview.

import React from 'react';

export default function LawyerPendingDashboard({ onLogout }) {
  return (
    <div className="w-full animate-fade-in">
      
      {/* Status Banner */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-8 rounded-r-lg">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-amber-700">
              <span className="font-bold">Account Pending Approval.</span> Your profile is currently under review. You have limited access.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Read-Only Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden opacity-75">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">My Profile</h3>
              <span className="px-2 py-0.5 bg-gray-200 text-gray-600 text-xs rounded uppercase font-semibold">Read Only</span>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-xl">
                  JD
                </div>
                <div>
                  <p className="font-bold text-gray-900">Jane Doe</p>
                  <p className="text-sm text-gray-500">Doe & Partners Legal</p>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100">
                 <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Contact</p>
                 <p className="text-sm text-gray-600">jane.doe@example.com</p>
                 <p className="text-sm text-gray-600">+234 800 000 0000</p>
              </div>
              <div className="pt-4 border-t border-gray-100">
                 <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Credentials</p>
                 <p className="text-sm text-gray-600">Status: <span className="text-amber-600 font-medium">Pending Verification</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Task Inbox Preview (Blurred/Locked) */}
        <div className="lg:col-span-2">
           <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden relative">
             
             <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">Upcoming Tasks</h3>
              <span className="text-xs text-gray-500">Preview Mode</span>
            </div>

            <div className="p-0">
              {/* Blurred Content Overlay */}
              <div className="absolute inset-0 top-14 bg-white/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center text-center p-8">
                 <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3 text-gray-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                 </div>
                 <h4 className="text-lg font-bold text-gray-900 mb-1">Inbox Locked</h4>
                 <p className="text-gray-500 max-w-sm">
                   You will be able to view and accept client requests once your verification is approved.
                 </p>
              </div>

              {/* Dummy Blurred Items */}
              <div className="divide-y divide-gray-100 opacity-30">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-6 flex justify-between items-center">
                    <div>
                       <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                       <div className="h-3 w-48 bg-gray-100 rounded"></div>
                    </div>
                    <div className="h-8 w-20 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            </div>

           </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button 
          onClick={onLogout}
          className="text-sm text-gray-500 hover:text-gray-900 underline"
        >
          Sign Out
        </button>
      </div>

    </div>
  );
}



