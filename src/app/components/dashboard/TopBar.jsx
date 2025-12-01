// tomiwa: Top Bar Component - Universal search, availability toggle, SLA metrics
// Directory: /src/app/components/dashboard/TopBar.jsx
// Clean professional header with search functionality and key metrics

'use client';

import { useState } from 'react';
import { MagnifyingGlassIcon, BellIcon, Cog6ToothIcon } from '@heroicons/react/24/outline';

export default function TopBar({ 
  isAvailable, 
  onAvailabilityToggle, 
  onSearch, 
  searchQuery, 
  slaMetrics 
}) {
  // tomiwa: Local state for search input focus
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // tomiwa: Handle search input changes
  const handleSearchChange = (e) => {
    onSearch(e.target.value);
  };

  return (
    <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
      {/* tomiwa: Main top bar container with responsive padding */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16">
          
          {/* tomiwa: Left Section - Logo and Navigation */}
          <div className="flex items-center space-x-6">
            {/* tomiwa: Legal Hub Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-slate-900 rounded flex items-center justify-center">
                <span className="text-white font-serif font-bold text-sm">L</span>
              </div>
              <span className="font-semibold text-slate-900 hidden sm:block">Legal Hub</span>
            </div>

            {/* tomiwa: Dashboard Title */}
            <div className="hidden md:block">
              <h1 className="text-lg font-medium text-slate-900">Dashboard</h1>
            </div>
          </div>

          {/* tomiwa: Center Section - Universal Search */}
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              {/* tomiwa: Search input with icon and focus states */}
              <div className={`relative transition-all duration-200 ${
                isSearchFocused ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
              }`}>
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search tasks, clients, documents..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm 
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                    placeholder-slate-400 bg-slate-50 focus:bg-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* tomiwa: Right Section - SLA Metrics, Availability Toggle, Actions */}
          <div className="flex items-center space-x-4">
            
            {/* tomiwa: SLA Metrics Display - Hidden on mobile for space */}
            <div className="hidden lg:flex items-center space-x-4 text-sm">
              {/* tomiwa: On-time delivery percentage */}
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-slate-600">SLA: {slaMetrics.onTime}%</span>
              </div>
              
              {/* tomiwa: Average turnaround time */}
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-slate-600">Avg: {slaMetrics.avgTurnaround}</span>
              </div>
              
              {/* tomiwa: Pending tasks count */}
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-slate-600">Pending: {slaMetrics.pending}</span>
              </div>
            </div>

            {/* tomiwa: Availability Toggle Switch */}
            <div className="flex items-center space-x-3">
              <span className="text-sm text-slate-600 hidden sm:block">Available</span>
              <button
                onClick={onAvailabilityToggle}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isAvailable ? 'bg-green-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAvailable ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* tomiwa: Notification Bell */}
            <button className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
              <BellIcon className="h-5 w-5" />
              {/* tomiwa: Notification badge */}
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </button>

            {/* tomiwa: Settings/Profile Menu */}
            <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
              <Cog6ToothIcon className="h-5 w-5" />
            </button>

          </div>
        </div>

        {/* tomiwa: Mobile SLA Metrics Bar - Shown only on small screens */}
        <div className="lg:hidden border-t border-slate-100 py-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span className="text-slate-600">SLA: {slaMetrics.onTime}%</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
              <span className="text-slate-600">Avg: {slaMetrics.avgTurnaround}</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
              <span className="text-slate-600">Pending: {slaMetrics.pending}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
