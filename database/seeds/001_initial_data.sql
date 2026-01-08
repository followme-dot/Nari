-- ============================================
-- SEED 001: INITIAL DATA
-- ============================================
-- Nardiha Genesis Realms - Initial Data
-- Run: psql $DATABASE_URL -f seeds/001_initial_data.sql
-- ============================================

-- ============================================
-- SEED PRODUCTS (Nari Guardian)
-- ============================================

INSERT INTO products (id, sku, name, description, price, original_price, currency, stock, category, images, features, specifications, is_active)
VALUES (
    'a0000000-0000-0000-0000-000000000001',
    'NARI-GUARDIAN-001',
    'Nari - The Dragon Guardian',
    'Your mystical companion in the Web3 realm. Real magnetic levitation, emotion-aware AI, and market-reactive LED eyes. The ultimate collectible for crypto enthusiasts.',
    299.00,
    449.00,
    'USD',
    5000,
    'Web3 Collectibles',
    ARRAY[
        'https://images.unsplash.com/photo-1610926597998-fc7f2c1b89b0',
        'https://images.unsplash.com/photo-1572024146343-c637e72f924b',
        'https://images.unsplash.com/photo-1618902345200-8c3fe6106608'
    ],
    ARRAY[
        'Real magnetic levitation technology',
        'RGB LED eyes react to market conditions',
        'WiFi/Bluetooth connectivity to Nardiha DApp',
        'Premium resin with metallic finish',
        'Rotating base with mirror effect',
        'Motivational AI companion'
    ],
    '{
        "dimensions": {
            "height": "15-20cm",
            "baseDiameter": "15cm",
            "weight": "850g"
        },
        "materials": {
            "body": "High-quality resin",
            "finish": "Metallic bronze/gold",
            "base": "High-gloss black plastic"
        },
        "technology": {
            "levitation": "Electromagnetic suspension",
            "connectivity": "WiFi 802.11n, Bluetooth 5.0",
            "power": "5W via USB-C",
            "leds": "RGB ultra-bright"
        }
    }',
    true
) ON CONFLICT (sku) DO UPDATE SET
    price = EXCLUDED.price,
    stock = EXCLUDED.stock,
    updated_at = CURRENT_TIMESTAMP;

-- ============================================
-- SEED DEMO USER (para testing)
-- ============================================
-- Password: 'NardihaDemo123!' (hashed with bcrypt cost 12)

INSERT INTO users (id, email, password_hash, full_name, phone, email_verified, onboarding_completed)
VALUES (
    'b0000000-0000-0000-0000-000000000001',
    'demo@nardiha.com',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X.VQ6T6.jQ6rJKHy2', -- NardihaDemo123!
    'Demo User',
    '+1234567890',
    true,
    true
) ON CONFLICT (email) DO NOTHING;

-- Demo user profile
INSERT INTO user_profiles (user_id, crypto_experience, favorite_crypto, notification_preferences)
VALUES (
    'b0000000-0000-0000-0000-000000000001',
    'intermediate',
    'ETH',
    '{"email": true, "push": true, "market_alerts": true}'
) ON CONFLICT (user_id) DO NOTHING;

-- Demo user address
INSERT INTO addresses (id, user_id, type, full_name, address_line1, city, state, postal_code, country, phone, is_default)
VALUES (
    'c0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    'shipping',
    'Demo User',
    '123 Crypto Street',
    'San Francisco',
    'CA',
    '94102',
    'United States',
    '+1234567890',
    true
) ON CONFLICT DO NOTHING;

-- ============================================
-- SEED WAITLIST ENTRIES (para testing)
-- ============================================

INSERT INTO waitlist (email, full_name, country, referral_source, status)
VALUES
    ('early.adopter@gmail.com', 'Early Adopter', 'United States', 'twitter', 'pending'),
    ('crypto.fan@proton.me', 'Crypto Fan', 'Germany', 'discord', 'pending'),
    ('web3.builder@outlook.com', 'Web3 Builder', 'Japan', 'referral', 'invited')
ON CONFLICT (email) DO NOTHING;

-- ============================================
-- SEED NARI DEVICE SERIAL NUMBERS (pre-registered)
-- ============================================

INSERT INTO nari_devices (serial_number, name, status, firmware_version)
VALUES
    ('NARI-2024-000001', 'Nari Genesis #1', 'offline', '1.0.0'),
    ('NARI-2024-000002', 'Nari Genesis #2', 'offline', '1.0.0'),
    ('NARI-2024-000003', 'Nari Genesis #3', 'offline', '1.0.0'),
    ('NARI-2024-DEMO01', 'Demo Nari Guardian', 'online', '1.0.0')
ON CONFLICT (serial_number) DO NOTHING;

-- Assign demo device to demo user
UPDATE nari_devices
SET user_id = 'b0000000-0000-0000-0000-000000000001',
    registered_at = CURRENT_TIMESTAMP,
    status = 'online'
WHERE serial_number = 'NARI-2024-DEMO01';

-- ============================================
-- VERIFY SEEDED DATA
-- ============================================

SELECT 'Products' as table_name, COUNT(*) as count FROM products
UNION ALL SELECT 'Users', COUNT(*) FROM users
UNION ALL SELECT 'User Profiles', COUNT(*) FROM user_profiles
UNION ALL SELECT 'Addresses', COUNT(*) FROM addresses
UNION ALL SELECT 'Waitlist', COUNT(*) FROM waitlist
UNION ALL SELECT 'Nari Devices', COUNT(*) FROM nari_devices;

-- ============================================
-- END OF SEED 001
-- ============================================
