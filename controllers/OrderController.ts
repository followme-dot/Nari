/**
 * BACKEND - Order Controller
 * Handles HTTP requests for order operations
 */

import type { ApiResponse, CreateOrderDTO, UpdateOrderStatusDTO } from '../models/types';
import { OrderRepository } from '../repositories';

export class OrderController {
  /**
   * GET /api/orders
   * Get all orders
   */
  static async getAll(): Promise<ApiResponse> {
    try {
      const orders = await OrderRepository.findAll();
      return { success: true, data: orders };
    } catch (error) {
      return { success: false, error: 'Failed to fetch orders' };
    }
  }

  /**
   * GET /api/orders/:id
   * Get order by ID with items
   */
  static async getById(id: string): Promise<ApiResponse> {
    try {
      const orderData = await OrderRepository.getOrderWithItems(id);
      if (!orderData) {
        return { success: false, error: 'Order not found' };
      }
      return { success: true, data: orderData };
    } catch (error) {
      return { success: false, error: 'Failed to fetch order' };
    }
  }

  /**
   * GET /api/orders/user/:userId
   * Get orders by user ID
   */
  static async getByUserId(userId: string): Promise<ApiResponse> {
    try {
      const orders = await OrderRepository.findByUserId(userId);
      return { success: true, data: orders };
    } catch (error) {
      return { success: false, error: 'Failed to fetch user orders' };
    }
  }

  /**
   * GET /api/orders/number/:orderNumber
   * Get order by order number
   */
  static async getByOrderNumber(orderNumber: string): Promise<ApiResponse> {
    try {
      const order = await OrderRepository.findByOrderNumber(orderNumber);
      if (!order) {
        return { success: false, error: 'Order not found' };
      }
      const items = await OrderRepository.getOrderItems(order.id);
      return { success: true, data: { order, items } };
    } catch (error) {
      return { success: false, error: 'Failed to fetch order' };
    }
  }

  /**
   * POST /api/orders
   * Create new order
   */
  static async create(data: CreateOrderDTO): Promise<ApiResponse> {
    try {
      const { order, items } = await OrderRepository.createOrder(data);
      return { 
        success: true, 
        data: { order, items }, 
        message: 'Order created successfully' 
      };
    } catch (error) {
      return { success: false, error: 'Failed to create order' };
    }
  }

  /**
   * PATCH /api/orders/:id/status
   * Update order status
   */
  static async updateStatus(id: string, data: UpdateOrderStatusDTO): Promise<ApiResponse> {
    try {
      const order = await OrderRepository.updateStatus(id, data);
      if (!order) {
        return { success: false, error: 'Order not found' };
      }
      return { success: true, data: order, message: 'Order status updated successfully' };
    } catch (error) {
      return { success: false, error: 'Failed to update order status' };
    }
  }

  /**
   * PATCH /api/orders/:id/payment-status
   * Update payment status
   */
  static async updatePaymentStatus(id: string, status: string): Promise<ApiResponse> {
    try {
      const order = await OrderRepository.updatePaymentStatus(id, status as any);
      if (!order) {
        return { success: false, error: 'Order not found' };
      }
      return { success: true, data: order, message: 'Payment status updated successfully' };
    } catch (error) {
      return { success: false, error: 'Failed to update payment status' };
    }
  }

  /**
   * POST /api/orders/:id/cancel
   * Cancel order
   */
  static async cancel(id: string): Promise<ApiResponse> {
    try {
      const order = await OrderRepository.cancelOrder(id);
      if (!order) {
        return { success: false, error: 'Order not found' };
      }
      return { success: true, data: order, message: 'Order cancelled successfully' };
    } catch (error) {
      return { success: false, error: 'Failed to cancel order' };
    }
  }

  /**
   * GET /api/orders/stats/revenue
   * Get total revenue
   */
  static async getTotalRevenue(): Promise<ApiResponse> {
    try {
      const revenue = await OrderRepository.getTotalRevenue();
      return { success: true, data: { revenue } };
    } catch (error) {
      return { success: false, error: 'Failed to fetch revenue' };
    }
  }
}
