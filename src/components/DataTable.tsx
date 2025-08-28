import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Search, Filter, Eye, EyeOff, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { User, columnConfig } from '../data/sampleData';
import StatusBadge from './StatusBadge';

interface DataTableProps {
  data: User[];
}

type SortField = keyof User;
type SortDirection = 'asc' | 'desc';

interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const [sortConfig, setSortConfig] = useState<SortConfig[]>([]);
  const [filter, setFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [visibleColumns, setVisibleColumns] = useState<string[]>(
    columnConfig.map(col => col.key)
  );
  const [showColumnSettings, setShowColumnSettings] = useState(false);

  const handleSort = (field: SortField, multiSort: boolean = false) => {
    if (!multiSort) {
      // Single column sort
      const existingSort = sortConfig.find(sort => sort.field === field);
      if (existingSort) {
        if (existingSort.direction === 'asc') {
          setSortConfig([{ field, direction: 'desc' }]);
        } else {
          setSortConfig([]);
        }
      } else {
        setSortConfig([{ field, direction: 'asc' }]);
      }
    } else {
      // Multi-column sort
      const existingIndex = sortConfig.findIndex(sort => sort.field === field);
      if (existingIndex !== -1) {
        const newSortConfig = [...sortConfig];
        if (newSortConfig[existingIndex].direction === 'asc') {
          newSortConfig[existingIndex].direction = 'desc';
        } else {
          newSortConfig.splice(existingIndex, 1);
        }
        setSortConfig(newSortConfig);
      } else {
        setSortConfig([...sortConfig, { field, direction: 'asc' }]);
      }
    }
    setCurrentPage(1);
  };

  const getSortIcon = (field: SortField) => {
    const sortIndex = sortConfig.findIndex(sort => sort.field === field);
    if (sortIndex === -1) return <ChevronUp className="w-4 h-4 text-gray-300" />;
    
    const sort = sortConfig[sortIndex];
    return (
      <div className="flex items-center">
        {sort.direction === 'asc' ? 
          <ChevronUp className="w-4 h-4 text-blue-600" /> : 
          <ChevronDown className="w-4 h-4 text-blue-600" />
        }
        {sortConfig.length > 1 && (
          <span className="ml-1 text-xs bg-blue-100 text-blue-600 rounded-full w-4 h-4 flex items-center justify-center">
            {sortIndex + 1}
          </span>
        )}
      </div>
    );
  };

  const filteredAndSortedData = useMemo(() => {
    let filtered = data;

    // Apply filter
    if (filter) {
      filtered = data.filter(item =>
        Object.values(item).some(value =>
          value.toString().toLowerCase().includes(filter.toLowerCase())
        )
      );
    }

    // Apply sorting
    if (sortConfig.length > 0) {
      filtered = [...filtered].sort((a, b) => {
        for (const sort of sortConfig) {
          const aValue = a[sort.field];
          const bValue = b[sort.field];
          
          let comparison = 0;
          if (aValue < bValue) comparison = -1;
          if (aValue > bValue) comparison = 1;
          
          if (comparison !== 0) {
            return sort.direction === 'asc' ? comparison : -comparison;
          }
        }
        return 0;
      });
    }

    return filtered;
  }, [data, filter, sortConfig]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredAndSortedData.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredAndSortedData, currentPage, rowsPerPage]);

  const totalPages = Math.ceil(filteredAndSortedData.length / rowsPerPage);

  const formatValue = (value: any, key: string) => {
    if (key === 'accountBalance') {
      return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
    }
    if (key === 'dateJoined') {
      return new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    }
    if (key === 'status') {
      return <StatusBadge status={value} />;
    }
    return value;
  };

  const toggleColumnVisibility = (columnKey: string) => {
    setVisibleColumns(prev => 
      prev.includes(columnKey)
        ? prev.filter(col => col !== columnKey)
        : [...prev, columnKey]
    );
  };

  const visibleColumnConfig = columnConfig.filter(col => visibleColumns.includes(col.key));

  return (
    <div className="w-full">
      {/* Header Controls */}
      <div className="mb-6 space-y-4 lg:space-y-0 lg:flex lg:items-center lg:justify-between">
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search across all columns..."
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">
              {filteredAndSortedData.length} of {data.length} results
            </span>
          </div>
          
          <div className="relative">
            <button
              onClick={() => setShowColumnSettings(!showColumnSettings)}
              className="flex items-center space-x-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <Settings className="w-4 h-4" />
              <span>Columns</span>
            </button>
            
            {showColumnSettings && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <div className="p-2">
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Toggle Columns
                  </div>
                  {columnConfig.map(col => (
                    <label key={col.key} className="flex items-center space-x-2 py-1 hover:bg-gray-50 rounded px-2">
                      <input
                        type="checkbox"
                        checked={visibleColumns.includes(col.key)}
                        onChange={() => toggleColumnVisibility(col.key)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{col.label}</span>
                      {visibleColumns.includes(col.key) ? 
                        <Eye className="w-3 h-3 text-gray-400" /> : 
                        <EyeOff className="w-3 h-3 text-gray-400" />
                      }
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {visibleColumnConfig.map(col => (
                  <th
                    key={col.key}
                    onClick={() => col.sortable && handleSort(col.key as SortField, false)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      if (col.sortable) handleSort(col.key as SortField, true);
                    }}
                    className={`px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                      col.sortable ? 'cursor-pointer hover:bg-gray-100 transition-colors duration-150' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span>{col.label}</span>
                      {col.sortable && getSortIcon(col.key as SortField)}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedData.map((row, index) => (
                <tr 
                  key={row.id} 
                  className={`hover:bg-gray-50 transition-colors duration-150 ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
                  }`}
                >
                  {visibleColumnConfig.map(col => (
                    <td key={col.key} className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className={col.key === 'name' ? 'font-medium text-gray-900' : 'text-gray-600'}>
                        {formatValue(row[col.key as keyof User], col.key)}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">Rows per page:</span>
              <select
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
            
            <div className="text-sm text-gray-700">
              Showing {((currentPage - 1) * rowsPerPage) + 1} to{' '}
              {Math.min(currentPage * rowsPerPage, filteredAndSortedData.length)} of{' '}
              {filteredAndSortedData.length} results
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center space-x-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNumber;
                if (totalPages <= 5) {
                  pageNumber = i + 1;
                } else if (currentPage <= 3) {
                  pageNumber = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNumber = totalPages - 4 + i;
                } else {
                  pageNumber = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNumber}
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${
                      pageNumber === currentPage
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex items-center space-x-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Multi-sort Help Text */}
      {sortConfig.length > 0 && (
        <div className="mt-4 text-xs text-gray-500 bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
            <div>
              <strong>Pro tip:</strong> Right-click column headers for multi-column sorting. 
              Currently sorting by: {sortConfig.map((sort, index) => (
                <span key={sort.field} className="font-medium">
                  {columnConfig.find(col => col.key === sort.field)?.label} ({sort.direction})
                  {index < sortConfig.length - 1 ? ', ' : ''}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;