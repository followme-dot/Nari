/**
 * Nari Device API
 * Mock backend for Nari device control and status
 */

export interface NariDevice {
  id: string;
  serialNumber: string;
  userId: string;
  name: string;
  status: 'online' | 'offline' | 'updating';
  firmwareVersion: string;
  batteryLevel?: number;
  lastSeen: Date;
  settings: NariSettings;
}

export interface NariSettings {
  brightness: number; // 0-100
  rotationSpeed: number; // 0-100
  marketMode: 'auto' | 'manual';
  manualColor?: string;
  notificationsEnabled: boolean;
  quietHours: {
    enabled: boolean;
    start: string; // HH:MM
    end: string; // HH:MM
  };
  personalityMode: 'wise' | 'playful' | 'stoic';
}

export interface NariMessage {
  id: string;
  deviceId: string;
  type: 'motivation' | 'alert' | 'milestone' | 'greeting';
  message: string;
  timestamp: Date;
  read: boolean;
}

// Mock devices database
const devices: Map<string, NariDevice> = new Map();
const messages: Map<string, NariMessage[]> = new Map();

/**
 * Register a new Nari device
 */
export async function registerDevice(
  serialNumber: string,
  userId: string
): Promise<NariDevice> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  const deviceId = `nari_${Date.now()}`;
  
  const device: NariDevice = {
    id: deviceId,
    serialNumber,
    userId,
    name: 'My Nari Guardian',
    status: 'online',
    firmwareVersion: '1.0.0',
    lastSeen: new Date(),
    settings: {
      brightness: 80,
      rotationSpeed: 50,
      marketMode: 'auto',
      notificationsEnabled: true,
      quietHours: {
        enabled: false,
        start: '22:00',
        end: '07:00',
      },
      personalityMode: 'wise',
    },
  };
  
  devices.set(deviceId, device);
  
  // Send welcome message
  await sendDeviceMessage(deviceId, {
    type: 'greeting',
    message: 'I awaken from my slumber. Together we shall protect your future. 🔥',
  });
  
  return device;
}

/**
 * Get device by ID
 */
export async function getDevice(deviceId: string): Promise<NariDevice | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const device = devices.get(deviceId);
  if (!device) return null;
  
  // Update last seen
  device.lastSeen = new Date();
  
  return device;
}

/**
 * Update device settings
 */
export async function updateDeviceSettings(
  deviceId: string,
  settings: Partial<NariSettings>
): Promise<NariDevice | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 150));
  
  const device = devices.get(deviceId);
  if (!device) return null;
  
  device.settings = { ...device.settings, ...settings };
  device.lastSeen = new Date();
  
  return device;
}

/**
 * Send message to device
 */
export async function sendDeviceMessage(
  deviceId: string,
  messageData: {
    type: NariMessage['type'];
    message: string;
  }
): Promise<NariMessage> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const messageId = `msg_${Date.now()}`;
  
  const message: NariMessage = {
    id: messageId,
    deviceId,
    type: messageData.type,
    message: messageData.message,
    timestamp: new Date(),
    read: false,
  };
  
  const deviceMessages = messages.get(deviceId) || [];
  deviceMessages.push(message);
  messages.set(deviceId, deviceMessages);
  
  return message;
}

/**
 * Get device messages
 */
export async function getDeviceMessages(
  deviceId: string,
  limit: number = 50
): Promise<NariMessage[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const deviceMessages = messages.get(deviceId) || [];
  
  return deviceMessages
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, limit);
}

/**
 * Mark message as read
 */
export async function markMessageRead(messageId: string): Promise<boolean> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 50));
  
  for (const deviceMessages of messages.values()) {
    const message = deviceMessages.find(m => m.id === messageId);
    if (message) {
      message.read = true;
      return true;
    }
  }
  
  return false;
}

/**
 * Update device firmware
 */
export async function updateFirmware(deviceId: string): Promise<boolean> {
  // Simulate firmware update
  await new Promise(resolve => setTimeout(resolve, 5000));
  
  const device = devices.get(deviceId);
  if (!device) return false;
  
  device.status = 'updating';
  
  // Simulate update process
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  device.status = 'online';
  device.firmwareVersion = '1.1.0';
  device.lastSeen = new Date();
  
  return true;
}

/**
 * Get device status for LED color
 */
export async function getDeviceStatus(deviceId: string): Promise<{
  color: string;
  brightness: number;
  rotation: boolean;
}> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const device = devices.get(deviceId);
  if (!device) {
    return { color: '#5E5CE6', brightness: 0, rotation: false };
  }
  
  // Mock color based on market mode
  const colors = {
    bullish: '#00FFA3',
    bearish: '#FF3B30',
    stable: '#5E5CE6',
    alert: '#FFD700',
  };
  
  // Random market status for demo
  const statuses = ['bullish', 'bearish', 'stable', 'alert'] as const;
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
  
  return {
    color: colors[randomStatus],
    brightness: device.settings.brightness,
    rotation: true,
  };
}
