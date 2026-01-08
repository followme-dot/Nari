# 🗄️ Nardiha Backend - Database & API

This is the **backend** directory containing all server-side logic, database operations, and API endpoints.

---

## 📁 Estructura del Backend

```
/backend/
├── config/
│   └── database.ts           # Database configuration (DB_ENABLED toggle)
├── models/
│   └── types.ts              # TypeScript types & DTOs
├── data/
│   └── seed.ts               # Seed data for development
├── repositories/
│   ├── BaseRepository.ts     # Repository pattern base
│   ├── UserRepository.ts     # User CRUD operations
│   ├── OrderRepository.ts    # Order management
│   ├── AddressRepository.ts  # Address management
│   ├── CartRepository.ts     # Shopping cart
│   ├── WaitlistRepository.ts # Waitlist management
│   └── index.ts              # Repository exports
├── controllers/
│   ├── UserController.ts     # User HTTP handlers
│   ├── OrderController.ts    # Order HTTP handlers
│   └── CartController.ts     # Cart HTTP handlers
├── routes/
│   └── api.ts                # API route definitions
├── api/                      # Existing API mocks
│   ├── marketData.ts
│   ├── nariDevice.ts
│   ├── orders.ts
│   ├── payment.ts
│   └── products.ts
├── server-example.ts         # Express.js server example
└── README.md                 # This file
```

---

## 🎯 Arquitectura Backend/Frontend Separada

### ✅ BUENAS PRÁCTICAS

```
┌─────────────────────────────────────────────────────┐
│                    FRONTEND                          │
│  (React, Vite, UI Components)                       │
│                                                      │
│  ✅ Hace llamadas HTTP a la API                     │
│  ✅ Maneja estado de UI                             │
│  ✅ NO accede directamente a la DB                  │
│  ✅ NO tiene lógica de negocio                      │
└──────────────────┬──────────────────────────────────┘
                   │ HTTP Requests
                   │ (fetch/axios)
                   ▼
┌─────────────────────────────────────────────────────┐
│                    BACKEND                           │
│  (Node.js, Express, Database)                       │
│                                                      │
│  ✅ Maneja toda la lógica de negocio                │
│  ✅ Conecta con la base de datos                    │
│  ✅ Valida y sanitiza datos                         │
│  ✅ Gestiona autenticación y seguridad              │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│                  DATABASE                            │
│  (PostgreSQL / In-Memory)                           │
└─────────────────────────────────────────────────────┘
```

---

## 🚀 Estado Actual

### ✅ COMPLETADO

1. **Config & Models**
   - ✅ Database configuration con toggle (DB_ENABLED)
   - ✅ TypeScript types completos
   - ✅ Seed data para desarrollo

2. **Repository Pattern**
   - ✅ BaseRepository con in-memory storage
   - ✅ UserRepository
   - ✅ OrderRepository
   - ✅ AddressRepository
   - ✅ CartRepository
   - ✅ WaitlistRepository

3. **Controllers**
   - ✅ UserController - Maneja requests de usuarios
   - ✅ OrderController - Maneja requests de órdenes
   - ✅ CartController - Maneja requests de carrito

4. **API Routes**
   - ✅ Definición de endpoints
   - ✅ Documentación de rutas

5. **Database SQL**
   - ✅ Schema completo PostgreSQL (`/database/schema.sql`)
   - ✅ Seed data SQL (`/database/seed.sql`)
   - ✅ Migration script (`/database/migrate.sql`)

### ⏸️ PENDIENTE (Cuando estés listo)

- [ ] Configurar servidor Express.js
- [ ] Implementar PostgreSQL connection
- [ ] Añadir middleware de autenticación
- [ ] Implementar validación de datos
- [ ] Configurar CORS correctamente

---

## 💻 Cómo Funciona Ahora

### Modo In-Memory (Actual)

Todo funciona en memoria sin necesidad de servidor backend separado:

```typescript
// backend/repositories/UserRepository.ts
import { seedUsers } from '../data/seed';

class UserRepositoryImpl extends InMemoryStore<User> {
  constructor() {
    super(seedUsers); // Datos en memoria
  }
  
  async findByEmail(email: string) {
    return this.findOneBy(user => user.email === email);
  }
}
```

**Ventajas:**
- ✅ Funciona inmediatamente
- ✅ No requiere setup
- ✅ Perfecto para desarrollo
- ✅ Testing rápido

**Limitaciones:**
- ⚠️ Datos se pierden al recargar
- ⚠️ No persiste entre sesiones

---

## 🗄️ Activar PostgreSQL

### Paso 1: Instalar PostgreSQL

```bash
# macOS
brew install postgresql@15
brew services start postgresql@15

# Ubuntu/Debian
sudo apt-get install postgresql
sudo service postgresql start

# Windows
# Descargar de: https://www.postgresql.org/download/windows/
```

### Paso 2: Crear Database

```bash
createdb nardiha_db
psql -c "CREATE USER nardiha_admin WITH PASSWORD 'your_password';"
psql -c "GRANT ALL PRIVILEGES ON DATABASE nardiha_db TO nardiha_admin;"
```

### Paso 3: Ejecutar Schema

```bash
psql -U nardiha_admin -d nardiha_db -f database/migrate.sql
```

### Paso 4: Configurar .env

```bash
cp .env.example .env
```

Editar `.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nardiha_db
DB_USER=nardiha_admin
DB_PASSWORD=your_secure_password
DB_SSL=false
```

### Paso 5: Activar en Config

Editar `/backend/config/database.ts`:
```typescript
export const DB_CONFIG = {
  ENABLED: true, // ⚠️ Cambiar de false a true
  // ...
};
```

### Paso 6: Implementar PostgreSQL Repository

Instalar dependencia:
```bash
npm install pg @types/pg
```

Actualizar `/backend/repositories/BaseRepository.ts` con implementación real de PostgreSQL (ver comentarios en el archivo).

---

## 🔌 Crear Servidor Express.js (Recomendado)

### Paso 1: Instalar Dependencias

```bash
npm install express cors
npm install -D @types/express @types/cors tsx
```

### Paso 2: Crear Server

Copiar `/backend/server-example.ts` a `/backend/server.ts` y descomentar el código.

### Paso 3: Ejecutar Backend

```bash
# Desarrollo
npm run backend

# O manualmente
tsx backend/server.ts
```

El servidor correrá en: `http://localhost:3000`

### Paso 4: Frontend llama al Backend

```typescript
// En tus componentes React
const response = await fetch('http://localhost:3000/api/users');
const data = await response.json();

if (data.success) {
  console.log('Usuarios:', data.data);
}
```

---

## 📡 API Endpoints

### Users

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/users` | Obtener todos los usuarios |
| GET | `/api/users/:id` | Obtener usuario por ID |
| GET | `/api/users/email/:email` | Obtener usuario por email |
| POST | `/api/users` | Crear nuevo usuario |
| PATCH | `/api/users/:id` | Actualizar usuario |
| POST | `/api/users/:id/verify-email` | Verificar email |
| POST | `/api/users/:id/complete-onboarding` | Completar onboarding |
| DELETE | `/api/users/:id` | Eliminar usuario |

### Orders

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/orders` | Obtener todas las órdenes |
| GET | `/api/orders/:id` | Obtener orden por ID con items |
| GET | `/api/orders/user/:userId` | Obtener órdenes del usuario |
| GET | `/api/orders/number/:orderNumber` | Obtener orden por número |
| POST | `/api/orders` | Crear nueva orden |
| PATCH | `/api/orders/:id/status` | Actualizar estado de orden |
| PATCH | `/api/orders/:id/payment-status` | Actualizar estado de pago |
| POST | `/api/orders/:id/cancel` | Cancelar orden |
| GET | `/api/orders/stats/revenue` | Obtener revenue total |

### Cart

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/cart/:userId` | Obtener carrito del usuario |
| POST | `/api/cart/:userId/items` | Añadir item al carrito |
| PATCH | `/api/cart/items/:itemId/quantity` | Actualizar cantidad |
| DELETE | `/api/cart/items/:itemId` | Eliminar item |
| DELETE | `/api/cart/:userId` | Vaciar carrito |

---

## 🧪 Testing

### Test con Repositories (Sin servidor)

```typescript
import { UserRepository } from './backend/repositories';

// Test crear usuario
const user = await UserRepository.createUser({
  email: 'test@example.com',
  password: 'password123',
  full_name: 'Test User',
});

console.log('Usuario creado:', user);

// Test buscar usuario
const found = await UserRepository.findByEmail('test@example.com');
console.log('Usuario encontrado:', found);
```

### Test con API (Con servidor Express)

```bash
# Crear usuario
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "full_name": "Test User"
  }'

# Obtener usuarios
curl http://localhost:3000/api/users

# Obtener usuario por ID
curl http://localhost:3000/api/users/user-123
```

---

## 📊 Database Schema

Ver documentación completa en:
- `/database/README.md` - Documentación completa
- `/database/schema.sql` - Schema PostgreSQL
- `/database/seed.sql` - Datos iniciales
- `/database/migrate.sql` - Script de migración

### Tablas Principales

- **users** - Usuarios y autenticación
- **user_profiles** - Perfiles extendidos
- **orders** - Órdenes de compra
- **order_items** - Items de cada orden
- **addresses** - Direcciones de envío
- **payments** - Transacciones de pago
- **cart_items** - Carrito de compras
- **waitlist** - Lista de espera
- **sessions** - Sesiones de usuario

---

## 🔐 Seguridad

### TODO para Producción

1. **Hashing de Passwords**
   ```bash
   npm install bcrypt
   ```
   ```typescript
   import bcrypt from 'bcrypt';
   const hash = await bcrypt.hash(password, 10);
   ```

2. **JWT Authentication**
   ```bash
   npm install jsonwebtoken
   ```

3. **Validación de Datos**
   ```bash
   npm install zod
   ```

4. **Rate Limiting**
   ```bash
   npm install express-rate-limit
   ```

5. **CORS Correcto**
   ```typescript
   app.use(cors({
     origin: process.env.FRONTEND_URL,
     credentials: true,
   }));
   ```

---

## 📝 Próximos Pasos

### Inmediato (Sin cambios)
1. ✅ Seguir desarrollando frontend
2. ✅ Usar datos en memoria
3. ✅ Todo funciona perfectamente

### Cuando quieras servidor real
1. 🔧 Instalar Express.js
2. 🔧 Copiar server-example.ts a server.ts
3. 🔧 Descomentar código
4. 🔧 Ejecutar: `tsx backend/server.ts`
5. 🔧 Frontend llama a `http://localhost:3000/api`

### Cuando quieras PostgreSQL
1. 🗄️ Instalar PostgreSQL
2. 🗄️ Ejecutar migration scripts
3. 🗄️ Configurar .env
4. 🗄️ Activar DB_ENABLED=true
5. 🗄️ Implementar PostgreSQL repository

---

## 🎓 Recursos

- **Express.js**: https://expressjs.com/
- **PostgreSQL**: https://www.postgresql.org/
- **Repository Pattern**: Ya implementado en `/backend/repositories/`
- **TypeScript**: https://www.typescriptlang.org/

---

## ✨ Resumen

**Tienes un backend completo y profesional:**

- ✅ **Repository Pattern** - Abstracción de datos
- ✅ **Controllers** - Manejo de requests HTTP
- ✅ **Models & Types** - TypeScript completo
- ✅ **In-Memory Mode** - Funciona AHORA
- ✅ **PostgreSQL Ready** - Listo para activar
- ✅ **API Documentation** - Endpoints documentados
- ✅ **Seed Data** - Datos de prueba incluidos
- ✅ **Migration Scripts** - SQL listo
- ✅ **Buenas Prácticas** - Arquitectura profesional

**La magia:** Tu app funciona HOY en memoria, y cuando estés listo, activas PostgreSQL y Express sin cambiar el código frontend. 🚀

---

**Creado con ❤️ para Nardiha Genesis Realms** 🐉✨
