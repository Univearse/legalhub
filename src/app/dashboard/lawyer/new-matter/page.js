"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  ChevronLeftIcon, 
  DocumentTextIcon, 
  PlusIcon,
  FolderIcon,
  UserIcon,
  PencilSquareIcon,
  ShieldCheckIcon,
  ScaleIcon,
  BriefcaseIcon,
  LightBulbIcon,
  HomeIcon,
  EnvelopeIcon,
  EllipsisHorizontalCircleIcon,
  ChevronDownIcon,
  XMarkIcon,
  DocumentIcon,
  PhotoIcon,
  UsersIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  EyeIcon,
  CalendarIcon,
  TagIcon,
  ClockIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import LawyerLayout from '@/app/components/dashboard/lawyer/LawyerLayout';

// tomiwa: MOCK DATA
// Simulating database records for clients and colleagues
const INITIAL_CLIENTS = [
  { id: 1, name: 'Acme Corp', type: 'Corporate' },
  { id: 2, name: 'Stark Industries', type: 'Corporate' },
  { id: 3, name: 'Wayne Enterprises', type: 'Corporate' },
  { id: 4, name: 'John Doe', type: 'Individual' },
  { id: 5, name: 'Jane Smith', type: 'Individual' },
];

const MOCK_COLLEAGUES = [
  { id: 1, name: 'Sarah Miller', role: 'Senior Associate' },
  { id: 2, name: 'David Chen', role: 'Partner' },
  { id: 3, name: 'Jessica Pearson', role: 'Managing Partner' },
  { id: 4, name: 'Mike Ross', role: 'Associate' },
];

// johnson: Existing service definitions
const PRIMARY_SERVICES = [
  { id: 'contract-review', name: 'Contract Review', icon: DocumentTextIcon },
  { id: 'contract-drafting', name: 'Contract Drafting', icon: PencilSquareIcon },
  { id: 'nda', name: 'NDA Draft/Review', icon: ShieldCheckIcon },
  { id: 'legal-opinion', name: 'Legal Opinion', icon: ScaleIcon },
  { id: 'employment-agreement', name: 'Employment Agreement', icon: BriefcaseIcon },
  { id: 'estate-planning', name: 'Estate Planning', icon: HomeIcon },
  { id: 'ip-agreement', name: 'IP Agreement', icon: LightBulbIcon },
];

const SECONDARY_SERVICES = [
  { id: 'legal-letter', name: 'Simple Legal Letter', icon: EnvelopeIcon },
  { id: 'other', name: 'Other Service', icon: EllipsisHorizontalCircleIcon },
];

// tomiwa: Main Component
// Handles the creation of new legal matters with full validation and interactivity.
export default function NewMatterPage() {
  // State Management
  const [isLoading, setIsLoading] = useState(false);
  const [isDraftSaving, setIsDraftSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  // Form Data
  const [selectedService, setSelectedService] = useState(null);
  const [showMoreServices, setShowMoreServices] = useState(false);
  // tomiwa: Due date state for matter tracking
  const [dueDate, setDueDate] = useState('');
  
  // Client Search State
  const [clientSearch, setClientSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);
  const [showClientDropdown, setShowClientDropdown] = useState(false);
  const [isNewClient, setIsNewClient] = useState(false);
  const [newClientData, setNewClientData] = useState({ name: '', reference: '' });
  
  // File Upload State
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  
  // Modal & Search State
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [colleagueSearch, setColleagueSearch] = useState('');
  const [createClientModalOpen, setCreateClientModalOpen] = useState(false);
  const [showMatterSummary, setShowMatterSummary] = useState(false);
  const [showDocumentPreview, setShowDocumentPreview] = useState(false);
  const [ocrProcessing, setOcrProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  
  // New Client Form Data
  const [newClientForm, setNewClientForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    clientType: 'individual'
  });
  
  // tomiwa: Client Data Management (mutable copy of initial data)
  const [clientsList, setClientsList] = useState(INITIAL_CLIENTS);
  
  // Feedback State
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const fileInputRef = useRef(null);
  const clientInputRef = useRef(null);

  // tomiwa: Toast Notification Helper
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  // tomiwa: File Validation and Handling
  const validateFile = (file) => {
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/png'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!validTypes.includes(file.type)) {
      showToast('Invalid file type. Only PDF, DOCX, and PNG are allowed.', 'error');
      return false;
    }
    if (file.size > maxSize) {
      showToast('File too large. Max size is 10MB.', 'error');
      return false;
    }
    return true;
  };

  const handleFileSelect = (e) => {
    const newFiles = Array.from(e.target.files).filter(validateFile);
    setFiles(prev => [...prev, ...newFiles]);
    if (newFiles.length > 0) {
      simulateOCRProcessing(newFiles);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files).filter(validateFile);
    setFiles(prev => [...prev, ...droppedFiles]);
    if (droppedFiles.length > 0) {
      simulateOCRProcessing(droppedFiles);
    }
  };

  // tomiwa: Simulate OCR Processing
  const simulateOCRProcessing = (newFiles) => {
    setOcrProcessing(true);
    setShowDocumentPreview(true);
    
    // Simulate OCR processing delay
    setTimeout(() => {
      const mockExtractedData = {
        keyDates: [
          { date: '2024-03-15', type: 'Contract Expiry', confidence: 95 },
          { date: '2024-01-10', type: 'Effective Date', confidence: 88 },
          { date: '2024-02-28', type: 'Review Date', confidence: 92 }
        ],
        entities: [
          { name: 'Acme Corporation', type: 'Organization', confidence: 97 },
          { name: 'John Smith', type: 'Person', confidence: 89 },
          { name: '$50,000', type: 'Amount', confidence: 94 },
          { name: 'New York', type: 'Location', confidence: 85 }
        ],
        documentSummary: `Contract agreement between parties for service provision. Key terms include payment schedule, deliverables, and termination clauses.`
      };
      
      setExtractedData(mockExtractedData);
      setOcrProcessing(false);
      showToast('Documents scanned successfully! Key information extracted.', 'success');
    }, 2500);
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  // tomiwa: Client Selection Logic
  const filteredClients = clientsList.filter(client => 
    client.name.toLowerCase().includes(clientSearch.toLowerCase())
  );

  const handleClientSelect = (client) => {
    setSelectedClient(client);
    setClientSearch(client.name);
    setShowClientDropdown(false);
    setErrors(prev => ({ ...prev, client: null }));
  };

  // tomiwa: Submit Handler - Show Summary First
  const handleStartMatter = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!selectedService) newErrors.service = 'Please select a service type.';
    if (!selectedClient && !isNewClient) newErrors.client = 'Please select or create a client.';
    if (isNewClient && !newClientData.name) newErrors.clientName = 'Client name is required.';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fix the errors before proceeding.', 'error');
      return;
    }

    // Show matter summary instead of immediately creating
    setShowMatterSummary(true);
  };

  // tomiwa: Final Matter Creation
  const handleFinalStartMatter = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
      showToast('Matter created successfully!', 'success');
    }, 1500);
  };

  // tomiwa: Save Draft Handler with Validation
  const handleSaveDraft = () => {
    // Basic validation for draft saving
    if (!selectedService) {
      showToast('Please select a service type before saving draft', 'error');
      return;
    }
    
    setIsDraftSaving(true);
    setTimeout(() => {
      setIsDraftSaving(false);
      showToast('Draft saved successfully! You can find it in "My Drafts"', 'success');
    }, 1000);
  };

  // tomiwa: Create New Client Handler
  const handleCreateNewClient = () => {
    setCreateClientModalOpen(true);
  };

  // tomiwa: Save New Client with Enhanced Validation
  const handleSaveNewClient = () => {
    const clientErrors = {};
    
    // Enhanced validation
    if (!newClientForm.name.trim()) {
      clientErrors.name = 'Name is required';
    } else if (newClientForm.name.trim().length < 2) {
      clientErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!newClientForm.email.trim()) {
      clientErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newClientForm.email)) {
      clientErrors.email = 'Please enter a valid email address';
    }
    
    if (!newClientForm.phone.trim()) {
      clientErrors.phone = 'Phone is required';
    } else if (!/^[\+]?[\d\s\-\(\)]{10,}$/.test(newClientForm.phone.replace(/\s/g, ''))) {
      clientErrors.phone = 'Please enter a valid phone number';
    }
    
    // Check for duplicate client names
    const existingClient = clientsList.find(client => 
      client.name.toLowerCase() === newClientForm.name.trim().toLowerCase()
    );
    if (existingClient) {
      clientErrors.name = 'A client with this name already exists';
    }
    
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      showToast('Please fix the errors before saving', 'error');
      return;
    }
    
    // Create new client object
    const newClient = {
      id: Date.now(),
      name: newClientForm.name.trim(),
      type: newClientForm.clientType === 'individual' ? 'Individual' : 'Corporate',
      email: newClientForm.email.trim(),
      phone: newClientForm.phone.trim(),
      address: newClientForm.address.trim()
    };
    
    // tomiwa: Add to clients list using proper state management
    setClientsList(prevClients => [...prevClients, newClient]);
    setSelectedClient(newClient);
    setClientSearch(newClient.name);
    setCreateClientModalOpen(false);
    setIsNewClient(false);
    setErrors({}); // Clear any errors
    
    // Reset form
    setNewClientForm({
      name: '',
      email: '',
      phone: '',
      address: '',
      clientType: 'individual'
    });
    
    showToast('New client created successfully!', 'success');
  };

  // tomiwa: Assign Colleague Handler
  const handleAssignColleague = (colleague) => {
    setAssignModalOpen(false);
    showToast(`Matter assigned to ${colleague.name}`, 'success');
  };

  // tomiwa: Service Card Component for reuse
  const ServiceCard = ({ service }) => {
    const isSelected = selectedService === service.id;
    const Icon = service.icon;
    
    return (
      <div 
        role="radio"
        aria-checked={isSelected}
        tabIndex={0}
        onClick={() => {
          setSelectedService(service.id);
          setErrors(prev => ({ ...prev, service: null }));
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedService(service.id);
          }
        }}
        className={`
          relative flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-indigo-500
          ${isSelected 
            ? 'border-indigo-900 ring-1 ring-indigo-900 bg-indigo-50/10 shadow-sm' 
            : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
          }
        `}
      >
        <div className={`
          flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full 
          ${isSelected ? 'bg-indigo-900 text-white' : 'bg-indigo-50 text-indigo-600'}
        `}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="ml-3">
          <span className={`block font-medium ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
            {service.name}
          </span>
          <span className="block text-xs text-gray-500 mt-0.5">Fixed Price Workflow</span>
        </div>
        {isSelected && (
          <div className="absolute top-0 right-0 -mt-1 -mr-1 h-4 w-4 bg-indigo-900 rounded-full border-2 border-white flex items-center justify-center">
             <CheckCircleIcon className="h-3 w-3 text-white" />
          </div>
        )}
      </div>
    );
  };

  return (
    <LawyerLayout>
      {/* tomiwa: Enhanced Toast Notification */}
      {toast.show && (
        <div 
          className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2 transform transition-all duration-300 ease-in-out
            ${toast.type === 'error' 
              ? 'bg-red-50 text-red-800 border border-red-200 animate-bounce' 
              : 'bg-green-50 text-green-800 border border-green-200 animate-pulse'
            }
          `}
          role="alert"
          style={{
            animation: toast.show ? 'slideInRight 0.3s ease-out' : 'slideOutRight 0.3s ease-in'
          }}
        >
          {toast.type === 'error' ? <ExclamationCircleIcon className="h-5 w-5 flex-shrink-0"/> : <CheckCircleIcon className="h-5 w-5 flex-shrink-0"/>}
          <span className="font-medium">{toast.message}</span>
          <button 
            onClick={() => setToast({ show: false, message: '', type: 'success' })}
            className="ml-2 text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* tomiwa: Custom CSS for animations */}
      <style jsx global>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideOutRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out;
        }
        
        @keyframes fadeInUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>

      {/* Breadcrumb & Header */}
      <div className="mb-6">
        <Link href="/dashboard/lawyer" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4 transition-colors">
          <ChevronLeftIcon className="h-4 w-4 mr-1" />
          Back to Dashboard
        </Link>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Create New Matter</h1>
            <p className="mt-1 text-gray-500">Start a new legal case or project for a client.</p>
          </div>
          {/* Header Actions */}
          <div className="flex space-x-3">
             <button 
                type="button"
                onClick={handleSaveDraft}
                disabled={isDraftSaving}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
             >
                {isDraftSaving ? 'Saving...' : 'Save Draft'}
             </button>
             <button 
                type="button"
                onClick={() => setAssignModalOpen(true)}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
             >
                <UsersIcon className="-ml-0.5 mr-2 h-4 w-4 text-gray-500" />
                Assign to Colleague
             </button>
          </div>
        </div>
      </div>

      {submitted ? (
         // tomiwa: Success View with Enhanced Actions
         <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-8 text-center animate-fade-in-up">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
              <CheckCircleIcon className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Matter Created Successfully!</h2>
            <p className="text-gray-600 mt-2 mb-2">Matter ID: <span className="font-mono text-gray-900">#MTR-{Date.now().toString().slice(-6)}</span></p>
            <p className="text-gray-600 mb-6">Your matter has been initialized and is ready for work.</p>
            
            {/* Matter Summary Card */}
            <div className="bg-white rounded-lg border border-green-200 p-4 mb-6 text-left max-w-md mx-auto">
              <h3 className="font-medium text-gray-900 mb-3">Matter Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Service:</span>
                  <span className="text-gray-900">
                    {PRIMARY_SERVICES.concat(SECONDARY_SERVICES).find(s => s.id === selectedService)?.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Client:</span>
                  <span className="text-gray-900">
                    {selectedClient?.name || newClientData.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Documents:</span>
                  <span className="text-gray-900">{files.length} uploaded</span>
                </div>
                {/* tomiwa: Add due date to success summary */}
                {dueDate && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Due Date:</span>
                    <span className="text-gray-900">{new Date(dueDate).toLocaleDateString()}</span>
                  </div>
                )}
                {/* tomiwa: Enhanced extracted data display in success view */}
                {extractedData && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Key Dates:</span>
                      <span className="text-gray-900">{extractedData.keyDates.length} identified</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Entities:</span>
                      <span className="text-gray-900">{extractedData.entities.length} found</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
               <Link 
                 href="/dashboard/lawyer/matters/workspace" 
                 className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none transition-colors"
               >
                  <FolderIcon className="h-4 w-4 mr-2" />
                  Open Matter Workspace
               </Link>
               <Link 
                 href="/dashboard/lawyer" 
                 className="inline-flex items-center px-6 py-3 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition-colors"
               >
                  Return to Dashboard
               </Link>
               <button 
                 onClick={() => {
                   setSubmitted(false);
                   setSelectedService(null);
                   setSelectedClient(null);
                   setClientSearch('');
                   setFiles([]);
                   setExtractedData(null);
                   setShowDocumentPreview(false);
                   // tomiwa: Reset due date when creating another matter
                   setDueDate('');
                   showToast('Ready to create another matter', 'success');
                 }}
                 className="inline-flex items-center px-6 py-3 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition-colors"
               >
                  <PlusIcon className="h-4 w-4 mr-2" />
                  Create Another Matter
               </button>
            </div>
         </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <form onSubmit={handleStartMatter} className="p-6 md:p-8 space-y-8">
            
            {/* Step 1: Service Selection */}
            <div>
               <div className="flex items-center mb-4">
                 <div className="flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm border border-indigo-200">1</div>
                 <h3 className="ml-3 text-lg font-medium text-gray-900">Select Service Type</h3>
               </div>
               
               <div className="ml-11">
                 {errors.service && (
                   <p className="text-sm text-red-600 mb-3 flex items-center">
                     <ExclamationCircleIcon className="h-4 w-4 mr-1" />
                     {errors.service}
                   </p>
                 )}
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                   {PRIMARY_SERVICES.map((service) => (
                     <ServiceCard key={service.id} service={service} />
                   ))}
                 </div>

                 {/* More Services Dropdown with smooth transition */}
                 <div className="mt-4">
                   <button
                     type="button"
                     onClick={() => setShowMoreServices(!showMoreServices)}
                     aria-expanded={showMoreServices}
                     className="flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors focus:outline-none"
                   >
                     <span className="mr-1">More Services</span>
                     <ChevronDownIcon className={`h-4 w-4 transform transition-transform duration-200 ${showMoreServices ? 'rotate-180' : ''}`} />
                   </button>

                   <div className={`
                     grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-hidden transition-all duration-500 ease-in-out
                     ${showMoreServices ? 'max-h-[500px] opacity-100 mt-3' : 'max-h-0 opacity-0'}
                   `}>
                     {SECONDARY_SERVICES.map((service) => (
                       <ServiceCard key={service.id} service={service} />
                     ))}
                   </div>
                 </div>
               </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* Step 2: Client Details */}
            <div>
               <div className="flex items-center mb-4">
                 <div className="flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm border border-indigo-200">2</div>
                 <h3 className="ml-3 text-lg font-medium text-gray-900">Client Details</h3>
               </div>
               
               <div className="ml-11">
                  {errors.client && (
                     <p className="text-sm text-red-600 mb-3 flex items-center">
                       <ExclamationCircleIcon className="h-4 w-4 mr-1" />
                       {errors.client}
                     </p>
                  )}
                  
                  {/* tomiwa: Switch between Search and New Client */}
                  <div className="flex items-center justify-end mb-2">
                    <button 
                      type="button"
                      onClick={() => {
                        if (isNewClient) {
                          setIsNewClient(false);
                          setSelectedClient(null);
                          setClientSearch('');
                          setErrors(prev => ({ ...prev, client: null, clientName: null }));
                        } else {
                          handleCreateNewClient();
                        }
                      }}
                      className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                      {isNewClient ? 'Search Existing Clients' : 'Create New Client'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {!isNewClient ? (
                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Search Client</label>
                      <div className="relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input 
                          ref={clientInputRef}
                          type="text" 
                          className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border" 
                          placeholder="Search by name..." 
                          value={clientSearch}
                          onChange={(e) => {
                            setClientSearch(e.target.value);
                            setShowClientDropdown(true);
                            setSelectedClient(null);
                          }}
                          onFocus={() => setShowClientDropdown(true)}
                        />
                      </div>
                      {/* Autocomplete Dropdown */}
                      {showClientDropdown && clientSearch && (
                        <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                          {filteredClients.length > 0 ? filteredClients.map((client) => (
                            <div 
                              key={client.id}
                              onClick={() => handleClientSelect(client)}
                              className="cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-indigo-50 text-gray-900"
                            >
                              <span className="block truncate font-medium">{client.name}</span>
                              <span className="block truncate text-xs text-gray-500">{client.type}</span>
                            </div>
                          )) : (
                            <div className="cursor-default select-none relative py-2 px-4 text-gray-700">
                                No clients found. <button type="button" onClick={() => setIsNewClient(true)} className="text-indigo-600 font-medium hover:underline">Create new?</button>
                            </div>
                          )}
                        </div>
                      )}
                  {selectedClient && (
                           <div className="mt-2 flex items-center text-sm text-green-600 bg-green-50 p-2 rounded border border-green-200">
                              <CheckCircleIcon className="h-4 w-4 mr-2" />
                              Selected: <span className="font-medium ml-1">{selectedClient.name}</span>
                    </div>
                        )}
                    </div>
                    ) : (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Client Name / Organization</label>
                        <div className="relative rounded-md shadow-sm">
                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <UserIcon className="h-5 w-5 text-gray-400" />
                    </div>
                           <input 
                              type="text" 
                              className={`focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border ${errors.clientName ? 'border-red-300' : ''}`}
                              placeholder="e.g. Acme Corp" 
                              value={newClientData.name}
                              onChange={(e) => setNewClientData({...newClientData, name: e.target.value})}
                           />
                  </div>
                        {errors.clientName && <p className="mt-1 text-sm text-red-600">{errors.clientName}</p>}
                     </div>
                  )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Reference ID (Optional)</label>
                      <input 
                        type="text" 
                        className="focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md py-2 border" 
                        placeholder="Internal Ref #"
                        value={newClientData.reference}
                        onChange={(e) => setNewClientData({...newClientData, reference: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  {/* tomiwa: Due Date Field - Added for matter tracking */}
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Matter Due Date (Optional)</label>
                    <div className="relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CalendarIcon className="h-5 w-5 text-gray-400" />
                      </div>
                      <input 
                        type="date" 
                        className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border" 
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">Set a target completion date for this matter</p>
                  </div>
               </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* Step 3: Documents */}
            <div>
               <div className="flex items-center mb-4">
                 <div className="flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm border border-indigo-200">3</div>
                 <h3 className="ml-3 text-lg font-medium text-gray-900">Initial Documents</h3>
               </div>
               <div className="ml-11">
                  {/* Drag and Drop Zone */}
                  <div 
                    className={`
                      mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md transition-colors cursor-pointer relative
                      ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:bg-gray-50'}
                    `}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <div className="space-y-1 text-center">
                      <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600 justify-center">
                        <label className="relative cursor-pointer bg-transparent rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none">
                          <span>Upload files</span>
                          <input ref={fileInputRef} type="file" className="sr-only" multiple accept=".pdf,.docx,.png" onChange={handleFileSelect} />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">PDF, DOCX, PNG up to 10MB</p>
                    </div>
                  </div>

                  {/* OCR Hint */}
                  <div className="mt-2 flex items-center text-xs text-gray-500 bg-gray-50 p-2 rounded border border-gray-100">
                    <LightBulbIcon className="h-4 w-4 mr-2 text-amber-500" />
                    <span>Tip: Uploaded documents will be automatically scanned for key dates and entities.</span>
                  </div>

                  {/* File List */}
                  {files.length > 0 && (
                    <ul className="mt-4 divide-y divide-gray-100 border rounded-md border-gray-200 bg-white">
                      {files.map((file, index) => (
                        <li key={index} className="flex items-center justify-between py-3 pl-3 pr-4 text-sm">
                          <div className="flex w-0 flex-1 items-center">
                            {file.type.includes('image') ? <PhotoIcon className="h-5 w-5 flex-shrink-0 text-gray-400" /> : <DocumentIcon className="h-5 w-5 flex-shrink-0 text-gray-400" />}
                            <span className="ml-2 w-0 flex-1 truncate" title={file.name}>{file.name}</span>
                            <span className="ml-2 text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                       </div>
                          <div className="flex items-center space-x-2">
                          <button
                            type="button"
                              onClick={() => showToast('Document preview opened', 'success')}
                              className="text-indigo-600 hover:text-indigo-800"
                              title="Preview document"
                            >
                              <EyeIcon className="h-4 w-4" />
                            </button>
                          <button
                            type="button"
                              onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                              className="ml-4 flex-shrink-0 font-medium text-red-600 hover:text-red-500"
                          >
                             <XMarkIcon className="h-5 w-5" />
                          </button>
                       </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* tomiwa: Document Analysis Preview */}
                  {showDocumentPreview && (
                    <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                          <DocumentTextIcon className="h-5 w-5 mr-2 text-indigo-600" />
                          Document Analysis
                        </h4>
                        {ocrProcessing && (
                          <div className="flex items-center text-sm text-indigo-600">
                            <ClockIcon className="h-4 w-4 mr-1 animate-spin" />
                            Scanning...
                    </div>
                  )}
                      </div>

                      {ocrProcessing ? (
                        <div className="space-y-3">
                          <div className="animate-pulse">
                            <div className="h-4 bg-indigo-200 rounded w-3/4 mb-2"></div>
                            <div className="h-4 bg-indigo-200 rounded w-1/2 mb-2"></div>
                            <div className="h-4 bg-indigo-200 rounded w-2/3"></div>
                          </div>
                          <p className="text-sm text-indigo-600">Extracting key dates, entities, and document structure...</p>
                        </div>
                      ) : extractedData && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Key Dates */}
                          <div className="bg-white rounded-lg p-4 border border-indigo-100">
                            <h5 className="font-medium text-gray-900 mb-3 flex items-center">
                              <CalendarIcon className="h-4 w-4 mr-2 text-green-600" />
                              Key Dates Extracted
                            </h5>
                            <div className="space-y-2">
                              {extractedData.keyDates.map((date, idx) => (
                                <div key={idx} className="flex justify-between items-center text-sm">
                                  <span className="text-gray-700">{date.type}</span>
                                  <div className="flex items-center">
                                    <span className="font-medium text-gray-900 mr-2">{date.date}</span>
                                    <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                                      {date.confidence}%
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Entities */}
                          <div className="bg-white rounded-lg p-4 border border-indigo-100">
                            <h5 className="font-medium text-gray-900 mb-3 flex items-center">
                              <TagIcon className="h-4 w-4 mr-2 text-blue-600" />
                              Entities Identified
                            </h5>
                            <div className="space-y-2">
                              {extractedData.entities.map((entity, idx) => (
                                <div key={idx} className="flex justify-between items-center text-sm">
                                  <div>
                                    <span className="text-gray-900 font-medium">{entity.name}</span>
                                    <span className="text-gray-500 ml-2 text-xs">({entity.type})</span>
                                  </div>
                                  <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                                    {entity.confidence}%
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Document Summary */}
                          <div className="lg:col-span-2 bg-white rounded-lg p-4 border border-indigo-100">
                            <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                              <DocumentIcon className="h-4 w-4 mr-2 text-purple-600" />
                              Document Summary
                            </h5>
                            <p className="text-sm text-gray-700 leading-relaxed">{extractedData.documentSummary}</p>
                          </div>
                        </div>
                      )}
                     </div>
                  )}
               </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-end pt-6 border-t border-gray-100">
               <Link href="/dashboard/lawyer" className="mr-4 text-sm font-medium text-gray-500 hover:text-gray-900">
                 Cancel
               </Link>
               <button 
                 type="submit" 
                 disabled={isLoading}
                 className={`
                   inline-flex items-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors
                   ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}
                 `}
               >
                 {isLoading ? (
                   <>
                     <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                     </svg>
                     Creating Matter...
                   </>
                 ) : (
                   <>
                 <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                 Start Matter
                   </>
                 )}
               </button>
            </div>
          </form>
        </div>
      )}

      {/* tomiwa: Matter Summary Modal */}
      {showMatterSummary && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="summary-modal" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full sm:p-6">
              <div className="absolute top-0 right-0 pt-4 pr-4">
                <button
                  type="button"
                  className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                  onClick={() => setShowMatterSummary(false)}
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

                  <div className="sm:flex sm:items-start">
                     <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 sm:mx-0 sm:h-10 sm:w-10">
                  <FolderIcon className="h-6 w-6 text-indigo-600" />
                     </div>
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left flex-1">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Matter Summary
                  </h3>
                  <div className="mt-4">
                    <div className="bg-gray-50 rounded-lg p-6 space-y-6">
                      {/* Service Details */}
                      <div className="border-b border-gray-200 pb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Selected Service</h4>
                        <div className="flex items-center">
                          {PRIMARY_SERVICES.concat(SECONDARY_SERVICES).find(s => s.id === selectedService) && (
                            <>
                              {React.createElement(PRIMARY_SERVICES.concat(SECONDARY_SERVICES).find(s => s.id === selectedService).icon, { className: "h-5 w-5 text-indigo-600 mr-2" })}
                              <span className="text-gray-900 font-medium">
                                {PRIMARY_SERVICES.concat(SECONDARY_SERVICES).find(s => s.id === selectedService).name}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Client Details */}
                      <div className="border-b border-gray-200 pb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Client Information</h4>
                        {selectedClient ? (
                          <div className="bg-white p-3 rounded border">
                            <p className="font-medium text-gray-900">{selectedClient.name}</p>
                            <p className="text-sm text-gray-500">{selectedClient.type}</p>
                            {selectedClient.email && <p className="text-sm text-gray-500">{selectedClient.email}</p>}
                          </div>
                        ) : isNewClient && newClientData.name ? (
                          <div className="bg-white p-3 rounded border">
                            <p className="font-medium text-gray-900">{newClientData.name}</p>
                            <p className="text-sm text-gray-500">New Client</p>
                          </div>
                        ) : null}
                      </div>
                      
                      {/* tomiwa: Due Date in Summary Modal */}
                      {dueDate && (
                        <div className="border-b border-gray-200 pb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Due Date</h4>
                          <div className="bg-white p-3 rounded border flex items-center">
                            <CalendarIcon className="h-4 w-4 text-indigo-600 mr-2" />
                            <span className="text-gray-900">{new Date(dueDate).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}</span>
                          </div>
                        </div>
                      )}
                              
                      {/* Documents */}
                      {files.length > 0 && (
                        <div className="border-b border-gray-200 pb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Uploaded Documents</h4>
                          <div className="space-y-2">
                            {files.map((file, idx) => (
                              <div key={idx} className="flex items-center text-sm bg-white p-2 rounded border">
                                <DocumentIcon className="h-4 w-4 text-gray-400 mr-2" />
                                <span className="flex-1">{file.name}</span>
                                <span className="text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* tomiwa: Enhanced Extracted Data Summary - Show full details instead of just counts */}
                      {extractedData && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-3">Key Information Extracted</h4>
                          
                          {/* Key Dates Section */}
                          <div className="bg-white p-4 rounded border mb-3">
                            <h5 className="text-xs font-medium text-gray-500 mb-2 flex items-center">
                              <CalendarIcon className="h-3 w-3 mr-1 text-green-600" />
                              KEY DATES ({extractedData.keyDates.length} identified)
                            </h5>
                            <div className="space-y-1">
                              {extractedData.keyDates.map((date, idx) => (
                                <div key={idx} className="flex justify-between items-center text-xs">
                                  <span className="text-gray-700">{date.type}</span>
                                  <div className="flex items-center">
                                    <span className="font-medium text-gray-900 mr-1">{date.date}</span>
                                    <span className="text-xs text-green-600 bg-green-100 px-1 py-0.5 rounded">
                                      {date.confidence}%
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Entities Section */}
                          <div className="bg-white p-4 rounded border mb-3">
                            <h5 className="text-xs font-medium text-gray-500 mb-2 flex items-center">
                              <TagIcon className="h-3 w-3 mr-1 text-blue-600" />
                              ENTITIES ({extractedData.entities.length} found)
                            </h5>
                            <div className="space-y-1">
                              {extractedData.entities.map((entity, idx) => (
                                <div key={idx} className="flex justify-between items-center text-xs">
                                  <div>
                                    <span className="text-gray-900 font-medium">{entity.name}</span>
                                    <span className="text-gray-500 ml-1">({entity.type})</span>
                                  </div>
                                  <span className="text-xs text-blue-600 bg-blue-100 px-1 py-0.5 rounded">
                                    {entity.confidence}%
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Document Summary */}
                          <div className="bg-white p-4 rounded border">
                            <h5 className="text-xs font-medium text-gray-500 mb-2 flex items-center">
                              <DocumentIcon className="h-3 w-3 mr-1 text-purple-600" />
                              DOCUMENT SUMMARY
                            </h5>
                            <p className="text-xs text-gray-700 leading-relaxed">{extractedData.documentSummary}</p>
                          </div>
                        </div>
                      )}
                  </div>
               </div>
                </div>
              </div>

              <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse space-y-2 sm:space-y-0 sm:space-x-2 sm:space-x-reverse">
                  <button 
                     type="button" 
                  onClick={handleFinalStartMatter}
                  disabled={isLoading}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <ClockIcon className="animate-spin h-4 w-4 mr-2" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <ArrowRightIcon className="h-4 w-4 mr-2" />
                      Start Matter
                    </>
                  )}
                  </button>
                  <button 
                     type="button" 
                  onClick={handleSaveDraft}
                  className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:w-auto sm:text-sm"
                >
                  Save as Draft
                </button>
                <button
                  type="button"
                  onClick={() => setAssignModalOpen(true)}
                  className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:w-auto sm:text-sm"
                >
                  <UsersIcon className="h-4 w-4 mr-2" />
                  Assign to Colleague
                </button>
                <button
                  type="button"
                  onClick={() => setShowMatterSummary(false)}
                  className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:w-auto sm:text-sm"
                >
                  Back to Edit
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* tomiwa: Create New Client Modal */}
      {createClientModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="client-modal" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setCreateClientModalOpen(false)}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div className="absolute top-0 right-0 pt-4 pr-4">
                <button
                  type="button"
                  className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                  onClick={() => setCreateClientModalOpen(false)}
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
                  </div>

              <div className="sm:flex sm:items-start">
                <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 sm:mx-0 sm:h-10 sm:w-10">
                  <UserIcon className="h-6 w-6 text-indigo-600" />
                     </div>
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left flex-1">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Create New Client
                  </h3>
                  <div className="mt-4 space-y-4">
                    {/* Client Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Client Type</label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="clientType"
                            value="individual"
                            checked={newClientForm.clientType === 'individual'}
                            onChange={(e) => setNewClientForm({...newClientForm, clientType: e.target.value})}
                            className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300"
                          />
                          <span className="ml-2 text-sm text-gray-700">Individual</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="clientType"
                            value="corporate"
                            checked={newClientForm.clientType === 'corporate'}
                            onChange={(e) => setNewClientForm({...newClientForm, clientType: e.target.value})}
                            className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300"
                          />
                          <span className="ml-2 text-sm text-gray-700">Corporate</span>
                        </label>
                     </div>
                  </div>
                  
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {newClientForm.clientType === 'individual' ? 'Full Name' : 'Company Name'} *
                      </label>
                        <input 
                           type="text"
                        value={newClientForm.name}
                        onChange={(e) => setNewClientForm({...newClientForm, name: e.target.value})}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.name ? 'border-red-300' : 'border-gray-300'}`}
                        placeholder={newClientForm.clientType === 'individual' ? 'John Doe' : 'Acme Corporation'}
                      />
                      {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                     </div>

                    {/* Email */}
                                 <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        value={newClientForm.email}
                        onChange={(e) => setNewClientForm({...newClientForm, email: e.target.value})}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.email ? 'border-red-300' : 'border-gray-300'}`}
                        placeholder="client@example.com"
                      />
                      {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                                 </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        value={newClientForm.phone}
                        onChange={(e) => setNewClientForm({...newClientForm, phone: e.target.value})}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.phone ? 'border-red-300' : 'border-gray-300'}`}
                        placeholder="+1 (555) 123-4567"
                      />
                      {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                              </div>

                    {/* Address */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Address (Optional)</label>
                      <textarea
                        value={newClientForm.address}
                        onChange={(e) => setNewClientForm({...newClientForm, address: e.target.value})}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="123 Main St, City, State, ZIP"
                      />
                     </div>
                        </div>
                  </div>
               </div>
               
              <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                  <button 
                     type="button" 
                  onClick={handleSaveNewClient}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Create Client
                  </button>
                  <button 
                     type="button" 
                  onClick={() => setCreateClientModalOpen(false)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:mt-0 sm:w-auto sm:text-sm"
                  >
                  Cancel
                  </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* tomiwa: Assign to Colleague Modal */}
      {assignModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setAssignModalOpen(false)}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div className="absolute top-0 right-0 pt-4 pr-4">
                  <button 
                     type="button" 
                  className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                  onClick={() => setAssignModalOpen(false)}
                  >
                  <span className="sr-only">Close</span>
                  <XMarkIcon className="h-6 w-6" />
                  </button>
               </div>
              <div>
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100">
                  <UsersIcon className="h-6 w-6 text-indigo-600" aria-hidden="true" />
            </div>
                <div className="mt-3 text-center sm:mt-5">
                  <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    Assign to Colleague
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Select a colleague to assign this matter to. They will receive a notification immediately.
                    </p>
                    <div className="mt-4 relative rounded-md shadow-sm">
                        <input 
                           type="text"
                           className="focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md py-2 border pl-3"
                          placeholder="Search colleagues..."
                           value={colleagueSearch}
                           onChange={(e) => setColleagueSearch(e.target.value)}
                          autoFocus
                        />
                     </div>
                    <div className="mt-4 max-h-48 overflow-y-auto text-left border rounded-md">
                       {MOCK_COLLEAGUES.filter(c => c.name.toLowerCase().includes(colleagueSearch.toLowerCase())).map((colleague) => (
                          <button
                             key={colleague.id}
                             className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b last:border-b-0 flex justify-between items-center"
                             onClick={() => handleAssignColleague(colleague)}
                          >
                                 <div>
                                    <p className="text-sm font-medium text-gray-900">{colleague.name}</p>
                                    <p className="text-xs text-gray-500">{colleague.role}</p>
                                 </div>
                             <span className="text-indigo-600 text-xs font-medium">Assign</span>
                          </button>
                           ))}
                        </div>
                  </div>
                </div>
               </div>
              <div className="mt-5 sm:mt-6">
                  <button 
                     type="button" 
                  className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:text-sm"
                  onClick={() => setAssignModalOpen(false)}
                >
                  Cancel
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </LawyerLayout>
  );
}
