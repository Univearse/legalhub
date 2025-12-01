// tomiwa: Performance Overview Component - Completed tasks, SLA compliance, turnaround time
// Directory: /src/app/components/dashboard/PerformanceOverview.jsx
// Professional metrics display with key performance indicators

'use client';

import { 
  CheckCircleIcon, 
  ClockIcon, 
  ChartBarIcon,
  StarIcon,
  TrendingUpIcon,
  TrendingDownIcon 
} from '@heroicons/react/24/outline';

export default function PerformanceOverview({ performance }) {
  // tomiwa: Calculate performance trends (mock data for demonstration)
  const trends = {
    completedTasks: { direction: 'up', percentage: 12 }, // johnson: Existing trend calculation logic
    slaCompliance: { direction: 'up', percentage: 3 }, // tomiwa: New trend tracking
    avgTurnaround: { direction: 'down', percentage: 8 }, // tomiwa: Improvement in turnaround (down is good)
    clientSatisfaction: { direction: 'up', percentage: 5 }
  };

  // tomiwa: Get trend icon and styling
  const getTrendIcon = (direction, percentage) => {
    const isPositive = direction === 'up';
    const IconComponent = isPositive ? TrendingUpIcon : TrendingDownIcon;
    const colorClass = isPositive ? 'text-green-600' : 'text-red-600';
    
    return (
      <div className={`flex items-center space-x-1 ${colorClass}`}>
        <IconComponent className="h-3 w-3" />
        <span className="text-xs font-medium">{percentage}%</span>
      </div>
    );
  };

  // tomiwa: Performance metrics configuration
  const metrics = [
    {
      id: 'completed',
      label: 'Completed Tasks',
      value: performance.completedTasks,
      icon: CheckCircleIcon,
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200',
      trend: trends.completedTasks,
      description: 'This month'
    },
    {
      id: 'sla',
      label: 'SLA Compliance',
      value: `${performance.slaCompliance}%`,
      icon: ChartBarIcon,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      trend: trends.slaCompliance,
      description: 'On-time delivery'
    },
    {
      id: 'turnaround',
      label: 'Avg Turnaround',
      value: `${performance.avgTurnaround}d`,
      icon: ClockIcon,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      trend: trends.avgTurnaround,
      description: 'Days per task'
    },
    {
      id: 'satisfaction',
      label: 'Client Rating',
      value: performance.clientSatisfaction,
      icon: StarIcon,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      trend: trends.clientSatisfaction,
      description: 'Out of 5.0'
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-slate-200">
      {/* tomiwa: Section header */}
      <div className="px-6 py-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Performance Overview</h2>
            <p className="text-sm text-slate-600">Key metrics and statistics</p>
          </div>
          
          {/* tomiwa: Time period selector */}
          <select className="text-sm border border-slate-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>This Month</option>
            <option>Last Month</option>
            <option>Last 3 Months</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      {/* tomiwa: Metrics grid */}
      <div className="p-6">
        <div className="grid grid-cols-1 gap-4">
          {metrics.map((metric) => {
            const IconComponent = metric.icon;
            
            return (
              <div
                key={metric.id}
                className={`p-4 rounded-lg border ${metric.bg} ${metric.border}`}
              >
                {/* tomiwa: Metric header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <IconComponent className={`h-4 w-4 ${metric.color}`} />
                    <span className="text-sm font-medium text-slate-900">
                      {metric.label}
                    </span>
                  </div>
                  {/* tomiwa: Trend indicator */}
                  {getTrendIcon(metric.trend.direction, metric.trend.percentage)}
                </div>

                {/* tomiwa: Metric value and description */}
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold text-slate-900 mb-1">
                      {metric.value}
                    </p>
                    <p className="text-xs text-slate-600">
                      {metric.description}
                    </p>
                  </div>
                  
                  {/* tomiwa: Mini progress indicator for percentage metrics */}
                  {metric.id === 'sla' && (
                    <div className="w-16">
                      <div className="w-full bg-slate-200 rounded-full h-1.5">
                        <div 
                          className="bg-blue-500 h-1.5 rounded-full transition-all duration-300" 
                          style={{ width: `${performance.slaCompliance}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* tomiwa: Performance summary */}
        <div className="mt-6 p-4 bg-slate-50 rounded-lg">
          <h3 className="text-sm font-medium text-slate-900 mb-3">Monthly Summary</h3>
          
          {/* tomiwa: Summary stats grid */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Tasks Completed:</span>
              <span className="font-medium text-slate-900">{performance.completedTasks}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">On-Time Rate:</span>
              <span className="font-medium text-slate-900">{performance.slaCompliance}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Avg Response:</span>
              <span className="font-medium text-slate-900">4.2 hours</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Client Reviews:</span>
              <span className="font-medium text-slate-900">28 reviews</span>
            </div>
          </div>

          {/* tomiwa: Performance insights */}
          <div className="mt-4 pt-3 border-t border-slate-200">
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Great performance!</strong> You're exceeding SLA targets and maintaining high client satisfaction. 
                Consider taking on more complex cases to further grow your practice.
              </p>
            </div>
          </div>
        </div>

        {/* tomiwa: Quick action buttons */}
        <div className="mt-4 flex items-center justify-between">
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View Detailed Report →
          </button>
          <button className="text-sm text-slate-600 hover:text-slate-700">
            Export Data
          </button>
        </div>
      </div>
    </div>
  );
}
