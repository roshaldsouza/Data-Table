import React from 'react';
import { User } from '../data/sampleData';

interface StatusBadgeProps {
  status: User['status'];
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusClasses = () => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Inactive':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusClasses()}`}>
      <span className={`w-1.5 h-1.5 mr-1.5 rounded-full ${
        status === 'Active' ? 'bg-emerald-500' :
        status === 'Inactive' ? 'bg-red-500' :
        status === 'Pending' ? 'bg-amber-500' : 'bg-gray-500'
      }`} />
      {status}
    </span>
  );
};

export default StatusBadge;