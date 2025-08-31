import { Bus } from '../types';
import { cellTowerService } from './cellTowerService';
import { apiService } from './apiService';

class TrackingService {
  private updateInterval: NodeJS.Timeout | null = null;
  private listeners: Set<(buses: Bus[]) => void> = new Set();

  startTracking() {
    if (this.updateInterval) return;

    this.updateInterval = setInterval(async () => {
      try {
        const buses = await apiService.getBuses();
        const updatedBuses = await Promise.all(
          buses.map(async (bus) => {
            if (bus.cellTowerId && bus.status === 'moving') {
              try {
                const newLocation = await cellTowerService.getLocationFromTowerId(bus.cellTowerId);
                return {
                  ...bus,
                  currentLocation: newLocation,
                  lastUpdate: new Date().toISOString()
                };
              } catch (error) {
                console.error('Failed to update bus location:', error);
                return bus;
              }
            }
            return bus;
          })
        );

        this.notifyListeners(updatedBuses);
      } catch (error) {
        console.error('Tracking update failed:', error);
      }
    }, 30000); // Update every 30 seconds
  }

  stopTracking() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  }

  subscribe(callback: (buses: Bus[]) => void) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notifyListeners(buses: Bus[]) {
    this.listeners.forEach(callback => callback(buses));
  }

  calculateETA(busLocation: [number, number], stopLocation: [number, number], averageSpeed: number = 20): number {
    // Simple distance calculation (Haversine formula approximation)
    const R = 6371; // Earth's radius in km
    const dLat = (stopLocation[0] - busLocation[0]) * Math.PI / 180;
    const dLon = (stopLocation[1] - busLocation[1]) * Math.PI / 180;
    
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(busLocation[0] * Math.PI / 180) * Math.cos(stopLocation[0] * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    
    // Return ETA in minutes
    return Math.round((distance / averageSpeed) * 60);
  }
}

export const trackingService = new TrackingService();