"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ChevronLeftIcon, 
  ArrowUpTrayIcon, 
  DocumentIcon, 
  TrashIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import LawyerLayout from '@/app/components/dashboard/lawyer/LawyerLayout';

// tomiwa: Upload Document Page
// Lightweight uploader with drag-and-drop and matter selection.

export default function UploadDocumentPage() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [targetMatter, setTargetMatter] = useState("new");

  const handleFileSelect = (e) => {
    // Mock file selection
    const newFiles = Array.from(e.target.files).map(f => ({ name: f.name, size: '2.4 MB', status: 'ready' }));
    setFiles([...files, ...newFiles]);
  };

  const handleUpload = () => {
    setUploading(true);
    // Simulate upload
    setTimeout(() => {
      setUploading(false);
      setUploaded(true);
    }, 2000);
  };

  return (
    <LawyerLayout>
      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb & Header */}
        <div className="mb-6">
          <Link href="/dashboard/lawyer" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4 transition-colors">
            <ChevronLeftIcon className="h-4 w-4 mr-1" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Upload Documents</h1>
          <p className="mt-1 text-gray-500">Add files to the document library or attach to a case.</p>
        </div>

        {uploaded ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
             <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
               <CheckCircleIcon className="h-8 w-8 text-green-600" />
             </div>
             <h2 className="text-xl font-bold text-gray-900">Upload Complete</h2>
             <p className="text-gray-600 mt-2 mb-6">3 documents have been processed and added to <strong>{targetMatter === 'new' ? 'New Matter' : targetMatter}</strong>.</p>
             <div className="flex justify-center space-x-4">
                <Link href="/dashboard/lawyer" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none">
                   Done
                </Link>
             </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
             <div className="p-6 md:p-8 space-y-8">
                
                {/* Target Selection */}
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                   <select 
                      value={targetMatter}
                      onChange={(e) => setTargetMatter(e.target.value)}
                      className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border"
                   >
                      <option value="new">+ Create New Matter from Documents</option>
                      <option value="TechCorp Inc. - Contract Review">TechCorp Inc. - Contract Review</option>
                      <option value="Sarah Connor - Estate Planning">Sarah Connor - Estate Planning</option>
                      <option value="General Library">General Document Library</option>
                   </select>
                </div>

                {/* Drag & Drop Zone */}
                <div className="mt-1 flex justify-center px-6 pt-10 pb-10 border-2 border-gray-300 border-dashed rounded-lg hover:bg-gray-50 transition-colors relative bg-gray-50/50">
                    <input 
                      type="file" 
                      multiple 
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                      onChange={handleFileSelect}
                    />
                    <div className="space-y-1 text-center pointer-events-none">
                      <ArrowUpTrayIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600 justify-center">
                        <span className="font-medium text-green-600 hover:text-green-500">
                          Click to upload
                        </span>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">Supported: PDF, DOCX, JPG, PNG (OCR Enabled)</p>
                    </div>
                </div>

                {/* File List */}
                {files.length > 0 && (
                  <div className="bg-gray-50 rounded-lg border border-gray-200 divide-y divide-gray-200">
                     {files.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4">
                           <div className="flex items-center">
                              <DocumentIcon className="h-8 w-8 text-gray-400" />
                              <div className="ml-3">
                                 <p className="text-sm font-medium text-gray-900">{file.name}</p>
                                 <p className="text-xs text-gray-500">{file.size} • Ready to upload</p>
                              </div>
                           </div>
                           <button 
                              onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                              className="text-gray-400 hover:text-red-500"
                           >
                              <TrashIcon className="h-5 w-5" />
                           </button>
                        </div>
                     ))}
                  </div>
                )}

                {/* Footer Actions */}
                <div className="flex justify-end pt-4">
                    <button 
                      onClick={handleUpload}
                      disabled={files.length === 0 || uploading}
                      className={`
                        inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500
                        ${(files.length === 0 || uploading) ? 'opacity-50 cursor-not-allowed' : ''}
                      `}
                    >
                      {uploading ? 'Uploading...' : `Upload ${files.length > 0 ? files.length + ' Files' : ''}`}
                    </button>
                </div>

             </div>
          </div>
        )}
      </div>
    </LawyerLayout>
  );
}

