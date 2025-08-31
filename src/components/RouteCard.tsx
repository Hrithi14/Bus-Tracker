import React from 'react';
import { BusRoute } from '../types';
import { MapPin, Clock, Users, AlertTriangle } from 'lucide-react';

interface RouteCardProps {
  route: BusRoute;
  onClick: () => void;
}

export const RouteCard: React.FC<RouteCardProps> = ({ route, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'delayed': return 'bg-red-100 text-red-800 border-red-200';
      case 'early': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delayed': return <AlertTriangle className="w-4 h-4" />;
      case 'early': return <Clock className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 border border-gray-100"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{route.number}</h3>
            <p className="text-gray-600 text-sm">{route.name}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${getStatusColor(route.status)}`}>
            {getStatusIcon(route.status)}
            {route.status.charAt(0).toUpperCase() + route.status.slice(1)}
          </span>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{route.startStop} → {route.endStop}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{route.frequency}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="w-4 h-4" />
            <span className="text-sm">{route.activeBuses.length} active bus{route.activeBuses.length !== 1 ? 'es' : ''}</span>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-blue-600">₹{route.fare}</span>
            <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
              View Details →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};