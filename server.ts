/**
 * NARDIHA BACKEND SERVER
 * Main Express.js server entry point
 */

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { UserController } from './controllers/UserController';
import { OrderController } from './controllers/OrderController';
import { CartController } from './controllers/CartController';
import { getDatabaseStatus } from './config/database';

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// MIDDLEWARE
// ============================================

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || 'http://localhost:5173',
  credentials: true,
}));

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging Middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// ============================================
// HEALTH CHECK
// ============================================

app.get('/health', (req: Request, res: Response) => {
  const dbStatus = getDatabaseStatus();
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    database: dbStatus,
    uptime: process.uptime(),
  });
});

app.get('/', (req: Request, res: Response) => {
  res.json({
    name: 'Nardiha Backend API',
    version: '1.0.0',
    status: 'Running',
    endpoints: {
      health: '/health',
      users: '/api/users',
      orders: '/api/orders',
      cart: '/api/cart',
    },
  });
});

// ============================================
// USER ROUTES
// ============================================

app.get('/api/users', async (req: Request, res: Response) => {
  const result = await UserController.getAll();
  res.json(result);
});

app.get('/api/users/:id', async (req: Request, res: Response) => {
  const result = await UserController.getById(req.params.id);
  res.json(result);
});

app.get('/api/users/email/:email', async (req: Request, res: Response) => {
  const result = await UserController.getByEmail(req.params.email);
  res.json(result);
});

app.post('/api/users', async (req: Request, res: Response) => {
  const result = await UserController.create(req.body);
  res.json(result);
});

app.patch('/api/users/:id', async (req: Request, res: Response) => {
  const result = await UserController.update(req.params.id, req.body);
  res.json(result);
});

app.post('/api/users/:id/verify-email', async (req: Request, res: Response) => {
  const result = await UserController.verifyEmail(req.params.id);
  res.json(result);
});

app.post('/api/users/:id/complete-onboarding', async (req: Request, res: Response) => {
  const result = await UserController.completeOnboarding(req.params.id);
  res.json(result);
});

app.delete('/api/users/:id', async (req: Request, res: Response) => {
  const result = await UserController.delete(req.params.id);
  res.json(result);
});

// ============================================
// ORDER ROUTES
// ============================================

app.get('/api/orders', async (req: Request, res: Response) => {
  const result = await OrderController.getAll();
  res.json(result);
});

app.get('/api/orders/:id', async (req: Request, res: Response) => {
  const result = await OrderController.getById(req.params.id);
  res.json(result);
});

app.get('/api/orders/user/:userId', async (req: Request, res: Response) => {
  const result = await OrderController.getByUserId(req.params.userId);
  res.json(result);
});

app.get('/api/orders/number/:orderNumber', async (req: Request, res: Response) => {
  const result = await OrderController.getByOrderNumber(req.params.orderNumber);
  res.json(result);
});

app.post('/api/orders', async (req: Request, res: Response) => {
  const result = await OrderController.create(req.body);
  res.json(result);
});

app.patch('/api/orders/:id/status', async (req: Request, res: Response) => {
  const result = await OrderController.updateStatus(req.params.id, req.body);
  res.json(result);
});

app.patch('/api/orders/:id/payment-status', async (req: Request, res: Response) => {
  const result = await OrderController.updatePaymentStatus(req.params.id, req.body.status);
  res.json(result);
});

app.post('/api/orders/:id/cancel', async (req: Request, res: Response) => {
  const result = await OrderController.cancel(req.params.id);
  res.json(result);
});

app.get('/api/orders/stats/revenue', async (req: Request, res: Response) => {
  const result = await OrderController.getTotalRevenue();
  res.json(result);
});

// ============================================
// CART ROUTES
// ============================================

app.get('/api/cart/:userId', async (req: Request, res: Response) => {
  const result = await CartController.getByUserId(req.params.userId);
  res.json(result);
});

app.post('/api/cart/:userId/items', async (req: Request, res: Response) => {
  const { productId, productName, quantity, unitPrice } = req.body;
  const result = await CartController.addItem(
    req.params.userId,
    productId,
    productName,
    quantity,
    unitPrice
  );
  res.json(result);
});

app.patch('/api/cart/items/:itemId/quantity', async (req: Request, res: Response) => {
  const result = await CartController.updateQuantity(req.params.itemId, req.body.quantity);
  res.json(result);
});

app.delete('/api/cart/items/:itemId', async (req: Request, res: Response) => {
  const result = await CartController.removeItem(req.params.itemId);
  res.json(result);
});

app.delete('/api/cart/:userId', async (req: Request, res: Response) => {
  const result = await CartController.clearCart(req.params.userId);
  res.json(result);
});

// ============================================
// ERROR HANDLING
// ============================================

// 404 Not Found
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.path,
  });
});

// Global Error Handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
  const dbStatus = getDatabaseStatus();
  
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('🗄️  NARDIHA BACKEND SERVER');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`🚀 Server:    http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`💾 Database:   ${dbStatus.mode}`);
  console.log(`✅ Status:     ${dbStatus.ready ? 'Ready' : 'Not Ready'}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📡 API Endpoints:');
  console.log(`   GET    /health`);
  console.log(`   GET    /api/users`);
  console.log(`   GET    /api/orders`);
  console.log(`   GET    /api/cart/:userId`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
});

export default app;
