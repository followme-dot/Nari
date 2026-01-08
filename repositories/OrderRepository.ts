/**
 * BACKEND - Order Repository
 * Handles all order-related data operations
 */

import { InMemoryStore } from './BaseRepository';
import type { Order, OrderItem, CreateOrderDTO, UpdateOrderStatusDTO } from '../models/types';
import { seedOrders, seedOrderItems } from '../data/seed';

class OrderRepositoryImpl extends InMemoryStore<Order> {
  private orderItems: InMemoryStore<OrderItem>;

  constructor() {
    super(seedOrders);
    this.orderItems = new InMemoryStore(seedOrderItems);
  }

  /**
   * Find orders by user ID
   */
  async findByUserId(userId: string): Promise<Order[]> {
    return this.findBy(order => order.user_id === userId);
  }

  /**
   * Find order by order number
   */
  async findByOrderNumber(orderNumber: string): Promise<Order | null> {
    return this.findOneBy(order => order.order_number === orderNumber);
  }

  /**
   * Create new order with items
   */
  async createOrder(data: CreateOrderDTO): Promise<{ order: Order; items: OrderItem[] }> {
    // Generate order number
    const orderNumber = await this.generateOrderNumber();

    // Create order
    const order: Order = {
      id: this.generateId(),
      user_id: data.user_id,
      order_number: orderNumber,
      status: 'pending',
      total_amount: data.total_amount,
      currency: data.currency,
      payment_method: data.payment_method as any,
      payment_status: 'pending',
      shipping_address_id: data.shipping_address_id,
      created_at: new Date(),
      updated_at: new Date(),
    };

    await this.create(order);

    // Create order items
    const items: OrderItem[] = [];
    for (const item of data.items) {
      const orderItem: OrderItem = {
        id: this.generateId(),
        order_id: order.id,
        product_id: item.product_id,
        product_name: item.product_name,
        quantity: item.quantity,
        unit_price: item.unit_price,
        total_price: item.quantity * item.unit_price,
        created_at: new Date(),
      };
      await this.orderItems.create(orderItem);
      items.push(orderItem);
    }

    return { order, items };
  }

  /**
   * Update order status
   */
  async updateStatus(orderId: string, data: UpdateOrderStatusDTO): Promise<Order | null> {
    return this.update(orderId, {
      status: data.status,
      tracking_number: data.tracking_number,
      shipped_at: data.shipped_at,
      delivered_at: data.delivered_at,
      updated_at: new Date(),
    });
  }

  /**
   * Update payment status
   */
  async updatePaymentStatus(orderId: string, status: Order['payment_status']): Promise<Order | null> {
    return this.update(orderId, {
      payment_status: status,
      updated_at: new Date(),
    });
  }

  /**
   * Get order items
   */
  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return this.orderItems.findBy(item => item.order_id === orderId);
  }

  /**
   * Get order with items
   */
  async getOrderWithItems(orderId: string): Promise<{ order: Order; items: OrderItem[] } | null> {
    const order = await this.findById(orderId);
    if (!order) return null;

    const items = await this.getOrderItems(orderId);
    return { order, items };
  }

  /**
   * Get orders by status
   */
  async findByStatus(status: Order['status']): Promise<Order[]> {
    return this.findBy(order => order.status === status);
  }

  /**
   * Get recent orders
   */
  async getRecentOrders(limit: number = 10): Promise<Order[]> {
    const all = await this.findAll();
    return all
      .sort((a, b) => b.created_at.getTime() - a.created_at.getTime())
      .slice(0, limit);
  }

  /**
   * Get total revenue
   */
  async getTotalRevenue(): Promise<number> {
    const completed = await this.findBy(order => order.payment_status === 'completed');
    return completed.reduce((sum, order) => sum + order.total_amount, 0);
  }

  /**
   * Cancel order
   */
  async cancelOrder(orderId: string): Promise<Order | null> {
    return this.update(orderId, {
      status: 'cancelled',
      updated_at: new Date(),
    });
  }

  /**
   * Generate unique order number
   */
  private async generateOrderNumber(): Promise<string> {
    const year = new Date().getFullYear();
    const count = (await this.count()) + 1;
    return `NARI-${year}-${String(count).padStart(4, '0')}`;
  }
}

// Export singleton instance
export const OrderRepository = new OrderRepositoryImpl();
