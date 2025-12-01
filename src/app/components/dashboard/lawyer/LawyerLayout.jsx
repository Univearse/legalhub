"use client";

import React, { useState } from 'react';
import { 
  HomeIcon, 
  DocumentTextIcon, 
  ChatBubbleLeftRightIcon, 
  UserCircleIcon,
  CheckBadgeIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  BellIcon,
  Bars3Icon,
  ArrowPathIcon,
  ClipboardDocumentCheckIcon,
  ShieldCheckIcon,
  BriefcaseIcon,
} from '@heroicons/react/24/outline';

// tomiwa: Shared Layout for Lawyer Dashboard Pages
// Includes Sidebar and Header to ensure consistent "black/white/navy" visual language.

export default function LawyerLayout({ children, isAvailable = true }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900 bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar Navigation */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-[#0F172A] text-white transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:inset-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          flex flex-col border-r border-slate-800
        `}
      >
        {/* Logo Area */}
        <div className="flex items-center h-20 px-6 flex-shrink-0">
          <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-white/10 rounded-lg flex items-center justify-center border border-white/20">
                 <BriefcaseIcon className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-wide text-white uppercase">Legal Hub</span>
          </div>
        </div>
        
        {/* Lawyer Profile Preview */}
        <div className="px-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img 
                className="h-12 w-12 rounded-full object-cover border-2 border-slate-700" 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                alt="Lawyer Profile" 
              />
              <span className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-[#0F172A] transition-colors duration-300 ${isAvailable ? 'bg-green-400' : 'bg-gray-400'}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">Deborah Roy</p>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mt-1">
                Verified Partner
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {[
            { name: 'Tasks', icon: ClipboardDocumentCheckIcon, href: '/dashboard/lawyer' },
            { name: 'Documents', icon: DocumentTextIcon, href: '#' },
            { name: 'Messages', icon: ChatBubbleLeftRightIcon, href: '#' },
            { name: 'Seal & Availability', icon: ShieldCheckIcon, href: '/dashboard/lawyer/seal-center' },
            { name: 'Profile', icon: UserCircleIcon, href: '/dashboard/lawyer/availability' },
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`
                flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group
                text-slate-400 hover:text-white hover:bg-slate-800/50
              `}
            >
              <item.icon 
                className="mr-3 h-5 w-5 flex-shrink-0 transition-colors text-slate-500 group-hover:text-white" 
                aria-hidden="true" 
              />
              {item.name}
            </a>
          ))}
        </nav>

        {/* Bottom Link */}
        <div className="p-6 mt-auto">
           <a href="#" className="flex items-center text-sm font-medium text-slate-400 hover:text-white transition-colors group">
              <ArrowPathIcon className="mr-3 h-5 w-5 text-slate-500 group-hover:text-white" />
              Sign Out
           </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-gray-50">
        
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 h-16 px-8 flex items-center justify-between z-10">
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden mr-4">
              <button
                type="button"
                className="p-2 rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                onClick={() => setSidebarOpen(true)}
              >
                <Bars3Icon className="h-6 w-6" />
              </button>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-xl">
               <div className="relative text-gray-400 focus-within:text-gray-600">
                  <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
                    <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <input
                    name="search"
                    id="search"
                    className="block w-full bg-white border border-gray-200 py-2 pl-10 pr-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 rounded-md sm:text-sm"
                    placeholder="Search cases, clients, documents..."
                    type="search"
                  />
              </div>
            </div>

            {/* Notification */}
            <div className="ml-4 flex items-center">
               <button className="relative p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
                  <BellIcon className="h-6 w-6" />
                  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
               </button>
            </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
           <div className="max-w-7xl mx-auto space-y-8">
             {children}
           </div>
        </div>
      </main>
    </div>
  );
}

