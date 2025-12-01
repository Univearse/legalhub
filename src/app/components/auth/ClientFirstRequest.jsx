'use client';

// tomiwa: Client First Request Component
// Guidance card for clients to create their first legal request.
// Includes service selection, document upload, annotations, and pricing preview.

import React, { useState } from 'react';

export default function ClientFirstRequest({ onComplete }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    service: '',
    file: null,
    notes: '',
    pricing: null
  });

  const services = [
    { id: 'contract_review', name: 'Contract Review', price: '₦15,000', desc: 'Review of legal agreements' },
    { id: 'incorporation', name: 'Business Incorporation', price: '₦50,000', desc: 'CAC registration & setup' },
    { id: 'legal_advice', name: 'General Legal Advice', price: '₦10,000', desc: 'Consultation with a lawyer' },
  ];

  const handleServiceSelect = (service) => {
    setData({ ...data, service: service.id, pricing: service.price });
    setStep(2);
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setData({ ...data, file: e.target.files[0] });
      // Auto advance after short delay or require button
    }
  };

  const renderStep1_Service = () => (
    <div className="animate-fade-in space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Choose a Service</h3>
      <div className="space-y-3">
        {services.map((s) => (
          <button
            key={s.id}
            onClick={() => handleServiceSelect(s)}
            className="w-full text-left p-4 border rounded-xl hover:border-gray-900 hover:bg-gray-50 transition-all group"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-black">{s.name}</p>
                <p className="text-xs text-gray-500">{s.desc}</p>
              </div>
              <span className="font-mono font-medium text-gray-900">{s.price}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2_Upload = () => (
    <div className="animate-fade-in space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Upload Documents</h3>
      <p className="text-sm text-gray-500">Upload any relevant files for your request.</p>
      
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors">
        <div className="mx-auto h-10 w-10 text-gray-400 mb-3">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <label className="block">
           <span className="sr-only">Choose file</span>
           <input type="file" className="block w-full text-sm text-slate-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-xs file:font-semibold
              file:bg-gray-50 file:text-gray-700
              hover:file:bg-gray-100
           " onChange={handleFileChange} />
        </label>
        {data.file && <p className="text-xs text-emerald-600 mt-2 font-medium">Ready: {data.file.name}</p>}
      </div>

      <div className="flex justify-between pt-4">
         <button onClick={() => setStep(1)} className="text-sm text-gray-500 hover:text-gray-900">Back</button>
         <button 
            onClick={() => setStep(3)} 
            className="bg-gray-900 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-black transition-colors"
         >
            Next: Add Details
         </button>
      </div>
    </div>
  );

  const renderStep3_Details = () => (
    <div className="animate-fade-in space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Add Annotations</h3>
      <p className="text-sm text-gray-500">Describe specifically what you need done.</p>
      
      <textarea
        rows="4"
        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 outline-none resize-none text-sm"
        placeholder="e.g. Please review clause 5 regarding termination..."
        value={data.notes}
        onChange={(e) => setData({ ...data, notes: e.target.value })}
      ></textarea>

      <div className="bg-gray-50 p-3 rounded-lg flex justify-between items-center text-sm">
        <span className="text-gray-600">Estimated Total:</span>
        <span className="font-bold text-gray-900 text-lg">{data.pricing}</span>
      </div>

      <div className="flex justify-between pt-4">
         <button onClick={() => setStep(2)} className="text-sm text-gray-500 hover:text-gray-900">Back</button>
         <button 
            onClick={() => onComplete(data)} 
            className="bg-gray-900 text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-black transition-colors shadow-md w-full sm:w-auto ml-3"
         >
            Submit Request
         </button>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-md mx-auto bg-white">
      <div className="mb-6 text-center">
        <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full mb-2 uppercase tracking-wide">
          Get Started
        </span>
        <h2 className="text-2xl font-bold text-gray-900">Create First Request</h2>
        <p className="text-gray-500 text-sm mt-1">Step {step} of 3</p>
      </div>

      {step === 1 && renderStep1_Service()}
      {step === 2 && renderStep2_Upload()}
      {step === 3 && renderStep3_Details()}
    </div>
  );
}



