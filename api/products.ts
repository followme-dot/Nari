/**
 * Products API
 * Mock backend for Nari product data
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  images: string[];
  stock: number;
  category: string;
  features: string[];
  specifications: Record<string, any>;
  rating: number;
  reviews: number;
}

// Mock product data
export const nariProduct: Product = {
  id: 'nari-genesis',
  name: 'Nari - The Dragon Guardian',
  description: 'Your mystical companion in the Web3 realm. Real magnetic levitation, emotion-aware AI, and market-reactive LED eyes.',
  price: 299,
  originalPrice: 449,
  discount: 33,
  images: [
    'https://images.unsplash.com/photo-1610926597998-fc7f2c1b89b0',
    'https://images.unsplash.com/photo-1572024146343-c637e72f924b',
    'https://images.unsplash.com/photo-1618902345200-8c3fe6106608',
  ],
  stock: 5000,
  category: 'Web3 Collectibles',
  features: [
    'Real magnetic levitation technology',
    'RGB LED eyes react to market conditions',
    'WiFi/Bluetooth connectivity to Nardiha DApp',
    'Premium resin with metallic finish',
    'Rotating base with mirror effect',
    'Motivational AI companion',
  ],
  specifications: {
    dimensions: {
      height: '15-20cm',
      baseDiameter: '15cm',
      weight: '850g',
    },
    materials: {
      body: 'High-quality resin',
      finish: 'Metallic bronze/gold',
      base: 'High-gloss black plastic',
    },
    technology: {
      levitation: 'Electromagnetic suspension',
      connectivity: 'WiFi 802.11n, Bluetooth 5.0',
      power: '5W via USB-C',
      leds: 'RGB ultra-bright',
    },
  },
  rating: 4.9,
  reviews: 2847,
};

/**
 * Get product by ID
 */
export async function getProduct(id: string): Promise<Product | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  if (id === 'nari-genesis') {
    return nariProduct;
  }
  
  return null;
}

/**
 * Get all products
 */
export async function getProducts(): Promise<Product[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return [nariProduct];
}

/**
 * Check product availability
 */
export async function checkAvailability(id: string, quantity: number): Promise<boolean> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 50));
  
  const product = await getProduct(id);
  if (!product) return false;
  
  return product.stock >= quantity;
}
