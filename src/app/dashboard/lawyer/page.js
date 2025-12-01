"use client";

import React, { useState } from 'react';
import Link from 'next/link'; // tomiwa: Import Link for navigation
import { 
  DocumentTextIcon, 
  ClockIcon, 
  PlusIcon, 
  ArrowUpTrayIcon, 
  ShieldCheckIcon, 
  BoltIcon, 
  ChevronRightIcon, 
  PencilIcon
} from '@heroicons/react/24/outline';
import LawyerLayout from '@/app/components/dashboard/lawyer/LawyerLayout'; // tomiwa: Import shared layout

// tomiwa: Lawyer Dashboard Page
// This component implements the main dashboard widgets, using the shared LawyerLayout for sidebar/header.

export default function LawyerDashboardPage() {
  // tomiwa: State for availability toggle (local to dashboard view)
  const [isAvailable, setIsAvailable] = useState(true);

  // Mock data for tasks
  const tasks = [
    { id: 1, client: 'TechCorp Inc.', service: 'Contract Review', timeLeft: '1h 30m', status: 'Urgent', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', type: 'Review', color: 'bg-red-500' },
    { id: 2, client: 'Sarah Connor', service: 'Estate Planning', timeLeft: '4h 15m', status: 'In Progress', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', type: 'Draft', color: 'bg-amber-400' },
    { id: 3, client: 'Estate of J. Doe', service: 'Will Drafting', timeLeft: '1d', status: 'Pending', avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', type: 'Draft', color: 'bg-emerald-500' },
    { id: 4, client: 'StartUp LLC', service: 'IP Agreement', timeLeft: '2d', status: 'On Track', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', type: 'Review', color: 'bg-emerald-500' },
    { id: 5, client: 'Cyberdyne Sys', service: 'NDA Review', timeLeft: '45m', status: 'Urgent', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', type: 'Review', color: 'bg-red-500' },
  ];

  // Mock data for recent messages
  const messages = [
    { id: 1, sender: 'TechCorp Legal', message: 'Can we expedite the review process for the merger?', time: '10m ago', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    { id: 2, sender: 'Sarah Connor', message: 'Sent the additional docs you requested yesterday.', time: '1h ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    { id: 3, sender: 'Paralegal Mike', message: 'Draft is ready for your approval.', time: '3h ago', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  ];

  // tomiwa: Quick Tabs Data with Routes
  const quickTabs = [
    { name: 'New Matter', icon: PlusIcon, href: '/dashboard/lawyer/new-matter' },
    { name: 'Upload Document', icon: ArrowUpTrayIcon, href: '/dashboard/lawyer/upload-document' },
    { name: 'Apply Seal', icon: ShieldCheckIcon, href: '/dashboard/lawyer/seal-center' },
    { name: 'Set Availability', icon: ClockIcon, href: '/dashboard/lawyer/availability' },
  ];

  return (
    <LawyerLayout isAvailable={isAvailable}>
      
      {/* Greeting & Top Stats Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Good Morning, Deborah</h1>
          <p className="mt-1 text-gray-500">Let's maintain that <span className="font-medium text-gray-900">2-hour turnaround</span> today.</p>
        </div>

        {/* Status Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex items-center divide-x divide-gray-100">
           {/* Availability Toggle */}
           <div className="px-4 flex items-center space-x-3">
             <button 
               onClick={() => setIsAvailable(!isAvailable)}
               className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${isAvailable ? 'bg-emerald-500' : 'bg-gray-200'}`}
             >
               <span className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isAvailable ? 'translate-x-5' : 'translate-x-0'}`} />
             </button>
             <span className="text-sm font-medium text-gray-700">{isAvailable ? 'Available' : 'Away'}</span>
           </div>
           
           {/* SLA Stat */}
           <div className="px-6 flex items-center space-x-3">
              <div className="p-2 rounded-full bg-gray-50 text-gray-600">
                <ClockIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Today's SLA</p>
                <p className="text-sm font-bold text-gray-900">98% On Time</p>
              </div>
           </div>

           {/* Turnaround Stat */}
           <div className="px-6 flex items-center space-x-3">
              <div className="p-2 rounded-full bg-blue-50 text-blue-600">
                <BoltIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Avg. Turnaround</p>
                <p className="text-sm font-bold text-gray-900">1h 45m</p>
              </div>
           </div>
        </div>
      </div>

      {/* Quick Action Tabs (Navigational) */}
      <div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {quickTabs.map((tab) => (
             <Link 
               key={tab.name}
               href={tab.href}
               className="group flex items-center justify-center md:justify-start p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-indigo-300 hover:shadow-md transition-all duration-200"
             >
               <div className="flex-shrink-0 p-1.5 rounded-md bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100 group-hover:text-indigo-700 transition-colors">
                 <tab.icon className="h-4 w-4" aria-hidden="true" />
               </div>
               <span className="ml-2.5 text-sm font-medium text-gray-700 group-hover:text-gray-900">{tab.name}</span>
             </Link>
           ))}
        </div>
      </div>

      {/* Stats Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* New Requests */}
         <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-sm font-medium text-gray-500">New Requests</p>
               <p className="text-4xl font-bold text-gray-900 mt-2">5</p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
               <DocumentTextIcon className="h-6 w-6" />
            </div>
         </div>
         {/* In Progress */}
         <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-sm font-medium text-gray-500">In Progress</p>
               <p className="text-4xl font-bold text-gray-900 mt-2">3</p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500">
               <PencilIcon className="h-6 w-6" />
            </div>
         </div>
         {/* Due Soon */}
         <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-sm font-medium text-gray-500">Due Soon (&lt;2h)</p>
               <p className="text-4xl font-bold text-red-600 mt-2">2</p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-red-50 flex items-center justify-center text-red-500">
               <ClockIcon className="h-6 w-6" />
            </div>
         </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Priority Queue Table */}
        <div className="lg:col-span-2 space-y-4">
           <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Priority Queue</h2>
              <span className="text-sm text-gray-500">Sorted by urgency</span>
           </div>
           
           <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
             <div className="overflow-x-auto">
               <table className="min-w-full">
                 <thead className="bg-gray-50/50 border-b border-gray-100">
                   <tr>
                     <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Client</th>
                     <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Service Type</th>
                     <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Time Left</th>
                     <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                     <th scope="col" className="relative px-6 py-4">
                       <span className="sr-only">Action</span>
                     </th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100 bg-white">
                   {tasks.map((task) => (
                     <tr key={task.id} className="group hover:bg-gray-50 transition-colors">
                       <td className="px-6 py-4 whitespace-nowrap">
                         <div className="flex items-center">
                           <span className={`h-2 w-2 rounded-full ${task.color} mr-3`}></span>
                           <span className="text-sm font-semibold text-gray-900">{task.client}</span>
                         </div>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap">
                         <div className="flex items-center">
                           <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 mr-2">
                             {task.type}
                           </span>
                           <span className="text-sm text-gray-500">{task.service}</span>
                         </div>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap">
                         <span className={`text-sm font-bold ${
                           task.timeLeft.includes('m') && !task.timeLeft.includes('d') && parseInt(task.timeLeft) < 60 ? 'text-red-600' : 
                           task.timeLeft.includes('1h') ? 'text-red-600' : 'text-amber-600'
                         }`}>
                           {task.timeLeft}
                         </span>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap">
                         <span className={`
                           inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
                           ${task.status === 'Urgent' ? 'bg-red-100 text-red-700' : 
                             task.status === 'In Progress' ? 'bg-amber-100 text-amber-800' :
                             task.status === 'Pending' ? 'bg-emerald-100 text-emerald-800' : 
                             'bg-emerald-100 text-emerald-800'}
                         `}>
                           {task.status}
                         </span>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                         <ChevronRightIcon className="h-5 w-5 text-gray-300 group-hover:text-gray-500" />
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
           </div>
        </div>

        {/* Right: Recent Messages */}
        <div className="lg:col-span-1 space-y-4">
           <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Recent Messages</h2>
              <button className="text-sm font-medium text-gray-500 hover:text-gray-900">View All</button>
           </div>

           <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2">
              {messages.map((msg) => (
                <div key={msg.id} className="flex items-start p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                   <img className="h-10 w-10 rounded-full object-cover" src={msg.avatar} alt="" />
                   <div className="ml-3 flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-1">
                         <p className="text-sm font-bold text-gray-900 truncate">{msg.sender}</p>
                         <span className="text-xs text-gray-400">{msg.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                         {msg.message}
                      </p>
                   </div>
                </div>
              ))}
           </div>
        </div>

      </div>
    </LawyerLayout>
  );
}
