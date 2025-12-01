// tomiwa: Priority Queue Component - Main section showing all assigned tasks
// Directory: /src/app/components/dashboard/PriorityQueue.jsx
// Task management interface with client info, service type, time left, and status

'use client';

import { 
  ClockIcon, 
  ExclamationTriangleIcon, 
  CheckCircleIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline';

export default function PriorityQueue({ tasks, onTaskSelect, selectedTask }) {
  // tomiwa: Get priority color and icon based on task priority and status
  const getPriorityStyles = (priority, status) => {
    if (status === 'urgent') {
      return {
        bg: 'bg-red-50 border-red-200',
        text: 'text-red-700',
        icon: ExclamationTriangleIcon,
        badge: 'bg-red-100 text-red-800'
      };
    }
    
    switch (priority) {
      case 'high':
        return {
          bg: 'bg-orange-50 border-orange-200',
          text: 'text-orange-700',
          icon: ClockIcon,
          badge: 'bg-orange-100 text-orange-800'
        };
      case 'medium':
        return {
          bg: 'bg-blue-50 border-blue-200',
          text: 'text-blue-700',
          icon: ClockIcon,
          badge: 'bg-blue-100 text-blue-800'
        };
      case 'low':
        return {
          bg: 'bg-green-50 border-green-200',
          text: 'text-green-700',
          icon: CheckCircleIcon,
          badge: 'bg-green-100 text-green-800'
        };
      default:
        return {
          bg: 'bg-slate-50 border-slate-200',
          text: 'text-slate-700',
          icon: ClockIcon,
          badge: 'bg-slate-100 text-slate-800'
        };
    }
  };

  // tomiwa: Handle task selection for detailed view
  const handleTaskClick = (task) => {
    onTaskSelect(task);
    // johnson: Existing task selection logic would go here
    // tomiwa: Could navigate to task detail page or open task workspace
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200">
      {/* tomiwa: Section header with task count */}
      <div className="px-6 py-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Priority Queue</h2>
            <p className="text-sm text-slate-600">
              {tasks.length} active task{tasks.length !== 1 ? 's' : ''} assigned
            </p>
          </div>
          
          {/* tomiwa: Queue management actions */}
          <div className="flex items-center space-x-2">
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Sort by deadline
            </button>
            <button className="text-sm text-slate-600 hover:text-slate-700">
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* tomiwa: Task list */}
      <div className="divide-y divide-slate-100">
        {tasks.map((task) => {
          const styles = getPriorityStyles(task.priority, task.status);
          const IconComponent = styles.icon;
          const isSelected = selectedTask?.id === task.id;

          return (
            <div
              key={task.id}
              onClick={() => handleTaskClick(task)}
              className={`p-6 cursor-pointer transition-all duration-200 hover:bg-slate-50 ${
                isSelected ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
              }`}
            >
              {/* tomiwa: Task card layout */}
              <div className="flex items-start justify-between">
                
                {/* tomiwa: Left section - Client and service info */}
                <div className="flex-1 min-w-0">
                  {/* tomiwa: Client name and service type */}
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold text-slate-900 truncate">
                      {task.clientName}
                    </h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles.badge}`}>
                      {task.serviceType}
                    </span>
                  </div>

                  {/* tomiwa: Task description */}
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                    {task.description}
                  </p>

                  {/* tomiwa: Task metadata row */}
                  <div className="flex items-center space-x-4 text-sm">
                    {/* tomiwa: Time remaining with icon */}
                    <div className="flex items-center space-x-1">
                      <ClockIcon className="h-4 w-4 text-slate-400" />
                      <span className={`font-medium ${
                        task.status === 'urgent' ? 'text-red-600' : 'text-slate-600'
                      }`}>
                        {task.timeLeft}
                      </span>
                    </div>

                    {/* tomiwa: Status indicator */}
                    <div className="flex items-center space-x-1">
                      <IconComponent className={`h-4 w-4 ${styles.text}`} />
                      <span className={`capitalize ${styles.text}`}>
                        {task.status.replace('-', ' ')}
                      </span>
                    </div>

                    {/* tomiwa: Priority level */}
                    <span className="text-slate-500">
                      {task.priority} priority
                    </span>
                  </div>
                </div>

                {/* tomiwa: Right section - Action button */}
                <div className="ml-4 flex-shrink-0">
                  <button className="inline-flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700 font-medium group">
                    <span>Open</span>
                    <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* tomiwa: Progress bar for tasks in progress */}
              {task.status === 'in-progress' && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
                    <span>Progress</span>
                    <span>65%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* tomiwa: Empty state when no tasks */}
      {tasks.length === 0 && (
        <div className="p-12 text-center">
          <CheckCircleIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-2">All caught up!</h3>
          <p className="text-slate-600">No pending tasks in your queue.</p>
        </div>
      )}

      {/* tomiwa: Footer with queue summary */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 rounded-b-lg">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span className="text-slate-600">
              Queue Status:
            </span>
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-slate-700">
                  {tasks.filter(t => t.status === 'urgent').length} urgent
                </span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-slate-700">
                  {tasks.filter(t => t.status === 'in-progress').length} in progress
                </span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                <span className="text-slate-700">
                  {tasks.filter(t => t.status === 'pending').length} pending
                </span>
              </span>
            </div>
          </div>
          
          {/* tomiwa: View all tasks link */}
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            View all tasks →
          </button>
        </div>
      </div>
    </div>
  );
}
