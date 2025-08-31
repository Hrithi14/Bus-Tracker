import React from 'react';
import { BusStop } from '../types';
import { MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface RouteTimelineProps {
  stops: BusStop[];
  currentStopIndex: number;
}

export const RouteTimeline: React.FC<RouteTimelineProps> = ({ stops, currentStopIndex }) => {
  const getStopStatus = (index: number) => {
    if (index < currentStopIndex) return 'completed';
    if (index === currentStopIndex) return 'current';
    return 'upcoming';
  };

  const getStopIcon = (stop: BusStop, status: string) => {
    if (status === 'completed') return <CheckCircle className="w-5 h-5 text-green-600" />;
    if (status === 'current') return <MapPin className="w-5 h-5 text-blue-600" />;
    if (stop.delay && stop.delay > 0) return <AlertCircle className="w-5 h-5 text-red-500" />;
    return <Clock className="w-5 h-5 text-gray-400" />;
  };

  const getTimeDisplay = (stop: BusStop) => {
    if (stop.actualTime) {
      const delayText = stop.delay ? ` (${stop.delay > 0 ? '+' : ''}${stop.delay}m)` : '';
      return `${stop.actualTime}${delayText}`;
    }
    return stop.estimatedTime;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Route Timeline</h3>
      
      <div className="space-y-4">
        {stops.map((stop, index) => {
          const status = getStopStatus(index);
          
          return (
            <div key={stop.id} className="flex items-center gap-4">
              <div className="flex-shrink-0">
                {getStopIcon(stop, status)}
              </div>
              
              <div className={`h-px flex-1 ${
                status === 'completed' ? 'bg-green-300' : 
                status === 'current' ? 'bg-blue-300' : 'bg-gray-200'
              }`} />
              
              <div className="flex-shrink-0 text-right min-w-[80px]">
                <div className={`text-sm font-medium ${
                  status === 'completed' ? 'text-green-600' : 
                  status === 'current' ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {getTimeDisplay(stop)}
                </div>
                {stop.delay && stop.delay > 0 && (
                  <div className="text-xs text-red-500">
                    +{stop.delay}m delay
                  </div>
                )}
              </div>
              
              <div className="flex-shrink-0 min-w-[120px]">
                <div className={`font-medium text-sm ${
                  status === 'completed' ? 'text-green-700' : 
                  status === 'current' ? 'text-blue-700' : 'text-gray-700'
                }`}>
                  {stop.name}
                </div>
                {status === 'current' && (
                  <div className="text-xs text-blue-500 animate-pulse">
                    Bus approaching
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};