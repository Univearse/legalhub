// tomiwa: Seal & Availability Hub Component - Upload seal, preview, track usage, manage hours
// Directory: /src/app/components/dashboard/SealAvailabilityHub.jsx
// Professional seal management and availability control interface

'use client';

import { useState } from 'react';
import { 
  ShieldCheckIcon, 
  CloudArrowUpIcon, 
  EyeIcon,
  ClockIcon,
  CalendarDaysIcon,
  ChartBarIcon 
} from '@heroicons/react/24/outline';

export default function SealAvailabilityHub({ isAvailable, onAvailabilityToggle }) {
  // tomiwa: State for seal management
  const [sealUploaded, setSealUploaded] = useState(true); // johnson: Existing seal status
  const [showSealPreview, setShowSealPreview] = useState(false); // tomiwa: New preview functionality
  const [workingHours, setWorkingHours] = useState({ // tomiwa: New working hours management
    start: '09:00',
    end: '17:00',
    timezone: 'WAT'
  });

  // tomiwa: Mock seal usage data
  const sealUsageData = {
    thisMonth: 23,
    lastMonth: 18,
    totalUsage: 156,
    averagePerMonth: 20
  };

  // tomiwa: Handle seal upload
  const handleSealUpload = () => {
    // johnson: Existing seal upload logic would go here
    // tomiwa: Open file picker for seal image upload
    console.log('Opening seal upload...');
  };

  // tomiwa: Handle working hours update
  const handleWorkingHoursUpdate = (field, value) => {
    setWorkingHours(prev => ({
      ...prev,
      [field]: value
    }));
    // johnson: Existing hours update logic would go here
    // tomiwa: Update availability schedule in backend
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200">
      {/* tomiwa: Section header */}
      <div className="px-6 py-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-900">Seal & Availability</h2>
        <p className="text-sm text-slate-600">Manage your seal and working hours</p>
      </div>

      <div className="p-6 space-y-6">
        
        {/* tomiwa: Availability Status Section */}
        <div>
          <h3 className="text-sm font-medium text-slate-900 mb-3">Current Status</h3>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <div>
                <p className="font-medium text-slate-900">
                  {isAvailable ? 'Available' : 'Unavailable'}
                </p>
                <p className="text-sm text-slate-600">
                  {isAvailable ? 'Ready to accept new tasks' : 'Not accepting new tasks'}
                </p>
              </div>
            </div>
            <button
              onClick={onAvailabilityToggle}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isAvailable
                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              {isAvailable ? 'Go Offline' : 'Go Online'}
            </button>
          </div>
        </div>

        {/* tomiwa: Seal Management Section */}
        <div>
          <h3 className="text-sm font-medium text-slate-900 mb-3">Digital Seal</h3>
          
          {sealUploaded ? (
            /* tomiwa: Seal uploaded state */
            <div className="space-y-3">
              {/* tomiwa: Seal preview card */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <ShieldCheckIcon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Seal Active</p>
                    <p className="text-sm text-slate-600">Last updated: 2 weeks ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowSealPreview(!showSealPreview)}
                    className="p-2 text-slate-600 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
                    title="Preview seal"
                  >
                    <EyeIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={handleSealUpload}
                    className="px-3 py-1.5 text-sm text-purple-600 hover:text-purple-700 font-medium"
                  >
                    Update
                  </button>
                </div>
              </div>

              {/* tomiwa: Seal preview (conditionally shown) */}
              {showSealPreview && (
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-center h-24 bg-white rounded border-2 border-dashed border-slate-300">
                    <div className="text-center">
                      <ShieldCheckIcon className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <p className="text-sm text-slate-600">Seal Preview</p>
                    </div>
                  </div>
                </div>
              )}

              {/* tomiwa: Seal usage statistics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <ChartBarIcon className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-900">This Month</span>
                  </div>
                  <p className="text-lg font-semibold text-purple-900">{sealUsageData.thisMonth}</p>
                  <p className="text-xs text-purple-700">+{sealUsageData.thisMonth - sealUsageData.lastMonth} from last month</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <ShieldCheckIcon className="h-4 w-4 text-slate-600" />
                    <span className="text-sm font-medium text-slate-900">Total Usage</span>
                  </div>
                  <p className="text-lg font-semibold text-slate-900">{sealUsageData.totalUsage}</p>
                  <p className="text-xs text-slate-600">Avg: {sealUsageData.averagePerMonth}/month</p>
                </div>
              </div>
            </div>
          ) : (
            /* tomiwa: No seal uploaded state */
            <div className="p-6 border-2 border-dashed border-slate-300 rounded-lg text-center">
              <CloudArrowUpIcon className="h-8 w-8 text-slate-400 mx-auto mb-3" />
              <h4 className="font-medium text-slate-900 mb-2">Upload Your Digital Seal</h4>
              <p className="text-sm text-slate-600 mb-4">
                Upload your official seal to authenticate documents
              </p>
              <button
                onClick={handleSealUpload}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Upload Seal
              </button>
            </div>
          )}
        </div>

        {/* tomiwa: Working Hours Section */}
        <div>
          <h3 className="text-sm font-medium text-slate-900 mb-3">Working Hours</h3>
          <div className="space-y-3">
            
            {/* tomiwa: Current schedule display */}
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <ClockIcon className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">
                  {workingHours.start} - {workingHours.end} {workingHours.timezone}
                </span>
              </div>
              <span className="text-xs text-blue-700 bg-blue-100 px-2 py-1 rounded">
                Monday - Friday
              </span>
            </div>

            {/* tomiwa: Time adjustment controls */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Start Time
                </label>
                <input
                  type="time"
                  value={workingHours.start}
                  onChange={(e) => handleWorkingHoursUpdate('start', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm 
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  End Time
                </label>
                <input
                  type="time"
                  value={workingHours.end}
                  onChange={(e) => handleWorkingHoursUpdate('end', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm 
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* tomiwa: Schedule management actions */}
            <div className="flex items-center justify-between pt-2">
              <button className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700">
                <CalendarDaysIcon className="h-4 w-4" />
                <span>Set Schedule</span>
              </button>
              <button className="text-sm text-slate-600 hover:text-slate-700">
                Reset to Default
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
