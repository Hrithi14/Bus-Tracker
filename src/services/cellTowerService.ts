// Simulates cell tower triangulation for live bus tracking
export interface CellTower {
  id: string;
  coordinates: [number, number];
  range: number;
}

export interface CellTowerReading {
  towerId: string;
  signalStrength: number;
  timestamp: string;
}

class CellTowerService {
  private towers: CellTower[] = [
    { id: 'tower-123', coordinates: [12.9170, 74.8558], range: 500 },
    { id: 'tower-456', coordinates: [12.8715, 74.8440], range: 600 },
    { id: 'tower-789', coordinates: [12.8965, 74.8395], range: 550 },
    { id: 'tower-101', coordinates: [12.9200, 74.8550], range: 400 },
    { id: 'tower-102', coordinates: [12.8800, 74.8350], range: 700 }
  ];

  async triangulatePosition(readings: CellTowerReading[]): Promise<[number, number]> {
    // Simulate triangulation calculation
    await new Promise(resolve => setTimeout(resolve, 100));
    
    if (readings.length === 0) {
      throw new Error('No cell tower readings available');
    }

    // Find the tower with strongest signal
    const strongestReading = readings.reduce((prev, current) => 
      current.signalStrength > prev.signalStrength ? current : prev
    );

    const tower = this.towers.find(t => t.id === strongestReading.towerId);
    if (!tower) {
      throw new Error('Unknown cell tower');
    }

    // Add some randomness to simulate real positioning
    const offsetLat = (Math.random() - 0.5) * 0.001;
    const offsetLng = (Math.random() - 0.5) * 0.001;

    return [
      tower.coordinates[0] + offsetLat,
      tower.coordinates[1] + offsetLng
    ];
  }

  async getLocationFromTowerId(towerId: string): Promise<[number, number]> {
    await new Promise(resolve => setTimeout(resolve, 50));
    
    const tower = this.towers.find(t => t.id === towerId);
    if (!tower) {
      throw new Error('Tower not found');
    }

    // Simulate some positioning variation
    const offsetLat = (Math.random() - 0.5) * 0.0005;
    const offsetLng = (Math.random() - 0.5) * 0.0005;

    return [
      tower.coordinates[0] + offsetLat,
      tower.coordinates[1] + offsetLng
    ];
  }
}

export const cellTowerService = new CellTowerService();