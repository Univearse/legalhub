'use client';

// tomiwa: Login Form Component
// Standard login with "Forgot Password" flow that triggers the OTP mechanism.

import React, { useState } from 'react';

export default function LoginForm({ onForgotPassword, onSubmit, onSignupClick }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API
    setTimeout(() => {
      setIsLoading(false);
      onSubmit(formData);
    }, 1500);
  };

  return (
    <div className="w-full animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
          Welcome Back
        </h2>
        <p className="text-gray-600 text-lg font-light">
          Access your legal workspace
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
            placeholder="john.doe@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all outline-none bg-gray-50 focus:bg-white"
            placeholder="••••••••"
          />
        </div>

        <div className="text-right">
          <button
            type="button"
            onClick={() => onForgotPassword(formData.email)}
            className="text-gray-700 hover:text-gray-900 font-semibold text-sm transition-colors duration-200 underline decoration-gray-300 hover:decoration-gray-900"
          >
            Forgot your password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg"
        >
          {isLoading ? 'Accessing Account...' : 'Sign In'}
        </button>
      </form>

      <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500 font-medium">
              Or continue with
            </span>
          </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button type="button" className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all font-semibold text-gray-700">
            Google
          </button>
          <button type="button" className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all font-semibold text-gray-700">
            Microsoft
          </button>
      </div>

      <div className="mt-8 text-center">
        <p className="text-gray-600">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={onSignupClick}
            className="text-gray-900 hover:text-black font-bold transition-colors duration-200 underline decoration-gray-300 hover:decoration-gray-900"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}



