'use client';

// johnson: Auth Form Orchestrator
// tomiwa: Refactored to handle multi-step extended authentication flow
// Manages state transitions between Role Selection, Signup, OTP, Onboarding, and Dashboard routing.

import React, { useState } from 'react';
import RoleSelection from './auth/RoleSelection';
import SignupForm from './auth/SignupForm';
import OTPVerification from './auth/OTPVerification';
import ClientOnboarding from './auth/ClientOnboarding';
import ClientFirstRequest from './auth/ClientFirstRequest';
import LawyerVerification from './auth/LawyerVerification';
import LawyerOnboarding from './auth/LawyerOnboarding';
import LawyerPendingDashboard from './auth/LawyerPendingDashboard';
import OnboardingChecklist from './auth/OnboardingChecklist';
import LoginForm from './auth/LoginForm';

export default function AuthForm() {
  // State Machine
  // Steps: 'LOGIN', 'ROLE_SELECTION', 'SIGNUP_FORM', 'OTP_VERIFICATION', 
  //        'CLIENT_PROFILE', 'CLIENT_FIRST_REQUEST', 
  //        'LAWYER_SUBMITTED', 'LAWYER_ONBOARDING', 'LAWYER_PENDING', 
  //        'CHECKLIST'
  const [currentStep, setCurrentStep] = useState('LOGIN'); 
  
  // User Data State
  const [userRole, setUserRole] = useState(null); // 'client' or 'lawyer'
  const [userEmail, setUserEmail] = useState('');
  const [userData, setUserData] = useState({}); // Stores accumulated data

  // --- Navigation Handlers ---

  // 1. Go to Signup (Role Selection)
  const goToSignup = () => {
    setCurrentStep('ROLE_SELECTION');
    setUserRole(null);
  };

  // 2. Go to Login
  const goToLogin = () => {
    setCurrentStep('LOGIN');
  };

  // 3. Role Selected -> Go to Signup Form
  const handleRoleSelect = (role) => {
    setUserRole(role);
    setCurrentStep('SIGNUP_FORM');
  };

  // 4. Signup Submitted
  // Clients -> OTP
  // Lawyers -> Verification Submitted (Skip OTP as per requirement)
  const handleSignupSubmit = (data) => {
    setUserData({ ...userData, ...data });
    setUserEmail(data.email);
    
    if (data.role === 'client') {
      setCurrentStep('OTP_VERIFICATION');
    } else {
      setCurrentStep('LAWYER_SUBMITTED');
    }
  };

  // 5. OTP Verified (Clients only) -> Profile Completion
  const handleOTPVerified = () => {
    setCurrentStep('CLIENT_PROFILE');
  };

  // 6. Client Profile Complete -> First Request
  const handleClientProfileComplete = (data) => {
    setUserData({ ...userData, ...data });
    setCurrentStep('CLIENT_FIRST_REQUEST');
  };

  // 7. Client First Request Complete -> Checklist
  const handleClientRequestComplete = (data) => {
    setUserData({ ...userData, firstRequest: data });
    setCurrentStep('CHECKLIST');
  };

  // 8. Lawyer Verification Decisions
  // Path A: Auto Approved -> Onboarding
  const handleLawyerApproved = () => {
    setCurrentStep('LAWYER_ONBOARDING');
  };

  // Path B: Manual Approval -> Pending Dashboard
  const handleLawyerPending = () => {
    setCurrentStep('LAWYER_PENDING');
  };

  // 9. Lawyer Onboarding Complete -> Checklist
  const handleLawyerOnboardingComplete = (data) => {
    setUserData({ ...userData, ...data });
    setCurrentStep('CHECKLIST');
  };

  // 10. Forgot Password -> OTP (Shared flow)
  const handleForgotPassword = (email) => {
    setUserEmail(email || 'user@example.com');
    setCurrentStep('OTP_VERIFICATION');
    // Note: Logic for reset password would fork here in a real app
  };

  // 11. Final Dashboard Redirect
  const handleFinalComplete = () => {
    // In a real app, router.push('/dashboard')
    alert(`Redirecting to ${userRole === 'client' ? 'Client' : 'Lawyer'} Dashboard...`);
    console.log('Full Flow Data:', userData);
  };

  // --- Render Step ---

  const renderStep = () => {
    switch (currentStep) {
      case 'LOGIN':
        return (
          <LoginForm 
            onSignupClick={goToSignup}
            onForgotPassword={handleForgotPassword}
            onSubmit={(data) => {
              console.log('Login:', data);
              alert('Logging in...');
            }}
          />
        );

      case 'ROLE_SELECTION':
        return (
          <RoleSelection 
            onSelect={handleRoleSelect} 
            onLoginClick={goToLogin}
          />
        );

      case 'SIGNUP_FORM':
        return (
          <SignupForm 
            role={userRole} 
            onBack={goToSignup}
            onLoginClick={goToLogin}
            onSubmit={handleSignupSubmit}
            initialData={userData}
          />
        );

      case 'OTP_VERIFICATION':
        return (
          <OTPVerification 
            email={userEmail}
            onVerify={handleOTPVerified}
            onResend={() => console.log('Resending OTP...')}
            onBack={() => {
               // If lawyer somehow gets here or generic flow, go back to signup
               setCurrentStep('SIGNUP_FORM');
            }}
          />
        );

      // --- Client Flow ---
      case 'CLIENT_PROFILE':
        return (
           <ClientOnboarding 
             // initialData={userData} // tomiwa: ClientOnboarding manages its own state mostly, passing initialData if needed later
             onComplete={handleClientProfileComplete}
           />
        );

      case 'CLIENT_FIRST_REQUEST':
        return (
          <ClientFirstRequest 
            onComplete={handleClientRequestComplete}
          />
        );

      // --- Lawyer Flow ---
      case 'LAWYER_SUBMITTED':
        return (
          <LawyerVerification 
            onComplete={(data) => {
              // tomiwa: Simulate verification decision
              console.log('Lawyer Verification Data:', data);
              // Simple logic: If firm name contains "Auto", approve immediately. Otherwise, pending.
              if (data.firmName && data.firmName.toLowerCase().includes('auto')) {
                handleLawyerApproved();
              } else {
                handleLawyerPending();
              }
            }}
          />
        );

      case 'LAWYER_ONBOARDING':
        return (
          <LawyerOnboarding 
            onComplete={handleLawyerOnboardingComplete}
          />
        );

      case 'LAWYER_PENDING':
        return (
          <LawyerPendingDashboard 
             onLogout={goToLogin}
          />
        );

      // --- Common ---
      case 'CHECKLIST':
        return (
          <OnboardingChecklist 
            role={userRole} 
            onComplete={handleFinalComplete} 
          />
        );

      default:
        return <div>Unknown Step: {currentStep}</div>;
    }
  };

  return (
    <div className="w-full">
      {renderStep()}
    </div>
  );
}
