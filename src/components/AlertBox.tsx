import React from 'react';
import { Alert } from '../types';
import { AlertTriangle, Clock, AlertCircle, Info } from 'lucide-react';

interface AlertBoxProps {
  alerts: Alert[];
}

export const AlertBox: React.FC<AlertBoxProps> = ({ alerts }) => {
  if (alerts.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center gap-2 text-green-700">
          <Info className="w-5 h-5" />
          <span className="font-medium">All Clear!</span>
        </div>
        <p className="text-green-600 text-sm mt-1">No delays or issues reported.</p>
      </div>
    );
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'delay': return <Clock className="w-5 h-5" />;
      case 'early': return <AlertCircle className="w-5 h-5" />;
      case 'diversion': return <AlertTriangle className="w-5 h-5" />;
      case 'breakdown': return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-50 border-red-200 text-red-700';
      case 'medium': return 'bg-yellow-50 border-yellow-200 text-yellow-700';
      case 'low': return 'bg-blue-50 border-blue-200 text-blue-700';
      default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-gray-900">Live Alerts</h3>
      {alerts.map((alert) => (
        <div 
          key={alert.id} 
          className={`border rounded-xl p-4 ${getAlertColor(alert.severity)}`}
        >
          <div className="flex items-start gap-3">
            {getAlertIcon(alert.type)}
            <div className="flex-1">
              <p className="font-medium text-sm">{alert.message}</p>
              <p className="text-xs mt-1 opacity-70">
                {new Date(alert.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};