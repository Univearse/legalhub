"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ChevronLeftIcon, 
  ShieldCheckIcon, 
  DocumentMagnifyingGlassIcon,
  QrCodeIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline';
import LawyerLayout from '@/app/components/dashboard/lawyer/LawyerLayout';

// tomiwa: Seal Center Page
// Digital seal application workflow with preview and authentication.

export default function SealCenterPage() {
  const [selectedDoc, setSelectedDoc] = useState("");
  const [isApplying, setIsApplying] = useState(false);
  const [isSealed, setIsSealed] = useState(false);

  const handleApplySeal = () => {
    setIsApplying(true);
    // Simulate cryptographic process
    setTimeout(() => {
      setIsApplying(false);
      setIsSealed(true);
    }, 2500);
  };

  return (
    <LawyerLayout>
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb & Header */}
        <div className="mb-6 flex justify-between items-end">
           <div>
              <Link href="/dashboard/lawyer" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4 transition-colors">
                <ChevronLeftIcon className="h-4 w-4 mr-1" />
                Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Seal Center</h1>
              <p className="mt-1 text-gray-500">Authenticate and secure completed legal documents.</p>
           </div>
           <div className="hidden md:flex items-center text-sm text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
              <ShieldCheckIcon className="h-4 w-4 mr-1.5" />
              <span>Licensed to Practice: NY, CA</span>
           </div>
        </div>

        {isSealed ? (
           <div className="bg-white border border-gray-200 rounded-xl p-10 text-center shadow-sm">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-purple-100 mb-6 animate-bounce-small">
                <ShieldCheckIcon className="h-10 w-10 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Document Sealed & Authenticated</h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Digital seal <strong>#LS-2023-8922</strong> has been applied to <strong>{selectedDoc}</strong>. 
                This action has been logged in the immutable audit trail.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-8">
                 <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 text-left">
                    <p className="text-xs text-gray-500 uppercase font-bold">Timestamp</p>
                    <p className="font-mono text-sm mt-1">2023-10-27 09:42:11 UTC</p>
                 </div>
                 <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 text-left">
                    <p className="text-xs text-gray-500 uppercase font-bold">Hash</p>
                    <p className="font-mono text-sm mt-1 truncate">0x7f83...9a2b</p>
                 </div>
              </div>

              <Link href="/dashboard/lawyer" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none">
                 Return to Dashboard
              </Link>
           </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             
             {/* Left Panel: Controls */}
             <div className="lg:col-span-1 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                   <h3 className="text-lg font-medium text-gray-900 mb-4">1. Select Document</h3>
                   <select 
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm border p-2"
                      value={selectedDoc}
                      onChange={(e) => setSelectedDoc(e.target.value)}
                   >
                      <option value="" disabled>-- Choose a finalized document --</option>
                      <option value="Merger_Agreement_vFinal.pdf">Merger_Agreement_vFinal.pdf</option>
                      <option value="Last_Will_Testament_Doe.pdf">Last_Will_Testament_Doe.pdf</option>
                      <option value="NDA_Cyberdyne.pdf">NDA_Cyberdyne.pdf</option>
                   </select>
                   
                   {selectedDoc && (
                     <div className="mt-4 p-3 bg-yellow-50 border border-yellow-100 rounded-md flex items-start">
                        <LockClosedIcon className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <p className="ml-2 text-xs text-yellow-800">
                           Warning: Applying a seal will lock this document from further editing.
                        </p>
                     </div>
                   )}
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                   <h3 className="text-lg font-medium text-gray-900 mb-4">2. Confirm Metadata</h3>
                   <div className="space-y-3 text-sm">
                      <div className="flex justify-between py-2 border-b border-gray-100">
                         <span className="text-gray-500">Signer</span>
                         <span className="font-medium text-gray-900">Deborah Roy, Esq.</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                         <span className="text-gray-500">License No.</span>
                         <span className="font-medium text-gray-900">NY-882910</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                         <span className="text-gray-500">Location</span>
                         <span className="font-medium text-gray-900">New York, NY</span>
                      </div>
                   </div>
                </div>

                <button 
                   onClick={handleApplySeal}
                   disabled={!selectedDoc || isApplying}
                   className={`
                     w-full flex justify-center items-center px-4 py-4 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all
                     ${(!selectedDoc || isApplying) ? 'opacity-50 cursor-not-allowed' : ''}
                   `}
                >
                   {isApplying ? (
                      <>Processing...</>
                   ) : (
                      <>
                        <ShieldCheckIcon className="mr-2 h-5 w-5" />
                        Apply Official Seal
                      </>
                   )}
                </button>
             </div>

             {/* Right Panel: Preview */}
             <div className="lg:col-span-2 bg-gray-100 rounded-xl border border-gray-200 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden">
                {selectedDoc ? (
                   <div className="relative w-[80%] h-[90%] bg-white shadow-2xl flex flex-col items-center p-12 transition-transform transform hover:scale-[1.01] duration-500">
                      {/* Mock Document Content */}
                      <div className="w-full space-y-4 opacity-20">
                         <div className="h-4 bg-gray-800 w-3/4"></div>
                         <div className="h-4 bg-gray-800 w-full"></div>
                         <div className="h-4 bg-gray-800 w-full"></div>
                         <div className="h-4 bg-gray-800 w-5/6"></div>
                         <div className="h-4 bg-gray-800 w-full"></div>
                      </div>
                      <div className="w-full space-y-4 opacity-20 mt-8">
                         <div className="h-4 bg-gray-800 w-full"></div>
                         <div className="h-4 bg-gray-800 w-full"></div>
                         <div className="h-4 bg-gray-800 w-4/5"></div>
                      </div>
                      
                      {/* The Seal Preview */}
                      <div className="absolute bottom-12 right-12 h-32 w-32 rounded-full border-4 border-purple-900 flex flex-col items-center justify-center opacity-80 bg-purple-50/50 text-purple-900 p-2 text-center">
                         <ShieldCheckIcon className="h-8 w-8 mb-1" />
                         <span className="text-[8px] font-bold uppercase tracking-widest">Official Seal</span>
                         <span className="text-[6px] font-mono mt-1">Deborah Roy</span>
                      </div>
                   </div>
                ) : (
                   <div className="text-center text-gray-400">
                      <DocumentMagnifyingGlassIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p>Select a document to preview seal placement</p>
                   </div>
                )}
             </div>

          </div>
        )}
      </div>
    </LawyerLayout>
  );
}

