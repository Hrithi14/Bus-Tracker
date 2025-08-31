import React, { useEffect, useState } from 'react';
import { BusRoute, Bus, Alert } from '../types';
import { apiService } from '../services/apiService';
import { RouteTimeline } from '../components/RouteTimeline';
import { MapView } from '../components/MapView';
import { AlertBox } from '../components/AlertBox';
import { ArrowLeft, Bus as BusIcon, MapPin, Clock } from 'lucide-react';

interface RouteDetailProps {
  routeId: string;
  onBack: () => void;
}

export const RouteDetail: React.FC<RouteDetailProps> = ({ routeId, onBack }) => {
  const [route, setRoute] = useState<BusRoute | null>(null);
  const [buses, setBuses] = useState<Bus[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRouteData = async () => {
      try {
        const [routeData, busesData, alertsData] = await Promise.all([
          apiService.getRoute(routeId),
          apiService.getBuses(),
          apiService.getAlerts()
        ]);
        
        setRoute(routeData);
        setBuses(busesData.filter(bus => bus.routeId === routeId));
        setAlerts(alertsData.filter(alert => alert.routeId === routeId));
      } catch (error) {
        console.error('Failed to load route data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadRouteData();
  }, [routeId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <BusIcon className="w-12 h-12 text-blue-600 animate-bounce mx-auto mb-4" />
          <p className="text-gray-600">Loading route details...</p>
        </div>
      </div>
    );
  }

  if (!route) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Route not found</p>
          <button 
            onClick={onBack}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const currentStopIndex = buses.length > 0 ? buses[0].currentStopIndex : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-4 mb-4">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">{route.number}</h1>
              <p className="text-gray-600">{route.name}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">₹{route.fare}</div>
              <div className="text-sm text-gray-500">{route.frequency}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{route.startStop} → {route.endStop}</span>
            </div>
            <div className="flex items-center gap-2">
              <BusIcon className="w-4 h-4" />
              <span>{buses.length} active bus{buses.length !== 1 ? 'es' : ''}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Last updated: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline and Map */}
          <div className="lg:col-span-2 space-y-8">
            <RouteTimeline stops={route.stops} currentStopIndex={currentStopIndex} />
            <MapView route={route} buses={buses} />
          </div>
          
          {/* Alerts Sidebar */}
          <div className="lg:col-span-1">
            <AlertBox alerts={alerts} />
          </div>
        </div>
      </div>
    </div>
  );
};