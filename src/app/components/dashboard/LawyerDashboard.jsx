// tomiwa: Main Lawyer Dashboard Component - Complete Professional Interface
// Directory: /src/app/components/dashboard/LawyerDashboard.jsx
// Comprehensive dashboard with all requested features for lawyer workflow management

'use client';

import { useState, useEffect } from 'react';
import TopBar from './TopBar';
import QuickActions from './QuickActions';
import PriorityQueue from './PriorityQueue';
import RecentActivity from './RecentActivity';
import DocumentLibrary from './DocumentLibrary';
import SealAvailabilityHub from './SealAvailabilityHub';
import PerformanceOverview from './PerformanceOverview';
import ProfileSummary from './ProfileSummary';
import NotificationsPanel from './NotificationsPanel';

export default function LawyerDashboard() {
  // tomiwa: State management for dashboard data and interactions
  const [isAvailable, setIsAvailable] = useState(true); // johnson: Existing availability state
  const [searchQuery, setSearchQuery] = useState(''); // tomiwa: New search functionality
  const [notifications, setNotifications] = useState([]); // tomiwa: New notifications state
  const [selectedTask, setSelectedTask] = useState(null); // tomiwa: New task selection state

  // tomiwa: Mock data for demonstration - in real app, this would come from API
  const [dashboardData, setDashboardData] = useState({
    slaMetrics: {
      onTime: 94,
      avgTurnaround: '2.3 days',
      pending: 7
    },
    tasks: [
      {
        id: 1,
        clientName: 'Adebayo Industries Ltd',
        serviceType: 'Contract Review',
        timeLeft: '4h 23m',
        status: 'urgent',
        priority: 'high',
        description: 'Commercial lease agreement review'
      },
      {
        id: 2,
        clientName: 'Mrs. Funmi Okafor',
        serviceType: 'Legal Opinion',
        timeLeft: '1d 12h',
        status: 'in-progress',
        priority: 'medium',
        description: 'Property dispute legal opinion'
      },
      {
        id: 3,
        clientName: 'TechStart Nigeria',
        serviceType: 'Document Drafting',
        timeLeft: '3d 8h',
        status: 'pending',
        priority: 'low',
        description: 'Employment contract templates'
      }
    ],
    recentActivity: [
      {
        id: 1,
        type: 'message',
        content: 'New message from Adebayo Industries Ltd',
        time: '5 minutes ago',
        priority: 'high'
      },
      {
        id: 2,
        type: 'document',
        content: 'Document uploaded: Contract_Draft_v2.pdf',
        time: '23 minutes ago',
        priority: 'medium'
      },
      {
        id: 3,
        type: 'admin',
        content: 'SLA deadline approaching for Case #2024-001',
        time: '1 hour ago',
        priority: 'high'
      }
    ],
    documents: [
      {
        id: 1,
        name: 'Commercial_Lease_Agreement.pdf',
        type: 'draft',
        client: 'Adebayo Industries Ltd',
        lastModified: '2 hours ago',
        size: '2.4 MB'
      },
      {
        id: 2,
        name: 'Legal_Opinion_Property.pdf',
        type: 'in-review',
        client: 'Mrs. Funmi Okafor',
        lastModified: '1 day ago',
        size: '1.8 MB'
      }
    ],
    performance: {
      completedTasks: 156,
      slaCompliance: 94,
      avgTurnaround: 2.3,
      clientSatisfaction: 4.8
    },
    profile: {
      name: 'Barrister Olumide Adeyemi',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      verified: true,
      barNumber: 'NBA/2018/12345',
      firm: 'Adeyemi & Associates',
      specialization: 'Corporate & Commercial Law'
    }
  });

  // tomiwa: Effect for loading dashboard data (simulated)
  useEffect(() => {
    // johnson: Existing data loading logic would go here
    // tomiwa: In real implementation, fetch data from API
    const loadDashboardData = async () => {
      // Simulate API call
      setTimeout(() => {
        setNotifications([
          { id: 1, type: 'task', message: 'New urgent task assigned', time: '2 min ago' },
          { id: 2, type: 'deadline', message: 'SLA deadline in 4 hours', time: '15 min ago' },
          { id: 3, type: 'message', message: '3 new client messages', time: '1 hour ago' }
        ]);
      }, 1000);
    };

    loadDashboardData();
  }, []);

  // tomiwa: Handle search functionality
  const handleSearch = (query) => {
    setSearchQuery(query);
    // johnson: Existing search logic would be implemented here
    // tomiwa: Filter tasks, documents, and activities based on search query
  };

  // tomiwa: Handle availability toggle
  const handleAvailabilityToggle = () => {
    setIsAvailable(!isAvailable);
    // johnson: Existing availability update logic
    // tomiwa: Update availability status in backend
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* tomiwa: Top Navigation Bar - Universal search, availability, SLA metrics */}
      <TopBar 
        isAvailable={isAvailable}
        onAvailabilityToggle={handleAvailabilityToggle}
        onSearch={handleSearch}
        searchQuery={searchQuery}
        slaMetrics={dashboardData.slaMetrics}
      />

      {/* tomiwa: Main Dashboard Content Area */}
      <div className="px-4 py-6 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* tomiwa: Quick Actions Row - New Matter, Upload Document, Apply Seal, View All Tasks */}
        <QuickActions />

        {/* tomiwa: Main Dashboard Grid Layout 
            Responsive grid that stacks on mobile, side-by-side on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* tomiwa: Left Column - Priority Queue and Recent Activity */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* tomiwa: Priority Queue - Main section showing all assigned tasks */}
            <PriorityQueue 
              tasks={dashboardData.tasks}
              onTaskSelect={setSelectedTask}
              selectedTask={selectedTask}
            />

            {/* tomiwa: Recent Activity Panel - Client messages, uploads, admin updates */}
            <RecentActivity 
              activities={dashboardData.recentActivity}
            />

            {/* tomiwa: Document Library - Drafts, in-review, completed, sealed */}
            <DocumentLibrary 
              documents={dashboardData.documents}
            />

          </div>

          {/* tomiwa: Right Column - Profile, Performance, Seal Hub, Notifications */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* tomiwa: Profile Summary - Name, photo, verification, bar number, firm */}
            <ProfileSummary 
              profile={dashboardData.profile}
            />

            {/* tomiwa: Performance Overview - Completed tasks, SLA compliance, turnaround */}
            <PerformanceOverview 
              performance={dashboardData.performance}
            />

            {/* tomiwa: Seal & Availability Hub - Upload seal, preview, track usage, hours */}
            <SealAvailabilityHub 
              isAvailable={isAvailable}
              onAvailabilityToggle={handleAvailabilityToggle}
            />

            {/* tomiwa: Notifications Panel - Tasks, deadlines, messages alerts */}
            <NotificationsPanel 
              notifications={notifications}
              onNotificationRead={(id) => {
                setNotifications(prev => prev.filter(n => n.id !== id));
              }}
            />

          </div>
        </div>
      </div>
    </div>
  );
}
