import React from 'react';

// tomiwa: Header component for the Lawyer Dashboard
// Includes search bar, notification icon, and user profile with Unsplash image
const Header = ({ toggleSidebar }) => {
  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200">
      {/* Left side: Mobile menu button and Title/Search */}
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="p-1 mr-4 text-gray-500 rounded-md lg:hidden focus:outline-none hover:text-gray-700"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
        
        {/* tomiwa: Search Bar Container
            Responsive visibility:
            - hidden: Hidden by default on mobile to save space
            - md:block: Visible on medium screens and up
        */}
        <div className="relative hidden md:block">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </span>
          <input
            type="text"
            className="w-full py-2 pl-10 pr-4 text-sm text-gray-700 bg-gray-100 border border-transparent rounded-md focus:outline-none focus:bg-white focus:border-gray-300"
            placeholder="Search cases, clients..."
          />
        </div>
      </div>

      {/* Right side: Notifications & Profile */}
      <div className="flex items-center space-x-4">
        <button className="p-1 text-gray-400 transition-colors duration-200 rounded-full hover:text-gray-600 hover:bg-gray-100">
          <span className="sr-only">View notifications</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
          </svg>
        </button>

        <div className="relative flex items-center space-x-2">
            <img
              className="w-8 h-8 rounded-full object-cover border border-gray-200"
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="User avatar"
            />
            <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-700">John Doe</p>
                <p className="text-xs text-gray-500">Partner</p>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

