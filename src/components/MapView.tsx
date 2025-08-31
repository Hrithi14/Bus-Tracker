import React, { useEffect, useRef } from 'react';
import { BusRoute, Bus } from '../types';

interface MapViewProps {
  route: BusRoute;
  buses: Bus[];
}

export const MapView: React.FC<MapViewProps> = ({ route, buses }) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This would normally integrate with Leaflet.js
    // For now, we'll create a mock map visualization
    if (mapRef.current) {
      mapRef.current.innerHTML = ''; // Clear previous content
      
      // Create mock map container
      const mapContainer = document.createElement('div');
      mapContainer.className = 'relative w-full h-full bg-gradient-to-br from-blue-100 to-green-100 rounded-lg overflow-hidden';
      
      // Add route path
      const routePath = document.createElement('div');
      routePath.className = 'absolute inset-4 border-4 border-dashed border-blue-400 rounded-lg opacity-60';
      mapContainer.appendChild(routePath);
      
      // Add stops
      route.stops.forEach((stop, index) => {
        const stopMarker = document.createElement('div');
        stopMarker.className = 'absolute w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2';
        stopMarker.style.left = `${20 + (index * 60 / route.stops.length)}%`;
        stopMarker.style.top = `${30 + Math.sin(index) * 20}%`;
        
        const stopLabel = document.createElement('div');
        stopLabel.className = 'absolute top-6 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium shadow-md whitespace-nowrap';
        stopLabel.textContent = stop.name;
        stopMarker.appendChild(stopLabel);
        
        mapContainer.appendChild(stopMarker);
      });
      
      // Add bus markers
      buses.forEach((bus, index) => {
        const busMarker = document.createElement('div');
        busMarker.className = 'absolute w-6 h-6 bg-red-500 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2 animate-pulse';
        busMarker.style.left = `${25 + (bus.currentStopIndex * 60 / route.stops.length)}%`;
        busMarker.style.top = `${25 + Math.sin(bus.currentStopIndex + index) * 25}%`;
        
        const busLabel = document.createElement('div');
        busLabel.className = 'absolute top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium shadow-md';
        busLabel.textContent = `Bus ${bus.id.split('-')[1]}`;
        busMarker.appendChild(busLabel);
        
        mapContainer.appendChild(busMarker);
      });
      
      mapRef.current.appendChild(mapContainer);
    }
  }, [route, buses]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Live Map</h3>
      <div ref={mapRef} className="w-full h-80 rounded-lg border-2 border-gray-200">
        <div className="flex items-center justify-center h-full text-gray-500">
          Loading map...
        </div>
      </div>
      <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
          <span>Bus Stops</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span>Active Buses</span>
        </div>
      </div>
    </div>
  );
};