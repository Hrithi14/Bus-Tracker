import { BusRoute, Bus, Alert } from '../types';

export const mockRoutes: BusRoute[] = [
  {
    id: '1',
    name: 'City Center - KSRTC Depot',
    number: 'Route 1',
    startStop: 'City Center',
    endStop: 'KSRTC Depot',
    status: 'active',
    frequency: 'Every 15 mins',
    fare: 25,
    activeBuses: [],
    stops: [
      {
        id: '1',
        name: 'City Center',
        coordinates: [12.9141, 74.8560],
        estimatedTime: '09:00',
        actualTime: '09:02',
        delay: 2,
        isCompleted: true
      },
      {
        id: '2',
        name: 'Town Hall',
        coordinates: [12.9165, 74.8558],
        estimatedTime: '09:08',
        actualTime: '09:10',
        delay: 2,
        isCompleted: true
      },
      {
        id: '3',
        name: 'Central Market',
        coordinates: [12.9180, 74.8555],
        estimatedTime: '09:15',
        isCompleted: false
      },
      {
        id: '4',
        name: 'Bus Stand',
        coordinates: [12.9195, 74.8552],
        estimatedTime: '09:22',
        isCompleted: false
      },
      {
        id: '5',
        name: 'KSRTC Depot',
        coordinates: [12.9210, 74.8548],
        estimatedTime: '09:30',
        isCompleted: false
      }
    ]
  },
  {
    id: '2',
    name: 'Hampankatta - Kadri Hills',
    number: 'Route 2',
    startStop: 'Hampankatta',
    endStop: 'Kadri Hills',
    status: 'delayed',
    frequency: 'Every 20 mins',
    fare: 30,
    activeBuses: [],
    stops: [
      {
        id: '6',
        name: 'Hampankatta',
        coordinates: [12.8698, 74.8429],
        estimatedTime: '09:00',
        actualTime: '09:05',
        delay: 5,
        isCompleted: true
      },
      {
        id: '7',
        name: 'Lalbagh',
        coordinates: [12.8720, 74.8445],
        estimatedTime: '09:10',
        isCompleted: false
      },
      {
        id: '8',
        name: 'Kadri Temple',
        coordinates: [12.8755, 74.8472],
        estimatedTime: '09:18',
        isCompleted: false
      },
      {
        id: '9',
        name: 'Kadri Hills',
        coordinates: [12.8780, 74.8495],
        estimatedTime: '09:25',
        isCompleted: false
      }
    ]
  },
  {
    id: '3',
    name: 'Bejai - Ullal Beach',
    number: 'Route 3',
    startStop: 'Bejai',
    endStop: 'Ullal Beach',
    status: 'early',
    frequency: 'Every 25 mins',
    fare: 35,
    activeBuses: [],
    stops: [
      {
        id: '10',
        name: 'Bejai',
        coordinates: [12.9030, 74.8420],
        estimatedTime: '09:00',
        actualTime: '08:57',
        delay: -3,
        isCompleted: true
      },
      {
        id: '11',
        name: 'Bendoor',
        coordinates: [12.8955, 74.8385],
        estimatedTime: '09:12',
        isCompleted: false
      },
      {
        id: '12',
        name: 'Someshwar',
        coordinates: [12.8890, 74.8340],
        estimatedTime: '09:20',
        isCompleted: false
      },
      {
        id: '13',
        name: 'Ullal Beach',
        coordinates: [12.8050, 74.7890],
        estimatedTime: '09:35',
        isCompleted: false
      }
    ]
  }
];

export const mockBuses: Bus[] = [
  {
    id: 'bus-1',
    routeId: '1',
    currentLocation: [12.9175, 74.8556],
    currentStopIndex: 2,
    status: 'moving',
    lastUpdate: new Date().toISOString(),
    cellTowerId: 'tower-123'
  },
  {
    id: 'bus-2',
    routeId: '2',
    currentLocation: [12.8710, 74.8435],
    currentStopIndex: 1,
    status: 'stopped',
    lastUpdate: new Date().toISOString(),
    cellTowerId: 'tower-456'
  },
  {
    id: 'bus-3',
    routeId: '3',
    currentLocation: [12.8970, 74.8390],
    currentStopIndex: 1,
    status: 'moving',
    lastUpdate: new Date().toISOString(),
    cellTowerId: 'tower-789'
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'delay',
    routeId: '2',
    message: 'Route 2 experiencing 5-minute delay due to traffic near Lalbagh',
    timestamp: new Date().toISOString(),
    severity: 'medium'
  },
  {
    id: '2',
    type: 'early',
    routeId: '3',
    message: 'Route 3 bus departing 3 minutes early from Bejai',
    timestamp: new Date().toISOString(),
    severity: 'low'
  }
];