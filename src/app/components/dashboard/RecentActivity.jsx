// tomiwa: Recent Activity Component - Client messages, document uploads, admin updates, SLA alerts
// Directory: /src/app/components/dashboard/RecentActivity.jsx
// Quiet chronological feed of important activities and notifications

'use client';

import { 
  ChatBubbleLeftIcon, 
  DocumentIcon, 
  ExclamationTriangleIcon,
  UserIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';

export default function RecentActivity({ activities }) {
  // tomiwa: Get activity icon and styling based on activity type
  const getActivityStyles = (type, priority) => {
    switch (type) {
      case 'message':
        return {
          icon: ChatBubbleLeftIcon,
          bg: 'bg-blue-100',
          iconColor: 'text-blue-600',
          borderColor: priority === 'high' ? 'border-l-blue-500' : 'border-l-blue-300'
        };
      case 'document':
        return {
          icon: DocumentIcon,
          bg: 'bg-green-100',
          iconColor: 'text-green-600',
          borderColor: priority === 'high' ? 'border-l-green-500' : 'border-l-green-300'
        };
      case 'admin':
        return {
          icon: ExclamationTriangleIcon,
          bg: 'bg-amber-100',
          iconColor: 'text-amber-600',
          borderColor: priority === 'high' ? 'border-l-amber-500' : 'border-l-amber-300'
        };
      case 'sla':
        return {
          icon: ClockIcon,
          bg: 'bg-red-100',
          iconColor: 'text-red-600',
          borderColor: 'border-l-red-500'
        };
      default:
        return {
          icon: UserIcon,
          bg: 'bg-slate-100',
          iconColor: 'text-slate-600',
          borderColor: 'border-l-slate-300'
        };
    }
  };

  // tomiwa: Format time display for better readability
  const formatTime = (timeString) => {
    // johnson: Existing time formatting logic would be enhanced here
    // tomiwa: In real app, would use proper date formatting library
    return timeString;
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200">
      {/* tomiwa: Section header */}
      <div className="px-6 py-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
            <p className="text-sm text-slate-600">
              Latest updates and notifications
            </p>
          </div>
          
          {/* tomiwa: Activity controls */}
          <div className="flex items-center space-x-2">
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Mark all read
            </button>
            <button className="text-sm text-slate-600 hover:text-slate-700">
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* tomiwa: Activity feed */}
      <div className="max-h-96 overflow-y-auto">
        {activities.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {activities.map((activity) => {
              const styles = getActivityStyles(activity.type, activity.priority);
              const IconComponent = styles.icon;

              return (
                <div
                  key={activity.id}
                  className={`p-4 hover:bg-slate-50 transition-colors border-l-4 ${styles.borderColor}`}
                >
                  {/* tomiwa: Activity item layout */}
                  <div className="flex items-start space-x-3">
                    
                    {/* tomiwa: Activity icon */}
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full ${styles.bg} flex items-center justify-center`}>
                      <IconComponent className={`h-4 w-4 ${styles.iconColor}`} />
                    </div>

                    {/* tomiwa: Activity content */}
                    <div className="flex-1 min-w-0">
                      {/* tomiwa: Activity message */}
                      <p className="text-sm text-slate-900 mb-1">
                        {activity.content}
                      </p>

                      {/* tomiwa: Activity metadata */}
                      <div className="flex items-center space-x-2 text-xs text-slate-500">
                        <span>{formatTime(activity.time)}</span>
                        
                        {/* tomiwa: Priority indicator for high priority items */}
                        {activity.priority === 'high' && (
                          <>
                            <span>•</span>
                            <span className="text-red-600 font-medium">High Priority</span>
                          </>
                        )}
                        
                        {/* tomiwa: Activity type badge */}
                        <span>•</span>
                        <span className="capitalize">{activity.type}</span>
                      </div>
                    </div>

                    {/* tomiwa: Action button for interactive activities */}
                    {(activity.type === 'message' || activity.type === 'document') && (
                      <button className="flex-shrink-0 text-xs text-blue-600 hover:text-blue-700 font-medium">
                        View
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* tomiwa: Empty state */
          <div className="p-8 text-center">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ClockIcon className="h-6 w-6 text-slate-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-900 mb-1">No recent activity</h3>
            <p className="text-xs text-slate-600">
              Activity will appear here as it happens
            </p>
          </div>
        )}
      </div>

      {/* tomiwa: Activity summary footer */}
      <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 rounded-b-lg">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-4 text-slate-600">
            <span>Last 24 hours:</span>
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                <span>{activities.filter(a => a.type === 'message').length} messages</span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                <span>{activities.filter(a => a.type === 'document').length} documents</span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                <span>{activities.filter(a => a.type === 'admin').length} admin updates</span>
              </span>
            </div>
          </div>
          
          {/* tomiwa: View all activity link */}
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            View all →
          </button>
        </div>
      </div>
    </div>
  );
}
