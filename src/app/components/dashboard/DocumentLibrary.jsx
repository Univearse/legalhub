// tomiwa: Document Library Component - Drafts, in-review, completed, sealed documents with filters
// Directory: /src/app/components/dashboard/DocumentLibrary.jsx
// Document management interface with categories, search, and quick actions

'use client';

import { useState } from 'react';
import { 
  DocumentIcon, 
  FunnelIcon, 
  MagnifyingGlassIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  PencilIcon,
  ShieldCheckIcon 
} from '@heroicons/react/24/outline';

export default function DocumentLibrary({ documents }) {
  // tomiwa: State for filtering and search
  const [activeFilter, setActiveFilter] = useState('all'); // johnson: Existing filter state
  const [searchTerm, setSearchTerm] = useState(''); // tomiwa: New search functionality

  // tomiwa: Document type categories with counts and styling
  const documentCategories = [
    { id: 'all', label: 'All Documents', count: documents.length, color: 'text-slate-700' },
    { id: 'draft', label: 'Drafts', count: documents.filter(d => d.type === 'draft').length, color: 'text-blue-600' },
    { id: 'in-review', label: 'In Review', count: documents.filter(d => d.type === 'in-review').length, color: 'text-amber-600' },
    { id: 'completed', label: 'Completed', count: documents.filter(d => d.type === 'completed').length, color: 'text-green-600' },
    { id: 'sealed', label: 'Sealed', count: documents.filter(d => d.type === 'sealed').length, color: 'text-purple-600' }
  ];

  // tomiwa: Filter documents based on active filter and search term
  const filteredDocuments = documents.filter(doc => {
    const matchesFilter = activeFilter === 'all' || doc.type === activeFilter;
    const matchesSearch = searchTerm === '' || 
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.client.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // tomiwa: Get document type styling and icon
  const getDocumentTypeStyles = (type) => {
    switch (type) {
      case 'draft':
        return {
          bg: 'bg-blue-50 border-blue-200',
          text: 'text-blue-700',
          badge: 'bg-blue-100 text-blue-800',
          icon: PencilIcon
        };
      case 'in-review':
        return {
          bg: 'bg-amber-50 border-amber-200',
          text: 'text-amber-700',
          badge: 'bg-amber-100 text-amber-800',
          icon: EyeIcon
        };
      case 'completed':
        return {
          bg: 'bg-green-50 border-green-200',
          text: 'text-green-700',
          badge: 'bg-green-100 text-green-800',
          icon: DocumentIcon
        };
      case 'sealed':
        return {
          bg: 'bg-purple-50 border-purple-200',
          text: 'text-purple-700',
          badge: 'bg-purple-100 text-purple-800',
          icon: ShieldCheckIcon
        };
      default:
        return {
          bg: 'bg-slate-50 border-slate-200',
          text: 'text-slate-700',
          badge: 'bg-slate-100 text-slate-800',
          icon: DocumentIcon
        };
    }
  };

  // tomiwa: Handle document actions
  const handleDocumentAction = (action, document) => {
    // johnson: Existing document action logic would go here
    // tomiwa: Handle view, download, edit actions
    console.log(`${action} document:`, document.name);
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200">
      {/* tomiwa: Section header with search and filters */}
      <div className="px-6 py-4 border-b border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Document Library</h2>
            <p className="text-sm text-slate-600">
              Manage drafts, reviews, and sealed documents
            </p>
          </div>
          
          {/* tomiwa: Search and filter controls */}
          <div className="flex items-center space-x-3">
            {/* tomiwa: Search input */}
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                  w-48"
              />
            </div>
            
            {/* tomiwa: Filter button */}
            <button className="flex items-center space-x-1 px-3 py-2 border border-slate-300 rounded-lg text-sm hover:bg-slate-50">
              <FunnelIcon className="h-4 w-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* tomiwa: Category filter tabs */}
        <div className="flex items-center space-x-1 mt-4 overflow-x-auto">
          {documentCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === category.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <span>{category.label}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                activeFilter === category.id
                  ? 'bg-blue-200 text-blue-800'
                  : 'bg-slate-200 text-slate-600'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* tomiwa: Document list */}
      <div className="max-h-96 overflow-y-auto">
        {filteredDocuments.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {filteredDocuments.map((document) => {
              const styles = getDocumentTypeStyles(document.type);
              const IconComponent = styles.icon;

              return (
                <div
                  key={document.id}
                  className="p-4 hover:bg-slate-50 transition-colors"
                >
                  {/* tomiwa: Document item layout */}
                  <div className="flex items-center justify-between">
                    
                    {/* tomiwa: Left section - Document info */}
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                      {/* tomiwa: Document type icon */}
                      <div className={`flex-shrink-0 w-8 h-8 rounded ${styles.bg} border ${styles.bg.replace('bg-', 'border-').replace('-50', '-200')} flex items-center justify-center`}>
                        <IconComponent className={`h-4 w-4 ${styles.text}`} />
                      </div>

                      {/* tomiwa: Document details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium text-slate-900 truncate">
                            {document.name}
                          </h3>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${styles.badge}`}>
                            {document.type.replace('-', ' ')}
                          </span>
                        </div>
                        
                        {/* tomiwa: Document metadata */}
                        <div className="flex items-center space-x-4 text-sm text-slate-600">
                          <span>Client: {document.client}</span>
                          <span>•</span>
                          <span>{document.size}</span>
                          <span>•</span>
                          <span>Modified {document.lastModified}</span>
                        </div>
                      </div>
                    </div>

                    {/* tomiwa: Right section - Document actions */}
                    <div className="flex items-center space-x-2 ml-4">
                      {/* tomiwa: View document */}
                      <button
                        onClick={() => handleDocumentAction('view', document)}
                        className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                        title="View document"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>

                      {/* tomiwa: Download document */}
                      <button
                        onClick={() => handleDocumentAction('download', document)}
                        className="p-1.5 text-slate-600 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                        title="Download document"
                      >
                        <ArrowDownTrayIcon className="h-4 w-4" />
                      </button>

                      {/* tomiwa: Edit document (only for drafts and in-review) */}
                      {(document.type === 'draft' || document.type === 'in-review') && (
                        <button
                          onClick={() => handleDocumentAction('edit', document)}
                          className="p-1.5 text-slate-600 hover:text-amber-600 hover:bg-amber-50 rounded transition-colors"
                          title="Edit document"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* tomiwa: Empty state */
          <div className="p-8 text-center">
            <DocumentIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-sm font-medium text-slate-900 mb-1">
              {searchTerm ? 'No documents found' : 'No documents yet'}
            </h3>
            <p className="text-xs text-slate-600">
              {searchTerm 
                ? 'Try adjusting your search terms or filters'
                : 'Upload documents to get started'
              }
            </p>
          </div>
        )}
      </div>

      {/* tomiwa: Library summary footer */}
      <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 rounded-b-lg">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-4 text-slate-600">
            <span>Library Status:</span>
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                <span>{documents.filter(d => d.type === 'draft').length} drafts</span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                <span>{documents.filter(d => d.type === 'in-review').length} in review</span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                <span>{documents.filter(d => d.type === 'completed').length} completed</span>
              </span>
            </div>
          </div>
          
          {/* tomiwa: Upload new document button */}
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Upload new →
          </button>
        </div>
      </div>
    </div>
  );
}
