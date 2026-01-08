# Nardiha Database Documentation

## 📊 Database Overview

This directory contains the complete PostgreSQL database schema and migration scripts for the Nardiha e-commerce platform.

**Current Status:** ⚠️ **Database NOT Connected** (Running in-memory mode)

The application is currently running with **in-memory data storage**. All repositories work perfectly, but data is not persisted to a database.

---

## 🎯 Quick Start

### Current Setup (In-Memory Mode)

```bash
# Application runs 100% functional with in-memory data
# No database setup needed!
# Data is stored in /src/data/seed.ts
```

### When Ready to Connect PostgreSQL

1. **Set up PostgreSQL server**
2. **Run database scripts** (see below)
3. **Update configuration** in `/src/config/database.ts`
4. **Flip the switch:** Set `DB_ENABLED = true`

---

## 📁 File Structure

```
/database/
├── README.md          # This file - documentation
├── schema.sql         # Complete database schema (tables, indexes, views)
├── seed.sql          # Initial seed data for testing
└── migrate.sql       # Migration and reset script
```

---

## 🗄️ Database Schema

### Core Tables

#### 👤 **users**
User accounts and authentication
- Stores email, password hash, verification status
- Tracks onboarding completion
- Handles password reset tokens

#### 👥 **user_profiles**
Extended user information
- Crypto experience level (beginner/intermediate/advanced)
- Notification preferences
- Favorite cryptocurrencies

#### 📍 **addresses**
Shipping and billing addresses
- Supports multiple addresses per user
- Default address flagging
- Full international address support

#### 📦 **orders**
Customer orders
- Order status tracking (pending → processing → shipped → delivered)
- Payment status tracking
- Shipping and tracking information

#### 📋 **order_items**
Individual items in each order
- Product details
- Quantity and pricing
- Links to parent order

#### 💳 **payments**
Payment transactions
- Supports crypto and card payments
- Stores transaction IDs and crypto addresses
- Payment status tracking

#### 🛒 **cart_items**
Shopping cart
- One cart per user
- Persistent cart items
- Automatic quantity management

#### 📝 **waitlist**
Pre-launch waitlist entries
- Email collection
- Referral source tracking
- Status management (pending/invited/registered)

#### 🔐 **sessions**
User authentication sessions
- Session tokens
- Expiration tracking
- IP and user agent logging

---

## 🚀 Installation Steps

### Prerequisites

```bash
# Install PostgreSQL
# macOS
brew install postgresql@15

# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# Windows
# Download from: https://www.postgresql.org/download/windows/
```

### Database Setup

```bash
# 1. Start PostgreSQL service
sudo service postgresql start

# 2. Create database
createdb nardiha_db

# 3. Create user (optional)
psql -c "CREATE USER nardiha_admin WITH PASSWORD 'your_secure_password';"
psql -c "GRANT ALL PRIVILEGES ON DATABASE nardiha_db TO nardiha_admin;"

# 4. Run schema
psql -U nardiha_admin -d nardiha_db -f database/schema.sql

# 5. Run seed data
psql -U nardiha_admin -d nardiha_db -f database/seed.sql
```

### Alternative: One-Command Setup

```bash
# Run everything at once
psql -U nardiha_admin -d nardiha_db -f database/migrate.sql
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# Database Configuration
VITE_DB_HOST=localhost
VITE_DB_PORT=5432
VITE_DB_NAME=nardiha_db
VITE_DB_USER=nardiha_admin
VITE_DB_PASSWORD=your_secure_password
VITE_DB_SSL=false
```

### Enable Database

Open `/src/config/database.ts` and change:

```typescript
export const DB_CONFIG = {
  ENABLED: true, // Changed from false to true
  // ... rest of config
};
```

---

## 🔄 Migration & Reset

### Reset Database (Development)

```bash
# Full reset with fresh data
psql -U nardiha_admin -d nardiha_db -f database/migrate.sql
```

### Backup Database

```bash
# Create backup
pg_dump -U nardiha_admin -d nardiha_db > backup_$(date +%Y%m%d_%H%M%S).sql

# Restore from backup
psql -U nardiha_admin -d nardiha_db < backup_20240101_120000.sql
```

---

## 📊 Database Statistics

### Built-in Analytics Views

The schema includes pre-built views for analytics:

#### `user_stats`
```sql
SELECT * FROM user_stats;
-- Returns: total_users, verified_users, onboarded_users, new_users_30d, new_users_7d
```

#### `order_stats`
```sql
SELECT * FROM order_stats;
-- Returns: total_orders, delivered_orders, total_revenue, avg_order_value
```

#### `revenue_by_month`
```sql
SELECT * FROM revenue_by_month;
-- Returns: monthly revenue breakdown
```

---

## 🔍 Useful Queries

### Check User Count
```sql
SELECT COUNT(*) FROM users WHERE email_verified = true;
```

### Get Recent Orders
```sql
SELECT 
    o.order_number,
    u.email,
    o.total_amount,
    o.status,
    o.created_at
FROM orders o
JOIN users u ON o.user_id = u.id
ORDER BY o.created_at DESC
LIMIT 10;
```

### Calculate Total Revenue
```sql
SELECT 
    SUM(total_amount) as total_revenue,
    COUNT(*) as completed_orders
FROM orders
WHERE payment_status = 'completed';
```

### Top Countries on Waitlist
```sql
SELECT 
    country,
    COUNT(*) as signups
FROM waitlist
GROUP BY country
ORDER BY signups DESC;
```

---

## 🏗️ Repository Pattern

All database access goes through repositories in `/src/repositories/`:

```typescript
import { UserRepository, OrderRepository } from './repositories';

// Find user
const user = await UserRepository.findByEmail('demo@nardiha.com');

// Create order
const { order, items } = await OrderRepository.createOrder({
  user_id: user.id,
  items: [...],
  shipping_address_id: '...',
  total_amount: 2499.00,
  currency: 'USD',
  payment_method: 'crypto',
});

// Get user orders
const orders = await OrderRepository.findByUserId(user.id);
```

---

## 🔐 Security Best Practices

### Production Checklist

- [ ] Use strong passwords (minimum 16 characters)
- [ ] Enable SSL/TLS for database connections
- [ ] Set up regular automated backups
- [ ] Use connection pooling
- [ ] Limit database user permissions
- [ ] Enable query logging for auditing
- [ ] Use prepared statements (repositories handle this)
- [ ] Regularly update PostgreSQL
- [ ] Set up monitoring and alerts

### Password Hashing

The application uses bcrypt for password hashing:

```typescript
// Passwords are automatically hashed before storage
// Never store plain text passwords!
```

---

## 📈 Performance Optimization

### Indexes

All critical columns have indexes:
- User emails
- Order numbers
- Order statuses
- Created timestamps
- Foreign keys

### Query Optimization

```sql
-- Use EXPLAIN to analyze queries
EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = '...';

-- Add indexes if needed
CREATE INDEX idx_custom ON table_name(column_name);
```

---

## 🔧 Troubleshooting

### Common Issues

**Issue:** Cannot connect to database
```bash
# Check if PostgreSQL is running
sudo service postgresql status

# Start if needed
sudo service postgresql start
```

**Issue:** Permission denied
```bash
# Grant permissions
psql -c "GRANT ALL PRIVILEGES ON DATABASE nardiha_db TO nardiha_admin;"
```

**Issue:** Database already exists
```bash
# Drop and recreate
dropdb nardiha_db
createdb nardiha_db
```

---

## 🎓 Next Steps

1. **For Development:**
   - Keep using in-memory mode
   - All features work perfectly
   - No setup needed

2. **When Ready for Production:**
   - Set up PostgreSQL server
   - Run migration scripts
   - Update `.env` configuration
   - Set `DB_ENABLED = true`
   - Test thoroughly

3. **For Scaling:**
   - Consider managed PostgreSQL (AWS RDS, Digital Ocean, etc.)
   - Set up replication for high availability
   - Implement connection pooling
   - Add caching layer (Redis)

---

## 📞 Support

**Documentation:** See inline comments in SQL files  
**Schema Questions:** Check `/database/schema.sql`  
**Migration Help:** See `/database/migrate.sql`  
**Code Examples:** Check `/src/repositories/` for usage

---

## ✅ Status Summary

| Component | Status | Notes |
|-----------|--------|-------|
| Schema | ✅ Ready | Complete PostgreSQL schema |
| Seed Data | ✅ Ready | Test data available |
| Migration Script | ✅ Ready | Reset and rebuild script |
| Repositories | ✅ Working | Full CRUD operations |
| In-Memory Mode | ✅ Active | Currently running |
| PostgreSQL | ⏸️ Not Connected | Ready to activate |

---

**Remember:** The application works 100% right now in in-memory mode. Connect to PostgreSQL only when you're ready! 🚀
