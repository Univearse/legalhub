// tomiwa: Notifications Panel Component - Tasks, deadlines, messages alerts
// Directory: /src/app/components/dashboard/NotificationsPanel.jsx
// Clean notifications interface for alerts related to tasks, deadlines, and messages

'use client';

import { 
  BellIcon, 
  ExclamationTriangleIcon,
  ClockIcon,
  ChatBubbleLeftIcon,
  CheckIcon,
  XMarkIcon 
} from '@heroicons/react/24/outline';

export default function NotificationsPanel({ notifications, onNotificationRead }) {
  // tomiwa: Get notification styling based on type
  const getNotificationStyles = (type) => {
    switch (type) {
      case 'task':
        return {
          icon: BellIcon,
          bg: 'bg-blue-50',
          iconColor: 'text-blue-600',
          borderColor: 'border-l-blue-500'
        };
      case 'deadline':
        return {
          icon: ExclamationTriangleIcon,
          bg: 'bg-red-50',
          iconColor: 'text-red-600',
          borderColor: 'border-l-red-500'
        };
      case 'message':
        return {
          icon: ChatBubbleLeftIcon,
          bg: 'bg-green-50',
          iconColor: 'text-green-600',
          borderColor: 'border-l-green-500'
        };
      case 'sla':
        return {
          icon: ClockIcon,
          bg: 'bg-amber-50',
          iconColor: 'text-amber-600',
          borderColor: 'border-l-amber-500'
        };
      default:
        return {
          icon: BellIcon,
          bg: 'bg-slate-50',
          iconColor: 'text-slate-600',
          borderColor: 'border-l-slate-500'
        };
    }
  };

  // tomiwa: Handle notification actions
  const handleNotificationAction = (notification, action) => {
    if (action === 'read') {
      onNotificationRead(notification.id);
    }
    // johnson: Existing notification action logic would go here
    // tomiwa: Handle different notification actions (view, dismiss, etc.)
  };

  // tomiwa: Mark all notifications as read
  const handleMarkAllRead = () => {
    notifications.forEach(notification => {
      onNotificationRead(notification.id);
    });
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200">
      {/* tomiwa: Section header */}
      <div className="px-6 py-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-semibold text-slate-900">Notifications</h2>
            {notifications.length > 0 && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                {notifications.length}
              </span>
            )}
          </div>
          
          {/* tomiwa: Notification controls */}
          {notifications.length > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* tomiwa: Notifications list */}
      <div className="max-h-80 overflow-y-auto">
        {notifications.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {notifications.map((notification) => {
              const styles = getNotificationStyles(notification.type);
              const IconComponent = styles.icon;

              return (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-slate-50 transition-colors border-l-4 ${styles.borderColor} ${styles.bg}`}
                >
                  {/* tomiwa: Notification item layout */}
                  <div className="flex items-start justify-between">
                    
                    {/* tomiwa: Left section - Icon and content */}
                    <div className="flex items-start space-x-3 flex-1 min-w-0">
                      {/* tomiwa: Notification type icon */}
                      <div className="flex-shrink-0 mt-0.5">
                        <IconComponent className={`h-4 w-4 ${styles.iconColor}`} />
                      </div>

                      {/* tomiwa: Notification content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-900 mb-1 leading-relaxed">
                          {notification.message}
                        </p>
                        
                        {/* tomiwa: Notification metadata */}
                        <div className="flex items-center space-x-2 text-xs text-slate-500">
                          <span>{notification.time}</span>
                          <span>•</span>
                          <span className="capitalize">{notification.type}</span>
                        </div>
                      </div>
                    </div>

                    {/* tomiwa: Right section - Action buttons */}
                    <div className="flex items-center space-x-1 ml-2">
                      {/* tomiwa: Mark as read button */}
                      <button
                        onClick={() => handleNotificationAction(notification, 'read')}
                        className="p-1 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                        title="Mark as read"
                      >
                        <CheckIcon className="h-3 w-3" />
                      </button>

                      {/* tomiwa: Dismiss button */}
                      <button
                        onClick={() => handleNotificationAction(notification, 'dismiss')}
                        className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        title="Dismiss"
                      >
                        <XMarkIcon className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* tomiwa: Action buttons for specific notification types */}
                  {(notification.type === 'task' || notification.type === 'deadline') && (
                    <div className="mt-3 flex items-center space-x-2">
                      <button className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors">
                        View Task
                      </button>
                      {notification.type === 'deadline' && (
                        <button className="px-3 py-1 text-xs bg-amber-100 text-amber-700 rounded hover:bg-amber-200 transition-colors">
                          Extend Deadline
                        </button>
                      )}
                    </div>
                  )}

                  {notification.type === 'message' && (
                    <div className="mt-3">
                      <button className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors">
                        Reply to Message
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* tomiwa: Empty state */
          <div className="p-8 text-center">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BellIcon className="h-6 w-6 text-slate-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-900 mb-1">No notifications</h3>
            <p className="text-xs text-slate-600">
              You're all caught up! Notifications will appear here.
            </p>
          </div>
        )}
      </div>

      {/* tomiwa: Notifications summary footer */}
      <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 rounded-b-lg">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-4 text-slate-600">
            <span>Notification Settings:</span>
            <div className="flex items-center space-x-3">
              <label className="flex items-center space-x-1">
                <input type="checkbox" defaultChecked className="w-3 h-3 text-blue-600 rounded" />
                <span>Tasks</span>
              </label>
              <label className="flex items-center space-x-1">
                <input type="checkbox" defaultChecked className="w-3 h-3 text-blue-600 rounded" />
                <span>Deadlines</span>
              </label>
              <label className="flex items-center space-x-1">
                <input type="checkbox" defaultChecked className="w-3 h-3 text-blue-600 rounded" />
                <span>Messages</span>
              </label>
            </div>
          </div>
          
          {/* tomiwa: Notification preferences link */}
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Preferences →
          </button>
        </div>
      </div>
    </div>
  );
}
