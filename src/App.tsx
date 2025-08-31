import React, { useState, useEffect } from 'react';
import { HomePage } from './pages/HomePage';
import { RouteDetail } from './pages/RouteDetail';
import { AdminDashboard } from './pages/AdminDashboard';
import { ChatAssistant } from './components/ChatAssistant';
import { trackingService } from './services/trackingService';
import { Shield, Home } from 'lucide-react';

type Page = 'home' | 'route' | 'admin';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Start live tracking service
    trackingService.startTracking();
    
    return () => {
      trackingService.stopTracking();
    };
  }, []);

  const handleRouteSelect = (routeId: string) => {
    setSelectedRouteId(routeId);
    setCurrentPage('route');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedRouteId('');
  };

  const toggleAdmin = () => {
    setIsAdmin(!isAdmin);
    setCurrentPage(isAdmin ? 'home' : 'admin');
  };

  return (
    <div className="relative">
      {/* Admin Toggle */}
      <button
        onClick={toggleAdmin}
        className="fixed top-6 right-6 bg-white shadow-lg border border-gray-200 text-gray-600 hover:text-gray-900 p-3 rounded-full hover:shadow-xl transition-all duration-300 z-40"
        title={isAdmin ? 'Exit Admin' : 'Admin Dashboard'}
      >
        {isAdmin ? <Home className="w-5 h-5" /> : <Shield className="w-5 h-5" />}
      </button>

      {/* Page Content */}
      {currentPage === 'home' && (
        <HomePage onRouteSelect={handleRouteSelect} />
      )}
      
      {currentPage === 'route' && (
        <RouteDetail 
          routeId={selectedRouteId} 
          onBack={handleBackToHome}
        />
      )}
      
      {currentPage === 'admin' && (
        <AdminDashboard />
      )}

      {/* Chat Assistant (not shown in admin) */}
      {currentPage !== 'admin' && <ChatAssistant />}
    </div>
  );
}

export default App;