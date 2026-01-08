/**
 * BACKEND - API Routes
 * 
 * This file defines all API endpoints that the frontend should call
 * 
 * IMPORTANT: These are mock routes for demonstration.
 * In a real implementation, you would use Express.js or similar:
 * 
 * ```typescript
 * import express from 'express';
 * import { UserController } from '../controllers/UserController';
 * 
 * const router = express.Router();
 * 
 * // User routes
 * router.get('/users', async (req, res) => {
 *   const result = await UserController.getAll();
 *   res.json(result);
 * });
 * 
 * router.get('/users/:id', async (req, res) => {
 *   const result = await UserController.getById(req.params.id);
 *   res.json(result);
 * });
 * 
 * // ... more routes
 * 
 * export default router;
 * ```
 */

import { UserController } from '../controllers/UserController';
import { OrderController } from '../controllers/OrderController';
import { CartController } from '../controllers/CartController';
import type { ApiResponse } from '../models/types';

/**
 * API ENDPOINTS DOCUMENTATION
 * 
 * Frontend should call these endpoints via fetch/axios
 */

export const API_ROUTES = {
  // ============================================
  // USER ENDPOINTS
  // ============================================
  users: {
    getAll: () => UserController.getAll(),
    getById: (id: string) => UserController.getById(id),
    getByEmail: (email: string) => UserController.getByEmail(email),
    create: (data: any) => UserController.create(data),
    update: (id: string, data: any) => UserController.update(id, data),
    verifyEmail: (userId: string) => UserController.verifyEmail(userId),
    completeOnboarding: (userId: string) => UserController.completeOnboarding(userId),
    delete: (id: string) => UserController.delete(id),
  },

  // ============================================
  // ORDER ENDPOINTS
  // ============================================
  orders: {
    getAll: () => OrderController.getAll(),
    getById: (id: string) => OrderController.getById(id),
    getByUserId: (userId: string) => OrderController.getByUserId(userId),
    getByOrderNumber: (orderNumber: string) => OrderController.getByOrderNumber(orderNumber),
    create: (data: any) => OrderController.create(data),
    updateStatus: (id: string, data: any) => OrderController.updateStatus(id, data),
    updatePaymentStatus: (id: string, status: string) => OrderController.updatePaymentStatus(id, status),
    cancel: (id: string) => OrderController.cancel(id),
    getTotalRevenue: () => OrderController.getTotalRevenue(),
  },

  // ============================================
  // CART ENDPOINTS
  // ============================================
  cart: {
    getByUserId: (userId: string) => CartController.getByUserId(userId),
    addItem: (userId: string, productId: string, productName: string, quantity: number, unitPrice: number) => 
      CartController.addItem(userId, productId, productName, quantity, unitPrice),
    updateQuantity: (itemId: string, quantity: number) => CartController.updateQuantity(itemId, quantity),
    removeItem: (itemId: string) => CartController.removeItem(itemId),
    clearCart: (userId: string) => CartController.clearCart(userId),
  },
};

/**
 * In a real Express.js setup, you would have:
 * 
 * /backend/server.ts:
 * ```typescript
 * import express from 'express';
 * import cors from 'cors';
 * import apiRoutes from './routes/api';
 * 
 * const app = express();
 * 
 * app.use(cors());
 * app.use(express.json());
 * app.use('/api', apiRoutes);
 * 
 * app.listen(3000, () => {
 *   console.log('Backend running on http://localhost:3000');
 * });
 * ```
 * 
 * Then frontend would call:
 * ```typescript
 * const response = await fetch('http://localhost:3000/api/users');
 * const data = await response.json();
 * ```
 */
