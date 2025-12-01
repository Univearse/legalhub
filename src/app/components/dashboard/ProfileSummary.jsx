// tomiwa: Profile Summary Component - Name, photo, verification badge, bar number, firm info
// Directory: /src/app/components/dashboard/ProfileSummary.jsx
// Professional lawyer profile display with verification status and credentials

'use client';

import { 
  CheckBadgeIcon, 
  BuildingOfficeIcon, 
  IdentificationIcon,
  PencilIcon,
  StarIcon 
} from '@heroicons/react/24/outline';
import { CheckBadgeIcon as CheckBadgeIconSolid } from '@heroicons/react/24/solid';

export default function ProfileSummary({ profile }) {
  // tomiwa: Handle profile edit action
  const handleEditProfile = () => {
    // johnson: Existing profile edit logic would go here
    // tomiwa: Navigate to profile edit page or open edit modal
    console.log('Opening profile editor...');
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200">
      {/* tomiwa: Section header */}
      <div className="px-6 py-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Profile</h2>
          <button
            onClick={handleEditProfile}
            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit profile"
          >
            <PencilIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* tomiwa: Profile content */}
      <div className="p-6">
        
        {/* tomiwa: Profile header with photo and basic info */}
        <div className="flex items-start space-x-4 mb-6">
          {/* tomiwa: Profile photo */}
          <div className="relative flex-shrink-0">
            <img
              src={profile.photo}
              alt={profile.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-slate-200"
            />
            {/* tomiwa: Verification badge overlay */}
            {profile.verified && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center border-2 border-white">
                <CheckBadgeIconSolid className="h-5 w-5 text-blue-500" />
              </div>
            )}
          </div>

          {/* tomiwa: Name and title */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-lg font-semibold text-slate-900 truncate">
                {profile.name}
              </h3>
              {profile.verified && (
                <CheckBadgeIcon className="h-5 w-5 text-blue-500 flex-shrink-0" />
              )}
            </div>
            
            {/* tomiwa: Specialization */}
            <p className="text-sm text-slate-600 mb-2">
              {profile.specialization}
            </p>
            
            {/* tomiwa: Verification status */}
            <div className="flex items-center space-x-2">
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                profile.verified 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-amber-100 text-amber-800'
              }`}>
                {profile.verified ? 'Verified Lawyer' : 'Pending Verification'}
              </span>
            </div>
          </div>
        </div>

        {/* tomiwa: Professional credentials */}
        <div className="space-y-4">
          
          {/* tomiwa: Bar number */}
          <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <IdentificationIcon className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900">Bar Number</p>
              <p className="text-sm text-slate-600 font-mono">{profile.barNumber}</p>
            </div>
          </div>

          {/* tomiwa: Firm information */}
          <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <BuildingOfficeIcon className="h-4 w-4 text-purple-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900">Law Firm</p>
              <p className="text-sm text-slate-600">{profile.firm}</p>
            </div>
          </div>

          {/* tomiwa: Rating and reviews (if available) */}
          <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <StarIcon className="h-4 w-4 text-amber-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900">Client Rating</p>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`h-3 w-3 ${
                        i < Math.floor(4.8) ? 'text-amber-400 fill-current' : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-600">4.8 (28 reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* tomiwa: Profile completion status */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-blue-900">Profile Completion</h4>
            <span className="text-sm font-semibold text-blue-900">85%</span>
          </div>
          
          {/* tomiwa: Progress bar */}
          <div className="w-full bg-blue-200 rounded-full h-2 mb-3">
            <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: '85%' }}></div>
          </div>
          
          {/* tomiwa: Completion suggestions */}
          <div className="space-y-1 text-xs text-blue-800">
            <p>✓ Profile photo uploaded</p>
            <p>✓ Professional credentials verified</p>
            <p>✓ Specialization areas defined</p>
            <p className="text-blue-600">• Add practice description (+10%)</p>
            <p className="text-blue-600">• Upload additional certifications (+5%)</p>
          </div>
        </div>

        {/* tomiwa: Quick profile actions */}
        <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-200">
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View Public Profile →
          </button>
          <button className="text-sm text-slate-600 hover:text-slate-700">
            Privacy Settings
          </button>
        </div>
      </div>
    </div>
  );
}
