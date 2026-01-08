-- ============================================
-- MIGRATION & RESET SCRIPT
-- ============================================
-- Use this script to reset and rebuild the database
-- WARNING: This will delete all existing data!
-- ============================================

-- ============================================
-- OPTION 1: FULL RESET (Development Only)
-- ============================================
-- Uncomment to completely drop and recreate database

-- DROP DATABASE IF EXISTS nardiha_db;
-- CREATE DATABASE nardiha_db;
-- \c nardiha_db

-- ============================================
-- OPTION 2: DROP ALL TABLES (Safer)
-- ============================================

DO $$ 
DECLARE
    r RECORD;
BEGIN
    -- Drop all views
    FOR r IN (SELECT viewname FROM pg_views WHERE schemaname = 'public') LOOP
        EXECUTE 'DROP VIEW IF EXISTS ' || quote_ident(r.viewname) || ' CASCADE';
    END LOOP;
    
    -- Drop all tables
    FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') LOOP
        EXECUTE 'DROP TABLE IF EXISTS ' || quote_ident(r.tablename) || ' CASCADE';
    END LOOP;
    
    -- Drop all sequences
    FOR r IN (SELECT sequence_name FROM information_schema.sequences WHERE sequence_schema = 'public') LOOP
        EXECUTE 'DROP SEQUENCE IF EXISTS ' || quote_ident(r.sequence_name) || ' CASCADE';
    END LOOP;
    
    -- Drop all functions
    FOR r IN (SELECT routine_name FROM information_schema.routines WHERE routine_schema = 'public' AND routine_type = 'FUNCTION') LOOP
        EXECUTE 'DROP FUNCTION IF EXISTS ' || quote_ident(r.routine_name) || ' CASCADE';
    END LOOP;
END $$;

-- ============================================
-- NOW RUN SCHEMA AND SEED
-- ============================================

-- Run schema.sql
\i schema.sql

-- Run seed.sql
\i seed.sql

-- ============================================
-- VERIFY MIGRATION
-- ============================================

-- List all tables
SELECT 
    schemaname,
    tablename,
    tableowner
FROM pg_tables 
WHERE schemaname = 'public'
ORDER BY tablename;

-- List all views
SELECT 
    schemaname,
    viewname,
    viewowner
FROM pg_views 
WHERE schemaname = 'public'
ORDER BY viewname;

-- Show record counts
SELECT 'users' as table_name, COUNT(*) as records FROM users
UNION ALL SELECT 'user_profiles', COUNT(*) FROM user_profiles
UNION ALL SELECT 'addresses', COUNT(*) FROM addresses
UNION ALL SELECT 'orders', COUNT(*) FROM orders
UNION ALL SELECT 'order_items', COUNT(*) FROM order_items
UNION ALL SELECT 'payments', COUNT(*) FROM payments
UNION ALL SELECT 'cart_items', COUNT(*) FROM cart_items
UNION ALL SELECT 'waitlist', COUNT(*) FROM waitlist
UNION ALL SELECT 'sessions', COUNT(*) FROM sessions;

-- ============================================
-- QUICK MIGRATION COMMANDS
-- ============================================

-- To run this migration:
-- psql -U your_username -d nardiha_db -f migrate.sql

-- Or step by step:
-- psql -U your_username -d nardiha_db
-- \i migrate.sql

-- ============================================
-- BACKUP BEFORE MIGRATION
-- ============================================

-- Create backup before running:
-- pg_dump -U your_username -d nardiha_db > backup_$(date +%Y%m%d_%H%M%S).sql

-- Restore from backup:
-- psql -U your_username -d nardiha_db < backup_20240101_120000.sql

-- ============================================
-- END OF MIGRATION SCRIPT
-- ============================================
