/**
 * BACKEND - Server Example (Express.js)
 * 
 * This is an example of how to set up a real Express.js server
 * 
 * TO USE:
 * 1. npm install express cors @types/express @types/cors
 * 2. Rename this file to server.ts
 * 3. Run: tsx backend/server.ts
 * 4. Server will run on http://localhost:3000
 */

/*
import express from 'express';
import cors from 'cors';
import { UserController } from './controllers/UserController';
import { OrderController } from './controllers/OrderController';
import { CartController } from './controllers/CartController';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// USER ROUTES
// ============================================
app.get('/api/users', async (req, res) => {
  const result = await UserController.getAll();
  res.json(result);
});

app.get('/api/users/:id', async (req, res) => {
  const result = await UserController.getById(req.params.id);
  res.json(result);
});

app.get('/api/users/email/:email', async (req, res) => {
  const result = await UserController.getByEmail(req.params.email);
  res.json(result);
});

app.post('/api/users', async (req, res) => {
  const result = await UserController.create(req.body);
  res.json(result);
});

app.patch('/api/users/:id', async (req, res) => {
  const result = await UserController.update(req.params.id, req.body);
  res.json(result);
});

app.post('/api/users/:id/verify-email', async (req, res) => {
  const result = await UserController.verifyEmail(req.params.id);
  res.json(result);
});

app.post('/api/users/:id/complete-onboarding', async (req, res) => {
  const result = await UserController.completeOnboarding(req.params.id);
  res.json(result);
});

app.delete('/api/users/:id', async (req, res) => {
  const result = await UserController.delete(req.params.id);
  res.json(result);
});

// ============================================
// ORDER ROUTES
// ============================================
app.get('/api/orders', async (req, res) => {
  const result = await OrderController.getAll();
  res.json(result);
});

app.get('/api/orders/:id', async (req, res) => {
  const result = await OrderController.getById(req.params.id);
  res.json(result);
});

app.get('/api/orders/user/:userId', async (req, res) => {
  const result = await OrderController.getByUserId(req.params.userId);
  res.json(result);
});

app.get('/api/orders/number/:orderNumber', async (req, res) => {
  const result = await OrderController.getByOrderNumber(req.params.orderNumber);
  res.json(result);
});

app.post('/api/orders', async (req, res) => {
  const result = await OrderController.create(req.body);
  res.json(result);
});

app.patch('/api/orders/:id/status', async (req, res) => {
  const result = await OrderController.updateStatus(req.params.id, req.body);
  res.json(result);
});

app.patch('/api/orders/:id/payment-status', async (req, res) => {
  const result = await OrderController.updatePaymentStatus(req.params.id, req.body.status);
  res.json(result);
});

app.post('/api/orders/:id/cancel', async (req, res) => {
  const result = await OrderController.cancel(req.params.id);
  res.json(result);
});

app.get('/api/orders/stats/revenue', async (req, res) => {
  const result = await OrderController.getTotalRevenue();
  res.json(result);
});

// ============================================
// CART ROUTES
// ============================================
app.get('/api/cart/:userId', async (req, res) => {
  const result = await CartController.getByUserId(req.params.userId);
  res.json(result);
});

app.post('/api/cart/:userId/items', async (req, res) => {
  const { productId, productName, quantity, unitPrice } = req.body;
  const result = await CartController.addItem(req.params.userId, productId, productName, quantity, unitPrice);
  res.json(result);
});

app.patch('/api/cart/items/:itemId/quantity', async (req, res) => {
  const result = await CartController.updateQuantity(req.params.itemId, req.body.quantity);
  res.json(result);
});

app.delete('/api/cart/items/:itemId', async (req, res) => {
  const result = await CartController.removeItem(req.params.itemId);
  res.json(result);
});

app.delete('/api/cart/:userId', async (req, res) => {
  const result = await CartController.clearCart(req.params.userId);
  res.json(result);
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('🗄️  NARDIHA BACKEND SERVER');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: ${process.env.DB_ENABLED === 'true' ? 'PostgreSQL' : 'In-Memory'}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
});
*/

console.log('This is an example file. See comments inside for implementation details.');
