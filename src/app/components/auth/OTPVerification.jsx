'use client';

// tomiwa: OTP Verification Component
// Handles 6-digit OTP input with auto-focus, paste support, and masked email display.

import React, { useState, useEffect, useRef } from 'react';

export default function OTPVerification({ email, onVerify, onResend, onBack }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(20);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Refs for each input to manage focus
  const inputRefs = useRef([]);

  // Timer countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle Input Change
  const handleChange = (index, value) => {
    // Allow only numbers
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-advance
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Handle Backspace
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // Handle Paste
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    if (pastedData.every(char => /^\d$/.test(char))) {
      const newOtp = [...otp];
      pastedData.forEach((char, i) => {
        if (i < 6) newOtp[i] = char;
      });
      setOtp(newOtp);
      // Focus last filled input
      const lastIndex = Math.min(pastedData.length - 1, 5);
      inputRefs.current[lastIndex].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length !== 6) {
      setError('Please enter the full 6-digit code.');
      return;
    }

    setIsLoading(true);
    // Simulate verification
    setTimeout(() => {
      if (code === '123456') { // Mock correct OTP
        onVerify();
      } else {
        setError('Invalid verification code. Please try again.');
        setIsLoading(false);
      }
    }, 1500);
  };

  const handleResend = () => {
    setTimer(20);
    setOtp(['', '', '', '', '', '']);
    setError('');
    onResend();
    inputRefs.current[0].focus();
  };

  // Mask Email: j***@example.com
  const maskedEmail = email ? email.replace(/^(.{1})(.*)(@.*)$/, '$1***$3') : 'your email';

  return (
    <div className="w-full animate-fade-in">
       <button 
        onClick={onBack}
        className="mb-6 flex items-center text-sm text-gray-500 hover:text-gray-900 transition-colors"
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Verify Your Identity
        </h2>
        <p className="text-gray-600">
          We sent a code to <span className="font-semibold text-gray-900">{maskedEmail}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* OTP Inputs */}
        <div className="flex justify-center gap-2 sm:gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className={`
                w-10 h-12 sm:w-14 sm:h-16 text-center text-xl sm:text-2xl font-bold border-2 rounded-lg outline-none transition-all
                ${error ? 'border-red-300 bg-red-50 focus:border-red-500' : 'border-gray-200 bg-gray-50 focus:border-gray-900 focus:bg-white'}
              `}
              aria-label={`Digit ${index + 1}`}
            />
          ))}
        </div>

        {error && (
          <div className="text-center text-red-500 text-sm font-medium animate-pulse">
            {error}
          </div>
        )}

        <div className="text-center">
          <p className="text-sm text-gray-500 mb-4">
            Didn't receive the code?
          </p>
          <button
            type="button"
            onClick={handleResend}
            disabled={timer > 0}
            className={`
              text-sm font-semibold transition-colors
              ${timer > 0 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-900 hover:underline'}
            `}
          >
            {timer > 0 ? `Resend code in ${timer}s` : 'Resend Code'}
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading || otp.some(d => !d)}
          className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg"
        >
          {isLoading ? 'Verifying...' : 'Verify & Continue'}
        </button>
      </form>
    </div>
  );
}



