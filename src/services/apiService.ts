import { BusRoute, Bus, Alert, AIResponse } from '../types';
import { mockRoutes, mockBuses, mockAlerts } from './mockData';

class APIService {
  private routes: BusRoute[] = mockRoutes;
  private buses: Bus[] = mockBuses;
  private alerts: Alert[] = mockAlerts;

  // Simulate API delay
  private delay(ms: number = 300): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async getRoutes(): Promise<BusRoute[]> {
    await this.delay();
    return this.routes.map(route => ({
      ...route,
      activeBuses: this.buses.filter(bus => bus.routeId === route.id)
    }));
  }

  async getRoute(id: string): Promise<BusRoute | null> {
    await this.delay();
    const route = this.routes.find(r => r.id === id);
    if (!route) return null;
    
    return {
      ...route,
      activeBuses: this.buses.filter(bus => bus.routeId === route.id)
    };
  }

  async getBuses(): Promise<Bus[]> {
    await this.delay();
    return this.buses;
  }

  async getAlerts(): Promise<Alert[]> {
    await this.delay();
    return this.alerts;
  }

  async getETA(routeId: string, stopName: string): Promise<string> {
    await this.delay();
    const route = this.routes.find(r => r.id === routeId);
    if (!route) return 'Route not found';

    const stop = route.stops.find(s => s.name.toLowerCase().includes(stopName.toLowerCase()));
    if (!stop) return 'Stop not found';

    if (stop.isCompleted) return 'Already passed';
    
    const delayText = stop.delay ? ` (${stop.delay > 0 ? 'delayed' : 'early'} by ${Math.abs(stop.delay)} mins)` : '';
    return `Expected at ${stop.estimatedTime}${delayText}`;
  }

  async queryAI(message: string): Promise<AIResponse> {
    await this.delay(500);
    
    const query = message.toLowerCase();
    
    // ETA queries
    if (query.includes('when') && (query.includes('reach') || query.includes('arrive'))) {
      const routeMatch = query.match(/route\s*(\d+)|bus\s*(\d+)/);
      const stopMatch = query.match(/(ksrtc|town hall|central|market|depot|beach|bejai|ullal)/i);
      
      if (routeMatch && stopMatch) {
        const routeId = routeMatch[1] || routeMatch[2];
        const stopName = stopMatch[1];
        const eta = await this.getETA(routeId, stopName);
        return {
          message: `Bus ${routeId} will ${eta.includes('Expected') ? eta.toLowerCase() : eta}`,
          type: 'eta',
          data: { routeId, stopName, eta }
        };
      }
    }
    
    // Route information queries
    if (query.includes('which') && (query.includes('stops') || query.includes('go through'))) {
      const routeMatch = query.match(/route\s*(\d+)/);
      if (routeMatch) {
        const routeId = routeMatch[1];
        const route = this.routes.find(r => r.id === routeId);
        if (route) {
          const stopsList = route.stops.map(s => s.name).join(', ');
          return {
            message: `Route ${routeId} (${route.name}) stops at: ${stopsList}`,
            type: 'route_info',
            data: { route }
          };
        }
      }
    }
    
    // Delay queries
    if (query.includes('delay') || query.includes('late')) {
      const delays = this.alerts.filter(a => a.type === 'delay');
      if (delays.length > 0) {
        const delayInfo = delays.map(d => d.message).join('. ');
        return {
          message: `Current delays: ${delayInfo}`,
          type: 'delay',
          data: { alerts: delays }
        };
      } else {
        return {
          message: 'No delays reported currently. All buses are running on schedule!',
          type: 'delay',
          data: { alerts: [] }
        };
      }
    }
    
    // Navigation help
    if (query.includes('how') || query.includes('help') || query.includes('find')) {
      return {
        message: 'I can help you track buses! Try asking: "When will Bus 1 reach Town Hall?", "Which stops are on Route 2?", or "Any delays today?". You can also browse routes on the homepage or use the search bar.',
        type: 'help'
      };
    }
    
    // Default response
    return {
      message: 'I can help you with bus tracking! Ask me about ETAs, routes, delays, or how to use the app. For example: "When will Bus 1 reach KSRTC Depot?" or "Any delays on Route 2?"',
      type: 'text'
    };
  }
}

export const apiService = new APIService();