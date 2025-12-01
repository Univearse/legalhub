"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronLeftIcon, 
  ClockIcon, 
  BellIcon,
  DevicePhoneMobileIcon,
  ChatBubbleLeftEllipsisIcon,
  CheckIcon
} from '@heroicons/react/24/outline';
import LawyerLayout from '@/app/components/dashboard/lawyer/LawyerLayout';

// tomiwa: Availability & Profile Page
// Manage real-time status, working hours, and notifications.

export default function AvailabilityPage() {
  const [isAvailable, setIsAvailable] = useState(true);
  const [saved, setSaved] = useState(false);

  // Simulated save
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <LawyerLayout isAvailable={isAvailable}>
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb & Header */}
        <div className="mb-6 flex justify-between items-center">
           <div>
              <Link href="/dashboard/lawyer" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4 transition-colors">
                <ChevronLeftIcon className="h-4 w-4 mr-1" />
                Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Availability & Profile</h1>
              <p className="mt-1 text-gray-500">Manage your presence and communication preferences.</p>
           </div>
           {saved && (
              <div className="flex items-center text-green-600 bg-green-50 px-4 py-2 rounded-lg border border-green-100 animate-fade-in">
                 <CheckIcon className="h-5 w-5 mr-2" />
                 Saved Successfully
              </div>
           )}
        </div>

        <div className="space-y-6">
           
           {/* 1. Real-time Status Card */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                 <div className="flex items-center space-x-4">
                    <div className={`h-12 w-12 rounded-full flex items-center justify-center ${isAvailable ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                       <div className={`h-4 w-4 rounded-full ${isAvailable ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                    </div>
                    <div>
                       <h3 className="text-lg font-medium text-gray-900">Real-time Status</h3>
                       <p className="text-sm text-gray-500">{isAvailable ? 'You are online and accepting new instant requests.' : 'You are set to away. Notifications will be queued.'}</p>
                    </div>
                 </div>
                 <button 
                    onClick={() => { setIsAvailable(!isAvailable); handleSave(); }}
                    className={`relative inline-flex h-8 w-14 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${isAvailable ? 'bg-green-500' : 'bg-gray-200'}`}
                 >
                    <span className={`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isAvailable ? 'translate-x-6' : 'translate-x-0'}`} />
                 </button>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* 2. Working Hours */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                 <div className="flex items-center mb-4">
                    <ClockIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <h3 className="text-lg font-medium text-gray-900">Standard Hours</h3>
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center">
                       <span className="text-sm text-gray-700">Time Zone</span>
                       <span className="text-sm font-medium text-gray-900">Eastern Time (US & Canada)</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">Start Time</label>
                          <input type="time" defaultValue="09:00" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2" />
                       </div>
                       <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">End Time</label>
                          <input type="time" defaultValue="17:00" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2" />
                       </div>
                    </div>
                    <div className="flex items-center pt-2">
                       <input id="auto-away" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" defaultChecked />
                       <label htmlFor="auto-away" className="ml-2 block text-sm text-gray-900">
                          Auto-set to "Away" outside these hours
                       </label>
                    </div>
                 </div>
              </div>

              {/* 3. Notifications */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                 <div className="flex items-center mb-4">
                    <BellIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <h3 className="text-lg font-medium text-gray-900">Notification Channels</h3>
                 </div>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between py-2">
                       <div className="flex items-center">
                          <DevicePhoneMobileIcon className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                             <p className="text-sm font-medium text-gray-900">Push Notifications</p>
                             <p className="text-xs text-gray-500">Mobile app alerts</p>
                          </div>
                       </div>
                       <button className="bg-indigo-600 relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none">
                          <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out" />
                       </button>
                    </div>
                    <div className="border-t border-gray-100" />
                    <div className="flex items-center justify-between py-2">
                       <div className="flex items-center">
                          <ChatBubbleLeftEllipsisIcon className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                             <p className="text-sm font-medium text-gray-900">SMS Alerts</p>
                             <p className="text-xs text-gray-500">Urgent matters only</p>
                          </div>
                       </div>
                       <button className="bg-gray-200 relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none">
                          <span className="translate-x-0 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out" />
                       </button>
                    </div>
                 </div>
              </div>

           </div>

           {/* Save Action */}
           <div className="flex justify-end pt-4">
              <button 
                 onClick={handleSave}
                 className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
              >
                 Save Changes
              </button>
           </div>

        </div>
      </div>
    </LawyerLayout>
  );
}

