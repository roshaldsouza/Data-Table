import React from 'react';
import { Database } from 'lucide-react';
import DataTable from './components/DataTable';
import { sampleUsers } from './data/sampleData';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Data Table</h1>
                <p className="text-sm text-gray-500">Advanced React Data Table with Full Features</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {sampleUsers.length} total records
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">User Management</h2>
          <p className="text-gray-600">
            Manage user data with advanced sorting, filtering, and pagination capabilities. 
            Click column headers to sort, right-click for multi-column sorting, and use the search to filter across all fields.
          </p>
        </div>
        
        <DataTable data={sampleUsers} />
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <div className="text-sm text-gray-500">
              Built with React, TypeScript, and Tailwind CSS
            </div>
            <div className="mt-2 sm:mt-0 text-sm text-gray-500">
              Featuring responsive design and advanced data table functionality
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;