/**
 * Market Data API
 * Mock backend for crypto market data
 */

export interface MarketData {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  marketCap: number;
  volume24h: number;
  lastUpdated: Date;
}

export interface PortfolioData {
  userId: string;
  totalValue: number;
  change24h: number;
  changePercent24h: number;
  holdings: {
    symbol: string;
    amount: number;
    value: number;
  }[];
}

export type MarketStatus = 'bullish' | 'bearish' | 'stable' | 'alert';

/**
 * Get current market status for Nari LED color
 */
export async function getMarketStatus(): Promise<MarketStatus> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Mock market status based on random or time
  const statuses: MarketStatus[] = ['bullish', 'bearish', 'stable', 'alert'];
  const randomIndex = Math.floor(Math.random() * statuses.length);
  
  return statuses[randomIndex];
}

/**
 * Get market data for specific crypto
 */
export async function getMarketData(symbol: string): Promise<MarketData | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 150));
  
  // Mock data
  const mockData: Record<string, MarketData> = {
    BTC: {
      symbol: 'BTC',
      name: 'Bitcoin',
      price: 45250.32,
      change24h: 1205.45,
      changePercent24h: 2.74,
      marketCap: 885000000000,
      volume24h: 28500000000,
      lastUpdated: new Date(),
    },
    ETH: {
      symbol: 'ETH',
      name: 'Ethereum',
      price: 2345.67,
      change24h: -45.23,
      changePercent24h: -1.89,
      marketCap: 282000000000,
      volume24h: 12300000000,
      lastUpdated: new Date(),
    },
    NARI: {
      symbol: 'NARI',
      name: 'Nardiha Token',
      price: 0.85,
      change24h: 0.12,
      changePercent24h: 16.43,
      marketCap: 85000000,
      volume24h: 2500000,
      lastUpdated: new Date(),
    },
  };
  
  return mockData[symbol.toUpperCase()] || null;
}

/**
 * Get user portfolio data
 */
export async function getPortfolioData(userId: string): Promise<PortfolioData> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // Mock portfolio data
  return {
    userId,
    totalValue: 125430.50,
    change24h: 3254.20,
    changePercent24h: 2.66,
    holdings: [
      { symbol: 'BTC', amount: 1.5, value: 67875.48 },
      { symbol: 'ETH', amount: 15.2, value: 35654.18 },
      { symbol: 'NARI', amount: 25000, value: 21250.84 },
    ],
  };
}

/**
 * Subscribe to market updates
 * Returns unsubscribe function
 */
export function subscribeToMarketUpdates(
  callback: (status: MarketStatus) => void
): () => void {
  // Simulate WebSocket connection
  const interval = setInterval(async () => {
    const status = await getMarketStatus();
    callback(status);
  }, 10000); // Update every 10 seconds
  
  // Return unsubscribe function
  return () => {
    clearInterval(interval);
  };
}

/**
 * Get market alerts
 */
export async function getMarketAlerts(userId: string): Promise<{
  id: string;
  type: 'milestone' | 'price_alert' | 'market_change';
  message: string;
  timestamp: Date;
}[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Mock alerts
  return [
    {
      id: 'alert_1',
      type: 'milestone',
      message: "You've reached a new level of wisdom. Your treasure grows. 💎",
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: 'alert_2',
      type: 'market_change',
      message: 'The currents are in your favor today. Your scales shine brighter, guardian. 🐉✨',
      timestamp: new Date(Date.now() - 7200000),
    },
  ];
}
