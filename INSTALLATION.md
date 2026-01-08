# 🚀 Backend Installation Guide

## 📋 Prerequisites

- Node.js 18+ 
- npm 9+
- (Optional) PostgreSQL 15+

---

## 🔧 Installation Steps

### 1. Navigate to Backend Directory

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

This will install all necessary packages:
- `express` - Web framework
- `cors` - CORS middleware
- `pg` - PostgreSQL client
- `bcrypt` - Password hashing
- `jsonwebtoken` - JWT authentication
- `zod` - Data validation
- And more...

### 3. Configure Environment

```bash
# Copy example env file
cp .env.example .env

# Edit .env file
nano .env
```

**Minimum Required Variables:**
```env
PORT=3000
NODE_ENV=development
DB_ENABLED=false
JWT_SECRET=your_secret_key_here
```

---

## 🏃 Running the Server

### Development Mode (with hot reload)

```bash
npm run dev
```

The server will start on `http://localhost:3000` with automatic restart on file changes.

### Production Mode

```bash
# Build TypeScript
npm run build

# Start server
npm start
```

---

## 🗄️ Database Setup (Optional)

### In-Memory Mode (Default)

No setup required! The server uses in-memory storage by default.

```env
DB_ENABLED=false
```

### PostgreSQL Mode

#### 1. Install PostgreSQL

```bash
# macOS
brew install postgresql@15
brew services start postgresql@15

# Ubuntu/Debian
sudo apt-get install postgresql
sudo service postgresql start

# Windows
# Download from: https://www.postgresql.org/download/windows/
```

#### 2. Create Database

```bash
# Create database
createdb nardiha_db

# Create user
psql -c "CREATE USER nardiha_admin WITH PASSWORD 'your_password';"
psql -c "GRANT ALL PRIVILEGES ON DATABASE nardiha_db TO nardiha_admin;"
```

#### 3. Run Migrations

```bash
# From backend directory
npm run db:migrate
```

Or manually:
```bash
psql -U nardiha_admin -d nardiha_db -f ../database/migrate.sql
```

#### 4. Configure .env

```env
DB_ENABLED=true
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nardiha_db
DB_USER=nardiha_admin
DB_PASSWORD=your_password
```

#### 5. Restart Server

```bash
npm run dev
```

---

## 🧪 Testing

### Check Server Health

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2024-12-01T...",
  "database": {
    "mode": "In-Memory",
    "connected": false,
    "ready": true
  },
  "uptime": 10.5
}
```

### Test API Endpoints

```bash
# Get all users
curl http://localhost:3000/api/users

# Get user by ID
curl http://localhost:3000/api/users/user-1

# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "full_name": "Test User"
  }'
```

---

## 📚 Available Scripts

```bash
# Development
npm run dev          # Start with hot reload

# Production
npm run build        # Compile TypeScript
npm start            # Run compiled code

# Database
npm run db:migrate   # Run migrations
npm run db:schema    # Run schema only
npm run db:seed      # Run seed data only
npm run db:reset     # Reset database

# Code Quality
npm run typecheck    # Check types
npm run lint         # Lint code
npm run format       # Format code
npm test             # Run tests
npm run test:watch   # Run tests in watch mode

# Utilities
npm run clean        # Remove dist folder
```

---

## 🔐 Security Checklist

### Development
- [ ] Configure `.env` file
- [ ] Change `JWT_SECRET`
- [ ] Set strong `DB_PASSWORD`

### Production
- [ ] Set `NODE_ENV=production`
- [ ] Use strong, unique `JWT_SECRET` (32+ chars)
- [ ] Enable SSL (`DB_SSL=true`)
- [ ] Configure CORS properly
- [ ] Enable rate limiting
- [ ] Set up monitoring (Sentry)
- [ ] Configure backups

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use a different port
PORT=3001 npm run dev
```

### PostgreSQL Connection Error

1. Check PostgreSQL is running:
   ```bash
   pg_isready
   ```

2. Verify credentials in `.env`

3. Check database exists:
   ```bash
   psql -l | grep nardiha_db
   ```

### TypeScript Errors

```bash
# Clear build cache
npm run clean

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check types
npm run typecheck
```

### Permission Errors

```bash
# Fix permissions on macOS/Linux
sudo chown -R $USER:$USER .

# Or run without sudo
npm config set prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
```

---

## 📡 API Documentation

### Base URL

```
Development: http://localhost:3000
Production:  https://api.nardiha.com
```

### Endpoints

See `/backend/routes/api.ts` for complete list.

**Users:**
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

**Orders:**
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `PATCH /api/orders/:id/status` - Update order status

**Cart:**
- `GET /api/cart/:userId` - Get user cart
- `POST /api/cart/:userId/items` - Add item
- `DELETE /api/cart/items/:itemId` - Remove item

---

## 🌐 Deployment

### Vercel/Netlify Functions

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### Docker

```bash
# Build image
docker build -t nardiha-backend .

# Run container
docker run -p 3000:3000 nardiha-backend
```

### Heroku

```bash
# Install Heroku CLI
brew tap heroku/brew && brew install heroku

# Create app
heroku create nardiha-backend

# Deploy
git push heroku main
```

---

## 📞 Support

- Documentation: `/backend/README.md`
- Database Setup: `/database/README.md`
- Architecture: `/DATABASE_ARCHITECTURE.md`

---

## ✅ Quick Start Summary

```bash
# 1. Install
cd backend
npm install

# 2. Configure
cp .env.example .env
# Edit .env and set JWT_SECRET

# 3. Run
npm run dev

# 4. Test
curl http://localhost:3000/health
```

**That's it! Your backend is running.** 🎉

---

**Created with ❤️ for Nardiha Genesis Realms** 🐉✨
