export interface BusRoute {
  id: string;
  name: string;
  number: string;
  startStop: string;
  endStop: string;
  status: 'active' | 'inactive' | 'delayed' | 'early';
  frequency: string;
  fare: number;
  stops: BusStop[];
  activeBuses: Bus[];
}

export interface BusStop {
  id: string;
  name: string;
  coordinates: [number, number];
  estimatedTime: string;
  actualTime?: string;
  delay?: number;
  isCompleted: boolean;
}

export interface Bus {
  id: string;
  routeId: string;
  currentLocation: [number, number];
  currentStopIndex: number;
  status: 'moving' | 'stopped' | 'maintenance';
  lastUpdate: string;
  cellTowerId?: string;
}

export interface Alert {
  id: string;
  type: 'delay' | 'early' | 'diversion' | 'breakdown';
  routeId: string;
  message: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high';
}

export interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
}

export interface AIResponse {
  message: string;
  type: 'text' | 'route_info' | 'eta' | 'delay' | 'help';
  data?: any;
}