/**
 * BACKEND - Cart Controller
 * Handles HTTP requests for cart operations
 */

import type { ApiResponse } from '../models/types';
import { CartRepository } from '../repositories';

export class CartController {
  /**
   * GET /api/cart/:userId
   * Get cart for user
   */
  static async getByUserId(userId: string): Promise<ApiResponse> {
    try {
      const items = await CartRepository.findByUserId(userId);
      const total = await CartRepository.getCartTotal(userId);
      const itemCount = await CartRepository.getCartItemCount(userId);
      
      return { 
        success: true, 
        data: { items, total, itemCount } 
      };
    } catch (error) {
      return { success: false, error: 'Failed to fetch cart' };
    }
  }

  /**
   * POST /api/cart/:userId/items
   * Add item to cart
   */
  static async addItem(
    userId: string, 
    productId: string, 
    productName: string, 
    quantity: number, 
    unitPrice: number
  ): Promise<ApiResponse> {
    try {
      const item = await CartRepository.addItem(userId, productId, productName, quantity, unitPrice);
      return { success: true, data: item, message: 'Item added to cart' };
    } catch (error) {
      return { success: false, error: 'Failed to add item to cart' };
    }
  }

  /**
   * PATCH /api/cart/items/:itemId/quantity
   * Update item quantity
   */
  static async updateQuantity(itemId: string, quantity: number): Promise<ApiResponse> {
    try {
      const item = await CartRepository.updateQuantity(itemId, quantity);
      return { 
        success: true, 
        data: item, 
        message: quantity === 0 ? 'Item removed from cart' : 'Quantity updated' 
      };
    } catch (error) {
      return { success: false, error: 'Failed to update quantity' };
    }
  }

  /**
   * DELETE /api/cart/items/:itemId
   * Remove item from cart
   */
  static async removeItem(itemId: string): Promise<ApiResponse> {
    try {
      const removed = await CartRepository.removeItem(itemId);
      if (!removed) {
        return { success: false, error: 'Item not found' };
      }
      return { success: true, message: 'Item removed from cart' };
    } catch (error) {
      return { success: false, error: 'Failed to remove item' };
    }
  }

  /**
   * DELETE /api/cart/:userId
   * Clear cart
   */
  static async clearCart(userId: string): Promise<ApiResponse> {
    try {
      await CartRepository.clearCart(userId);
      return { success: true, message: 'Cart cleared' };
    } catch (error) {
      return { success: false, error: 'Failed to clear cart' };
    }
  }
}
