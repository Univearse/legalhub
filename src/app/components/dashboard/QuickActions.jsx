// tomiwa: Quick Actions Component - New Matter, Upload Document, Apply Seal, View All Tasks
// Directory: /src/app/components/dashboard/QuickActions.jsx
// Minimal action row with four primary lawyer workflow actions

'use client';

import { 
  PlusIcon, 
  DocumentArrowUpIcon, 
  ShieldCheckIcon, 
  ListBulletIcon 
} from '@heroicons/react/24/outline';

export default function QuickActions() {
  // tomiwa: Handle quick action clicks
  const handleNewMatter = () => {
    // johnson: Existing new matter creation logic would go here
    // tomiwa: Navigate to new matter form or open modal
    console.log('Creating new matter...');
  };

  const handleUploadDocument = () => {
    // johnson: Existing document upload logic would go here
    // tomiwa: Open file picker or document upload modal
    console.log('Opening document upload...');
  };

  const handleApplySeal = () => {
    // johnson: Existing seal application logic would go here
    // tomiwa: Navigate to seal application interface
    console.log('Opening seal application...');
  };

  const handleViewAllTasks = () => {
    // johnson: Existing task view logic would go here
    // tomiwa: Navigate to comprehensive task list view
    console.log('Viewing all tasks...');
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6">
      {/* tomiwa: Section header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
        <p className="text-sm text-slate-600">Common tasks and workflows</p>
      </div>

      {/* tomiwa: Actions grid - Responsive layout
          4 columns on desktop, 2 columns on tablet, 1 column on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* tomiwa: New Matter Action */}
        <button
          onClick={handleNewMatter}
          className="flex flex-col items-center p-4 rounded-lg border border-slate-200 
            hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {/* tomiwa: Icon container with background color change on hover */}
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 
            group-hover:bg-blue-200 transition-colors">
            <PlusIcon className="h-6 w-6 text-blue-600" />
          </div>
          
          {/* tomiwa: Action label and description */}
          <h3 className="font-medium text-slate-900 text-sm mb-1">New Matter</h3>
          <p className="text-xs text-slate-600 text-center leading-relaxed">
            Create new case or legal matter
          </p>
        </button>

        {/* tomiwa: Upload Document Action */}
        <button
          onClick={handleUploadDocument}
          className="flex flex-col items-center p-4 rounded-lg border border-slate-200 
            hover:border-green-300 hover:bg-green-50 transition-all duration-200 group
            focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          {/* tomiwa: Icon container with green theme */}
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3 
            group-hover:bg-green-200 transition-colors">
            <DocumentArrowUpIcon className="h-6 w-6 text-green-600" />
          </div>
          
          {/* tomiwa: Action label and description */}
          <h3 className="font-medium text-slate-900 text-sm mb-1">Upload Document</h3>
          <p className="text-xs text-slate-600 text-center leading-relaxed">
            Add files to document library
          </p>
        </button>

        {/* tomiwa: Apply Seal Action */}
        <button
          onClick={handleApplySeal}
          className="flex flex-col items-center p-4 rounded-lg border border-slate-200 
            hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 group
            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
        >
          {/* tomiwa: Icon container with purple theme */}
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3 
            group-hover:bg-purple-200 transition-colors">
            <ShieldCheckIcon className="h-6 w-6 text-purple-600" />
          </div>
          
          {/* tomiwa: Action label and description */}
          <h3 className="font-medium text-slate-900 text-sm mb-1">Apply Seal</h3>
          <p className="text-xs text-slate-600 text-center leading-relaxed">
            Seal and authenticate documents
          </p>
        </button>

        {/* tomiwa: View All Tasks Action */}
        <button
          onClick={handleViewAllTasks}
          className="flex flex-col items-center p-4 rounded-lg border border-slate-200 
            hover:border-amber-300 hover:bg-amber-50 transition-all duration-200 group
            focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
        >
          {/* tomiwa: Icon container with amber theme */}
          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-3 
            group-hover:bg-amber-200 transition-colors">
            <ListBulletIcon className="h-6 w-6 text-amber-600" />
          </div>
          
          {/* tomiwa: Action label and description */}
          <h3 className="font-medium text-slate-900 text-sm mb-1">View All Tasks</h3>
          <p className="text-xs text-slate-600 text-center leading-relaxed">
            Complete task list and queue
          </p>
        </button>

      </div>

      {/* tomiwa: Optional secondary actions row - Hidden on mobile for cleaner look */}
      <div className="hidden lg:flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
        <div className="flex items-center space-x-4 text-sm text-slate-600">
          <span>Recent: Contract Review</span>
          <span>•</span>
          <span>Last Upload: 2 hours ago</span>
        </div>
        
        {/* tomiwa: Quick stats */}
        <div className="flex items-center space-x-4 text-sm">
          <span className="text-slate-600">Today:</span>
          <span className="font-medium text-slate-900">3 completed</span>
          <span className="text-slate-600">•</span>
          <span className="font-medium text-slate-900">5 pending</span>
        </div>
      </div>
    </div>
  );
}
