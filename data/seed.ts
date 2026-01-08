/**
 * BACKEND - Seed Data for Development and Testing
 * This data is used when DB_ENABLED = false (in-memory mode)
 */

import type { User, UserProfile, Order, OrderItem, Address, Payment, CartItem, Waitlist } from '../models/types';

// Demo users (password is 'password123' for all)
// In production, use bcrypt to hash: bcrypt.hashSync('password123', 10)
export const seedUsers: User[] = [
  {
    id: 'user-1',
    email: 'demo@nardiha.com',
    password_hash: '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // Hashed 'password123'
    full_name: 'Demo User',
    phone: '+1234567890',
    email_verified: true,
    onboarding_completed: true,
    created_at: new Date('2024-01-15'),
    updated_at: new Date('2024-01-15'),
  },
  {
    id: 'user-2',
    email: 'alex.crypto@gmail.com',
    password_hash: '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
    full_name: 'Alex Chen',
    phone: '+1987654321',
    email_verified: true,
    onboarding_completed: true,
    created_at: new Date('2024-02-10'),
    updated_at: new Date('2024-02-10'),
  },
  {
    id: 'user-3',
    email: 'sarah.kim@outlook.com',
    password_hash: '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
    full_name: 'Sarah Kim',
    phone: '+1555123456',
    email_verified: false,
    verification_token: 'verify-token-123',
    onboarding_completed: false,
    created_at: new Date('2024-03-20'),
    updated_at: new Date('2024-03-20'),
  },
];

export const seedProfiles: UserProfile[] = [
  {
    user_id: 'user-1',
    crypto_experience: 'advanced',
    favorite_crypto: 'ETH',
    notification_preferences: {
      email: true,
      push: true,
      market_alerts: true,
    },
    created_at: new Date('2024-01-15'),
    updated_at: new Date('2024-01-15'),
  },
  {
    user_id: 'user-2',
    crypto_experience: 'intermediate',
    favorite_crypto: 'BTC',
    notification_preferences: {
      email: true,
      push: false,
      market_alerts: true,
    },
    created_at: new Date('2024-02-10'),
    updated_at: new Date('2024-02-10'),
  },
];

export const seedAddresses: Address[] = [
  {
    id: 'addr-1',
    user_id: 'user-1',
    type: 'shipping',
    full_name: 'Demo User',
    address_line1: '123 Crypto Street',
    address_line2: 'Apt 42',
    city: 'San Francisco',
    state: 'CA',
    postal_code: '94102',
    country: 'United States',
    phone: '+1234567890',
    is_default: true,
    created_at: new Date('2024-01-15'),
    updated_at: new Date('2024-01-15'),
  },
  {
    id: 'addr-2',
    user_id: 'user-2',
    type: 'shipping',
    full_name: 'Alex Chen',
    address_line1: '456 Dragon Avenue',
    city: 'New York',
    state: 'NY',
    postal_code: '10001',
    country: 'United States',
    phone: '+1987654321',
    is_default: true,
    created_at: new Date('2024-02-10'),
    updated_at: new Date('2024-02-10'),
  },
];

export const seedOrders: Order[] = [
  {
    id: 'order-1',
    user_id: 'user-1',
    order_number: 'NARI-2024-0001',
    status: 'delivered',
    total_amount: 2499.00,
    currency: 'USD',
    payment_method: 'crypto',
    payment_status: 'completed',
    shipping_address_id: 'addr-1',
    tracking_number: 'USPS-1234567890',
    shipped_at: new Date('2024-01-20'),
    delivered_at: new Date('2024-01-25'),
    created_at: new Date('2024-01-18'),
    updated_at: new Date('2024-01-25'),
  },
  {
    id: 'order-2',
    user_id: 'user-2',
    order_number: 'NARI-2024-0002',
    status: 'shipped',
    total_amount: 2499.00,
    currency: 'USD',
    payment_method: 'card',
    payment_status: 'completed',
    shipping_address_id: 'addr-2',
    tracking_number: 'FEDEX-9876543210',
    shipped_at: new Date('2024-03-15'),
    created_at: new Date('2024-03-12'),
    updated_at: new Date('2024-03-15'),
  },
];

export const seedOrderItems: OrderItem[] = [
  {
    id: 'item-1',
    order_id: 'order-1',
    product_id: 'nari-guardian-001',
    product_name: 'Nari - The Mystical Dragon Guardian',
    quantity: 1,
    unit_price: 2499.00,
    total_price: 2499.00,
    created_at: new Date('2024-01-18'),
  },
  {
    id: 'item-2',
    order_id: 'order-2',
    product_id: 'nari-guardian-001',
    product_name: 'Nari - The Mystical Dragon Guardian',
    quantity: 1,
    unit_price: 2499.00,
    total_price: 2499.00,
    created_at: new Date('2024-03-12'),
  },
];

export const seedPayments: Payment[] = [
  {
    id: 'pay-1',
    order_id: 'order-1',
    user_id: 'user-1',
    amount: 2499.00,
    currency: 'USD',
    payment_method: 'crypto',
    payment_provider: 'metamask',
    transaction_id: '0x1234567890abcdef',
    crypto_address: '0xABCDEF1234567890',
    crypto_amount: 0.85,
    crypto_currency: 'ETH',
    status: 'completed',
    created_at: new Date('2024-01-18'),
    updated_at: new Date('2024-01-18'),
  },
  {
    id: 'pay-2',
    order_id: 'order-2',
    user_id: 'user-2',
    amount: 2499.00,
    currency: 'USD',
    payment_method: 'card',
    payment_provider: 'stripe',
    transaction_id: 'ch_3Abc123def456',
    status: 'completed',
    created_at: new Date('2024-03-12'),
    updated_at: new Date('2024-03-12'),
  },
];

export const seedWaitlist: Waitlist[] = [
  {
    id: 'wait-1',
    email: 'future.buyer@gmail.com',
    full_name: 'Future Buyer',
    country: 'United States',
    referral_source: 'twitter',
    status: 'pending',
    created_at: new Date('2024-03-01'),
  },
  {
    id: 'wait-2',
    email: 'crypto.enthusiast@proton.me',
    full_name: 'Crypto Enthusiast',
    country: 'Canada',
    referral_source: 'instagram',
    status: 'invited',
    invited_at: new Date('2024-03-10'),
    created_at: new Date('2024-02-28'),
  },
];

// Empty cart by default (will be populated at runtime)
export const seedCart: CartItem[] = [];

/**
 * Helper to get all seed data
 */
export const getAllSeedData = () => ({
  users: seedUsers,
  profiles: seedProfiles,
  addresses: seedAddresses,
  orders: seedOrders,
  orderItems: seedOrderItems,
  payments: seedPayments,
  waitlist: seedWaitlist,
  cart: seedCart,
});
