// Simulates SMS service integration
export interface SMSQuery {
  phoneNumber: string;
  message: string;
  timestamp: string;
}

export interface SMSResponse {
  phoneNumber: string;
  response: string;
  timestamp: string;
}

class SMSService {
  async processQuery(phoneNumber: string, message: string): Promise<string> {
    // Simulate SMS processing delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const query = message.toLowerCase().trim();
    
    // Route ETA query: "ROUTE 1 KSRTC"
    if (query.startsWith('route')) {
      const parts = query.split(' ');
      if (parts.length >= 3) {
        const routeNumber = parts[1];
        const stopName = parts.slice(2).join(' ');
        return `Bus ${routeNumber} ETA for ${stopName}: 8 mins (2 min delay). Reply STOP to unsubscribe.`;
      }
    }
    
    // Next bus query: "NEXT BUS CENTRAL"
    if (query.startsWith('next bus')) {
      const stopName = query.replace('next bus', '').trim();
      return `Next buses at ${stopName}: Route 1 (5 mins), Route 2 (12 mins), Route 3 (18 mins). Reply STOP to unsubscribe.`;
    }
    
    // Delay check: "DELAYS"
    if (query.includes('delay')) {
      return `Current delays: Route 2 delayed 5 mins at Lalbagh. Route 1 & 3 on time. Reply STOP to unsubscribe.`;
    }
    
    // Help
    if (query === 'help') {
      return `SMS Commands: "ROUTE [num] [stop]" for ETA, "NEXT BUS [stop]" for arrivals, "DELAYS" for delay info. Reply STOP to unsubscribe.`;
    }
    
    return `Invalid command. Reply HELP for instructions or visit our website for full features.`;
  }

  async sendSMS(phoneNumber: string, message: string): Promise<boolean> {
    // Simulate SMS sending
    await new Promise(resolve => setTimeout(resolve, 200));
    console.log(`SMS sent to ${phoneNumber}: ${message}`);
    return true;
  }
}

export const smsService = new SMSService();