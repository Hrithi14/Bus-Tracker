import React, { useState, useEffect } from 'react';
import { BusRoute, Bus, Alert } from '../types';
import { apiService } from '../services/apiService';
import { AlertBox } from '../components/AlertBox';
import { Shield, Bus as BusIcon, MapPin, AlertTriangle, Plus, Edit, Trash2 } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [routes, setRoutes] = useState<BusRoute[]>([]);
  const [buses, setBuses] = useState<Bus[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [activeTab, setActiveTab] = useState<'routes' | 'buses' | 'alerts'>('routes');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [routesData, busesData, alertsData] = await Promise.all([
          apiService.getRoutes(),
          apiService.getBuses(),
          apiService.getAlerts()
        ]);
        
        setRoutes(routesData);
        setBuses(busesData);
        setAlerts(alertsData);
      } catch (error) {
        console.error('Failed to load admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const TabButton: React.FC<{ id: string; label: string; icon: React.ReactNode; count?: number }> = 
    ({ id, label, icon, count }) => (
      <button
        onClick={() => setActiveTab(id as any)}
        className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-colors ${
          activeTab === id 
            ? 'bg-blue-600 text-white' 
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        {icon}
        <span>{label}</span>
        {count !== undefined && (
          <span className={`px-2 py-1 rounded-full text-xs ${
            activeTab === id ? 'bg-white/20' : 'bg-gray-300'
          }`}>
            {count}
          </span>
        )}
      </button>
    );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          </div>
          
          <div className="flex gap-4">
            <TabButton 
              id="routes" 
              label="Routes" 
              icon={<MapPin className="w-4 h-4" />} 
              count={routes.length}
            />
            <TabButton 
              id="buses" 
              label="Buses" 
              icon={<BusIcon className="w-4 h-4" />} 
              count={buses.length}
            />
            <TabButton 
              id="alerts" 
              label="Alerts" 
              icon={<AlertTriangle className="w-4 h-4" />} 
              count={alerts.length}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'routes' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Manage Routes</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Route
              </button>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Route</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Path</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Status</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Active Buses</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.map((route) => (
                    <tr key={route.id} className="border-t border-gray-200 hover:bg-gray-50">
                      <td className="py-4 px-6">
                        <div>
                          <div className="font-medium text-gray-900">{route.number}</div>
                          <div className="text-sm text-gray-500">{route.frequency}</div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        {route.startStop} → {route.endStop}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          route.status === 'active' ? 'bg-green-100 text-green-800' :
                          route.status === 'delayed' ? 'bg-red-100 text-red-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {route.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        {route.activeBuses.length}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          <button className="p-1 text-blue-600 hover:bg-blue-100 rounded">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-1 text-red-600 hover:bg-red-100 rounded">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'buses' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Monitor Buses</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Bus
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {buses.map((bus) => {
                const route = routes.find(r => r.id === bus.routeId);
                return (
                  <div key={bus.id} className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">Bus {bus.id.split('-')[1]}</h3>
                        <p className="text-gray-600 text-sm">{route?.name || 'Unknown Route'}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        bus.status === 'moving' ? 'bg-green-100 text-green-800' :
                        bus.status === 'stopped' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {bus.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>Location: {bus.currentLocation[0].toFixed(4)}, {bus.currentLocation[1].toFixed(4)}</div>
                      <div>Cell Tower: {bus.cellTowerId}</div>
                      <div>Last Update: {new Date(bus.lastUpdate).toLocaleTimeString()}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'alerts' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">System Alerts</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                New Alert
              </button>
            </div>
            
            <AlertBox alerts={alerts} />
          </div>
        )}
      </div>
    </div>
  );
};