-- ============================================
-- SEED DATA FOR NARDIHA DATABASE
-- ============================================
-- Run this after schema.sql to populate initial data
-- ============================================

-- Clear existing data (be careful in production!)
TRUNCATE TABLE sessions, cart_items, payments, order_items, orders, addresses, user_profiles, users, waitlist RESTART IDENTITY CASCADE;

-- ============================================
-- SEED USERS
-- ============================================
-- Password for all users: 'password123' (hashed with bcrypt)
INSERT INTO users (id, email, password_hash, full_name, phone, email_verified, onboarding_completed, created_at, updated_at) VALUES
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'demo@nardiha.com', '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'Demo User', '+1234567890', true, true, '2024-01-15', '2024-01-15'),
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 'alex.crypto@gmail.com', '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'Alex Chen', '+1987654321', true, true, '2024-02-10', '2024-02-10'),
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13', 'sarah.kim@outlook.com', '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'Sarah Kim', '+1555123456', false, false, '2024-03-20', '2024-03-20');

-- ============================================
-- SEED USER PROFILES
-- ============================================
INSERT INTO user_profiles (user_id, crypto_experience, favorite_crypto, notification_preferences, created_at, updated_at) VALUES
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'advanced', 'ETH', '{"email": true, "push": true, "market_alerts": true}', '2024-01-15', '2024-01-15'),
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 'intermediate', 'BTC', '{"email": true, "push": false, "market_alerts": true}', '2024-02-10', '2024-02-10');

-- ============================================
-- SEED ADDRESSES
-- ============================================
INSERT INTO addresses (id, user_id, type, full_name, address_line1, address_line2, city, state, postal_code, country, phone, is_default, created_at, updated_at) VALUES
    ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a01', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'shipping', 'Demo User', '123 Crypto Street', 'Apt 42', 'San Francisco', 'CA', '94102', 'United States', '+1234567890', true, '2024-01-15', '2024-01-15'),
    ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a02', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 'shipping', 'Alex Chen', '456 Dragon Avenue', NULL, 'New York', 'NY', '10001', 'United States', '+1987654321', true, '2024-02-10', '2024-02-10');

-- ============================================
-- SEED ORDERS
-- ============================================
INSERT INTO orders (id, user_id, order_number, status, total_amount, currency, payment_method, payment_status, shipping_address_id, tracking_number, shipped_at, delivered_at, created_at, updated_at) VALUES
    ('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a01', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'NARI-2024-0001', 'delivered', 2499.00, 'USD', 'crypto', 'completed', 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a01', 'USPS-1234567890', '2024-01-20', '2024-01-25', '2024-01-18', '2024-01-25'),
    ('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a02', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 'NARI-2024-0002', 'shipped', 2499.00, 'USD', 'card', 'completed', 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a02', 'FEDEX-9876543210', '2024-03-15', NULL, '2024-03-12', '2024-03-15');

-- ============================================
-- SEED ORDER ITEMS
-- ============================================
INSERT INTO order_items (id, order_id, product_id, product_name, quantity, unit_price, total_price, created_at) VALUES
    ('d0eebc99-9c0b-4ef8-bb6d-6bb9bd380a01', 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a01', 'nari-guardian-001', 'Nari - The Mystical Dragon Guardian', 1, 2499.00, 2499.00, '2024-01-18'),
    ('d0eebc99-9c0b-4ef8-bb6d-6bb9bd380a02', 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a02', 'nari-guardian-001', 'Nari - The Mystical Dragon Guardian', 1, 2499.00, 2499.00, '2024-03-12');

-- ============================================
-- SEED PAYMENTS
-- ============================================
INSERT INTO payments (id, order_id, user_id, amount, currency, payment_method, payment_provider, transaction_id, crypto_address, crypto_amount, crypto_currency, status, metadata, created_at, updated_at) VALUES
    ('e0eebc99-9c0b-4ef8-bb6d-6bb9bd380a01', 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a01', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 2499.00, 'USD', 'crypto', 'metamask', '0x1234567890abcdef', '0xABCDEF1234567890', 0.85, 'ETH', 'completed', '{}', '2024-01-18', '2024-01-18'),
    ('e0eebc99-9c0b-4ef8-bb6d-6bb9bd380a02', 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a02', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 2499.00, 'USD', 'card', 'stripe', 'ch_3Abc123def456', NULL, NULL, NULL, 'completed', '{}', '2024-03-12', '2024-03-12');

-- ============================================
-- SEED WAITLIST
-- ============================================
INSERT INTO waitlist (id, email, full_name, country, referral_source, status, invited_at, registered_at, created_at) VALUES
    ('f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a01', 'future.buyer@gmail.com', 'Future Buyer', 'United States', 'twitter', 'pending', NULL, NULL, '2024-03-01'),
    ('f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a02', 'crypto.enthusiast@proton.me', 'Crypto Enthusiast', 'Canada', 'instagram', 'invited', '2024-03-10', NULL, '2024-02-28');

-- ============================================
-- VERIFY SEEDED DATA
-- ============================================

-- Show counts
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'User Profiles', COUNT(*) FROM user_profiles
UNION ALL
SELECT 'Addresses', COUNT(*) FROM addresses
UNION ALL
SELECT 'Orders', COUNT(*) FROM orders
UNION ALL
SELECT 'Order Items', COUNT(*) FROM order_items
UNION ALL
SELECT 'Payments', COUNT(*) FROM payments
UNION ALL
SELECT 'Waitlist', COUNT(*) FROM waitlist;

-- ============================================
-- END OF SEED DATA
-- ============================================
