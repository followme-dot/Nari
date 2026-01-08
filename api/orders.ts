/**
 * Orders API
 * Mock backend for order processing
 */

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  email: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

// Mock orders database
const orders: Map<string, Order> = new Map();

/**
 * Create a new order
 */
export async function createOrder(orderData: {
  email: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
}): Promise<Order> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  const orderId = `order_${Date.now()}`;
  const orderNumber = `NARI-${Date.now().toString().slice(-8)}`;
  
  const subtotal = orderData.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1; // 10% tax
  const shipping = 0; // Free shipping
  const total = subtotal + tax + shipping;
  
  const order: Order = {
    id: orderId,
    orderNumber,
    customerId: `customer_${Date.now()}`,
    email: orderData.email,
    items: orderData.items,
    shippingAddress: orderData.shippingAddress,
    subtotal,
    tax,
    shipping,
    total,
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  
  orders.set(orderId, order);
  
  return order;
}

/**
 * Get order by ID
 */
export async function getOrder(orderId: string): Promise<Order | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return orders.get(orderId) || null;
}

/**
 * Get order by order number
 */
export async function getOrderByNumber(orderNumber: string): Promise<Order | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  for (const order of orders.values()) {
    if (order.orderNumber === orderNumber) {
      return order;
    }
  }
  
  return null;
}

/**
 * Update order status
 */
export async function updateOrderStatus(
  orderId: string,
  status: Order['status']
): Promise<Order | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const order = orders.get(orderId);
  if (!order) return null;
  
  order.status = status;
  order.updatedAt = new Date();
  
  return order;
}

/**
 * Get orders by email
 */
export async function getOrdersByEmail(email: string): Promise<Order[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const customerOrders: Order[] = [];
  
  for (const order of orders.values()) {
    if (order.email === email) {
      customerOrders.push(order);
    }
  }
  
  return customerOrders.sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );
}
