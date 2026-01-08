# 🐉 Nardiha Genesis Realms - E-Commerce Platform

Premium e-commerce platform for selling **Nari**, the levitating oriental dragon with real magnetic levitation technology, RGB LED eyes, and crypto market integration.

---

## 🎯 Project Overview

**Nardiha** is a mystical dragon guardian that:
- 🌟 Levitates using real magnetic levitation technology
- 💡 RGB LED eyes that change color based on crypto market status
- 📱 WiFi/Bluetooth connectivity to sync with Nardiha DApp
- 💰 Acts as an emotional guardian of the crypto market
- 🎨 Premium collectible positioned at $2,499

---

## 📁 Project Structure

```
nardiha-platform/
├── src/                      # Frontend (React + Vite)
│   └── components/           # UI components
├── backend/                  # Backend (Node.js)
│   ├── config/              # Database configuration
│   ├── models/              # TypeScript types
│   ├── data/                # Seed data
│   ├── repositories/        # Data access layer
│   ├── controllers/         # HTTP handlers
│   └── routes/              # API endpoints
├── database/                 # PostgreSQL
│   ├── schema.sql           # Database schema
│   ├── seed.sql             # Initial data
│   └── migrate.sql          # Migration script
├── components/               # Shared components
├── styles/                   # Global styles
└── docs/                     # Documentation
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or pnpm
- (Optional) PostgreSQL 15+

### Installation

```bash
# Clone repository
git clone <repo-url>
cd nardiha-platform

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

Frontend will run on: `http://localhost:5173`

---

## 🗄️ Database Setup (Optional)

### Current Mode: In-Memory ✅

The application currently runs in **in-memory mode** - everything works without any database setup!

### Activate PostgreSQL (When Ready)

```bash
# 1. Install PostgreSQL
brew install postgresql@15

# 2. Create database
createdb nardiha_db

# 3. Run migrations
psql nardiha_db < database/migrate.sql

# 4. Configure .env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nardiha_db
DB_USER=nardiha_admin
DB_PASSWORD=your_password

# 5. Enable in backend/config/database.ts
DB_ENABLED = true
```

See `/database/README.md` for detailed instructions.

---

## 🌐 Architecture

### Frontend/Backend Separation

```
Frontend (React)
     ↓ HTTP Request
Backend (Node.js)
     ↓ SQL Query
Database (PostgreSQL)
```

- **Frontend**: UI components, user interactions
- **Backend**: Business logic, data access, API
- **Database**: Data persistence

See `/DATABASE_ARCHITECTURE.md` for complete architecture documentation.

---

## 📡 API Endpoints

### Users
```
GET    /api/users                 - Get all users
GET    /api/users/:id             - Get user by ID
POST   /api/users                 - Create user
PATCH  /api/users/:id             - Update user
DELETE /api/users/:id             - Delete user
```

### Orders
```
GET    /api/orders                - Get all orders
GET    /api/orders/:id            - Get order by ID
POST   /api/orders                - Create order
PATCH  /api/orders/:id/status     - Update order status
```

### Cart
```
GET    /api/cart/:userId          - Get user cart
POST   /api/cart/:userId/items    - Add item to cart
DELETE /api/cart/items/:itemId    - Remove item
```

See `/backend/routes/api.ts` for complete API documentation.

---

## 🎨 Tech Stack

### Frontend
- ⚛️ React 18
- ⚡ Vite
- 🎨 Tailwind CSS
- 📘 TypeScript
- 🎭 Bebas Neue & Inter fonts

### Backend
- 🟢 Node.js
- 🚂 Express.js (optional)
- 📘 TypeScript
- 🗄️ PostgreSQL (optional)

### Design System
- **Background**: Pure black `#000000`
- **Primary Gold**: `#FFD700`
- **Secondary Green**: `#00FFA3`
- **Text**: `#B8B5C6`
- **Typography**: 
  - Titles: Bebas Neue
  - Body: Inter

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **[DATABASE_ARCHITECTURE.md](/DATABASE_ARCHITECTURE.md)** | Complete architecture explanation |
| **[DATABASE_SUMMARY.md](/DATABASE_SUMMARY.md)** | Executive summary of database system |
| **[BACKEND_FRONTEND_GUIDE.md](/BACKEND_FRONTEND_GUIDE.md)** | Frontend/Backend integration guide |
| **[DATABASE_TODO.md](/DATABASE_TODO.md)** | Tasks and next steps |
| **[backend/README.md](/backend/README.md)** | Backend documentation |
| **[database/README.md](/database/README.md)** | Database documentation |

---

## 🔧 Development

### Run Frontend
```bash
npm run dev
```

### Run Backend (Optional)
```bash
# Install Express first
npm install express cors

# Run server
tsx backend/server.ts
```

### Database Migrations
```bash
# Reset and rebuild database
psql nardiha_db < database/migrate.sql

# Run only schema
psql nardiha_db < database/schema.sql

# Run only seed data
psql nardiha_db < database/seed.sql
```

---

## 🧪 Testing

### Demo Users
- `demo@nardiha.com` - Verified user, onboarding complete
- `alex.crypto@gmail.com` - Verified user, active orders
- `sarah.kim@outlook.com` - Unverified user

### Demo Orders
- **NARI-2024-0001** - Delivered order ($2,499)
- **NARI-2024-0002** - Shipped order ($2,499)

---

## 🌟 Features

### Completed ✅
- [x] User authentication (register, login, email verification)
- [x] 3-step onboarding flow
- [x] User dashboard
- [x] 3-step checkout process
- [x] Order success page
- [x] Order tracking
- [x] Shopping cart
- [x] Premium header with Nari card
- [x] Repository pattern implementation
- [x] Database schema and migrations
- [x] API endpoint definitions

### In Progress 🚧
- [ ] Express.js server setup
- [ ] PostgreSQL connection
- [ ] Payment integration (Stripe, Crypto)
- [ ] Email notifications
- [ ] Admin panel

### Planned 📋
- [ ] DApp integration
- [ ] NFT marketplace
- [ ] Referral system
- [ ] Loyalty program
- [ ] Mobile app

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
# Build
npm run build

# Preview
npm run preview
```

### Backend (Railway/Render)
```bash
# Set environment variables
DB_HOST=...
DB_PASSWORD=...

# Start server
npm start
```

### Database (Supabase/Neon)
- Upload schema.sql
- Run migrations
- Configure connection string

---

## 🔐 Environment Variables

```env
# Backend Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nardiha_db
DB_USER=nardiha_admin
DB_PASSWORD=your_password

# Frontend
VITE_API_URL=http://localhost:3000/api

# Optional Services
STRIPE_SECRET_KEY=sk_test_...
EMAIL_API_KEY=...
```

See `.env.example` for complete list.

---

## 📄 License

Proprietary - Nardiha Genesis Realms © 2024

---

## 🤝 Contributing

This is a private project. Contact the team for contribution guidelines.

---

## 📞 Support

For questions and support:
- Documentation: See `/docs` folder
- Backend Issues: See `/backend/README.md`
- Database Issues: See `/database/README.md`

---

## ✨ Credits

**Designed and developed for Nardiha Genesis Realms**

- Product: Nari - The Mystical Dragon Guardian
- Token: NDH (Nardiha Token)
- Platform: Nardiha Genesis Realms E-Commerce

---

## 🎯 Current Status

| Component | Status | Notes |
|-----------|--------|-------|
| Frontend | ✅ Complete | All pages functional |
| Backend | ✅ Complete | Repository pattern implemented |
| Database | ✅ Ready | Schema ready, in-memory active |
| API | ✅ Defined | Endpoints documented |
| Express Server | ⏸️ Optional | Template ready |
| PostgreSQL | ⏸️ Optional | Migration scripts ready |
| Deployment | 📋 Planned | Ready for deployment |

---

## 🎉 Getting Started (3 Steps)

1. **Install & Run**
   ```bash
   npm install
   npm run dev
   ```

2. **Explore**
   - Visit `http://localhost:5173`
   - Try login with `demo@nardiha.com`
   - Navigate through the platform

3. **When Ready to Deploy**
   - Activate Express.js server
   - Connect PostgreSQL
   - Deploy to production

---

**Built with ❤️ for the Nardiha community** 🐉✨
