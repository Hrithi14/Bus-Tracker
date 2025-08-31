import React, { useEffect, useState } from 'react';
import { BusRoute } from '../types';
import { apiService } from '../services/apiService';
import { RouteCard } from '../components/RouteCard';
import { SearchBar } from '../components/SearchBar';
import { Bus, MapPin, Clock, Smartphone, MessageCircle } from 'lucide-react';

interface HomePageProps {
  onRouteSelect: (routeId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onRouteSelect }) => {
  const [routes, setRoutes] = useState<BusRoute[]>([]);
  const [filteredRoutes, setFilteredRoutes] = useState<BusRoute[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRoutes = async () => {
      try {
        const routesData = await apiService.getRoutes();
        setRoutes(routesData);
        setFilteredRoutes(routesData);
      } catch (error) {
        console.error('Failed to load routes:', error);
      } finally {
        setLoading(false);
      }
    };

    loadRoutes();
  }, []);

  const handleSearch = (query: string) => {
    const filtered = routes.filter(route =>
      route.name.toLowerCase().includes(query.toLowerCase()) ||
      route.number.toLowerCase().includes(query.toLowerCase()) ||
      route.startStop.toLowerCase().includes(query.toLowerCase()) ||
      route.endStop.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredRoutes(filtered);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Bus className="w-12 h-12 text-blue-600 animate-bounce mx-auto mb-4" />
          <p className="text-gray-600">Loading routes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Bus className="w-10 h-10 text-blue-600" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Mangalore Bus Tracker
              </h1>
            </div>
            <p className="text-gray-600 text-lg">Real-time bus tracking with AI assistance</p>
          </div>
          
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {/* Stats Banner */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{routes.length}</div>
            <div className="text-gray-600">Active Routes</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <Bus className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">
              {routes.reduce((acc, route) => acc + route.activeBuses.length, 0)}
            </div>
            <div className="text-gray-600">Buses Running</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">Live</div>
            <div className="text-gray-600">Tracking</div>
          </div>
        </div>

        {/* Routes Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Routes</h2>
          {filteredRoutes.length === 0 ? (
            <div className="text-center py-12">
              <Bus className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No routes found matching your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRoutes.map((route) => (
                <RouteCard 
                  key={route.id} 
                  route={route} 
                  onClick={() => onRouteSelect(route.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How to Use</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Track Live</h3>
              <p className="text-gray-600 text-sm">See real-time bus locations and accurate ETAs</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Ask AI</h3>
              <p className="text-gray-600 text-sm">Chat with our AI assistant for instant answers</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">SMS Access</h3>
              <p className="text-gray-600 text-sm">Get updates via SMS when you're offline</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};