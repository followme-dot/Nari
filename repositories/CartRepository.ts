/**
 * BACKEND - Cart Repository
 * Handles shopping cart data operations
 */

import { InMemoryStore } from './BaseRepository';
import type { CartItem } from '../models/types';
import { seedCart } from '../data/seed';

class CartRepositoryImpl extends InMemoryStore<CartItem> {
  constructor() {
    super(seedCart);
  }

  /**
   * Find cart items by user ID
   */
  async findByUserId(userId: string): Promise<CartItem[]> {
    return this.findBy(item => item.user_id === userId);
  }

  /**
   * Add item to cart
   */
  async addItem(userId: string, productId: string, productName: string, quantity: number, unitPrice: number): Promise<CartItem> {
    // Check if item already exists in cart
    const existing = await this.findOneBy(
      item => item.user_id === userId && item.product_id === productId
    );

    if (existing) {
      // Update quantity
      return (await this.update(existing.id, {
        quantity: existing.quantity + quantity,
        updated_at: new Date(),
      }))!;
    }

    // Create new cart item
    const cartItem: CartItem = {
      id: this.generateId(),
      user_id: userId,
      product_id: productId,
      product_name: productName,
      quantity,
      unit_price: unitPrice,
      created_at: new Date(),
      updated_at: new Date(),
    };

    return this.create(cartItem);
  }

  /**
   * Update item quantity
   */
  async updateQuantity(itemId: string, quantity: number): Promise<CartItem | null> {
    if (quantity <= 0) {
      await this.delete(itemId);
      return null;
    }

    return this.update(itemId, {
      quantity,
      updated_at: new Date(),
    });
  }

  /**
   * Remove item from cart
   */
  async removeItem(itemId: string): Promise<boolean> {
    return this.delete(itemId);
  }

  /**
   * Clear user cart
   */
  async clearCart(userId: string): Promise<void> {
    const items = await this.findByUserId(userId);
    for (const item of items) {
      await this.delete(item.id);
    }
  }

  /**
   * Get cart total
   */
  async getCartTotal(userId: string): Promise<number> {
    const items = await this.findByUserId(userId);
    return items.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0);
  }

  /**
   * Get cart item count
   */
  async getCartItemCount(userId: string): Promise<number> {
    const items = await this.findByUserId(userId);
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }

  /**
   * Check if product is in cart
   */
  async isInCart(userId: string, productId: string): Promise<boolean> {
    const item = await this.findOneBy(
      item => item.user_id === userId && item.product_id === productId
    );
    return item !== null;
  }
}

// Export singleton instance
export const CartRepository = new CartRepositoryImpl();
