'use client';

// tomiwa: Onboarding Checklist Component
// A final step before the dashboard to guide users on what to do next.

import React from 'react';

export default function OnboardingChecklist({ role, onComplete }) {
  const clientSteps = [
    { title: 'Create First Request', description: 'Describe your legal needs to get matched.', done: false },
    { title: 'Complete Profile', description: 'Add your business details and preferences.', done: true },
    { title: 'Verify Phone', description: 'Secure your account with OTP.', done: true },
  ];

  const lawyerSteps = [
    { title: 'Accept First Task', description: 'Review and accept your first client request.', done: false },
    { title: 'Configure Notifications', description: 'Set up email and push alerts for new tasks.', done: false },
    { title: 'Learn to Apply Seals', description: 'Guide on using your digital NBA seal.', done: false },
  ];

  const steps = role === 'client' ? clientSteps : lawyerSteps;

  return (
    <div className="w-full animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          You're All Set!
        </h2>
        <p className="text-gray-600">
          {role === 'client' ? 'Your account is ready. Get started below.' : 'Welcome, Partner. Here is your quick start guide.'}
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden mb-8">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <h3 className="font-bold text-gray-900">
            {role === 'client' ? 'Getting Started Checklist' : 'Partner Dashboard Checklist'}
          </h3>
        </div>
        <div className="divide-y divide-gray-100">
          {steps.map((step, index) => (
            <div key={index} className="p-4 sm:p-6 flex items-start">
              <div className={`
                flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mr-4 mt-0.5
                ${step.done ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400 border-2 border-gray-300'}
              `}>
                {step.done ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <span className="text-xs font-bold">{index + 1}</span>
                )}
              </div>
              <div>
                <h4 className={`text-sm font-bold ${step.done ? 'text-gray-900 line-through decoration-gray-400' : 'text-gray-900'}`}>
                  {step.title}
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onComplete}
        className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg"
      >
        Go to Dashboard
      </button>
    </div>
  );
}
