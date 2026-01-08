# 🏗️ Arquitectura de Base de Datos - Nardiha Platform

## ✅ REORGANIZACIÓN COMPLETADA

La base de datos y toda la lógica backend ha sido **correctamente organizada** siguiendo las **mejores prácticas de la industria**.

---

## 📐 Arquitectura Correcta: Frontend/Backend Separado

```
┌────────────────────────────────────────────────────────────┐
│                     FRONTEND (/src)                        │
│  - React Components                                        │
│  - UI/UX Logic                                             │
│  - State Management                                        │
│  ✅ Hace llamadas HTTP al backend                          │
│  ❌ NO accede directamente a la base de datos              │
│  ❌ NO tiene repositories ni lógica de negocio             │
└──────────────────────┬─────────────────────────────────────┘
                       │
                       │ HTTP Requests
                       │ fetch('http://localhost:3000/api/...')
                       │
                       ▼
┌────────────────────────────────────────────────────────────┐
│                    BACKEND (/backend)                      │
│  ✅ Config                  - database.ts                  │
│  ✅ Models                  - types.ts                     │
│  ✅ Repositories            - UserRepository, etc.         │
│  ✅ Controllers             - UserController, etc.         │
│  ✅ Routes                  - API endpoints                │
│  ✅ Data                    - seed.ts                      │
└──────────────────────┬─────────────────────────────────────┘
                       │
                       │ SQL Queries
                       │
                       ▼
┌────────────────────────────────────────────────────────────┐
│                  DATABASE (/database)                      │
│  ✅ schema.sql              - PostgreSQL schema            │
│  ✅ seed.sql                - Initial data                 │
│  ✅ migrate.sql             - Migration script             │
│  ✅ README.md               - Documentation                │
└────────────────────────────────────────────────────────────┘
```

---

## 📁 Estructura de Archivos CORRECTA

### ✅ BACKEND (Donde debe estar todo)

```
/backend/
├── config/
│   └── database.ts              # ✅ Config DB con DB_ENABLED toggle
├── models/
│   └── types.ts                 # ✅ TypeScript types & DTOs
├── data/
│   └── seed.ts                  # ✅ Seed data en memoria
├── repositories/
│   ├── BaseRepository.ts        # ✅ Repository pattern
│   ├── UserRepository.ts        # ✅ User CRUD
│   ├── OrderRepository.ts       # ✅ Order CRUD
│   ├── AddressRepository.ts     # ✅ Address CRUD
│   ├── CartRepository.ts        # ✅ Cart CRUD
│   ├── WaitlistRepository.ts    # ✅ Waitlist CRUD
│   └── index.ts                 # ✅ Exports
├── controllers/
│   ├── UserController.ts        # ✅ HTTP handlers
│   ├── OrderController.ts       # ✅ HTTP handlers
│   └── CartController.ts        # ✅ HTTP handlers
├── routes/
│   └── api.ts                   # ✅ API endpoint definitions
├── server-example.ts            # ✅ Express.js server template
└── README.md                    # ✅ Backend documentation
```

### ✅ DATABASE (SQL Scripts)

```
/database/
├── schema.sql                   # ✅ PostgreSQL complete schema
├── seed.sql                     # ✅ Initial seed data
├── migrate.sql                  # ✅ Migration & reset script
└── README.md                    # ✅ Database documentation
```

### ✅ FRONTEND (Solo UI)

```
/src/
├── components/                  # ✅ React components (UI only)
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   └── ... (UI components)
└── ... (NO repositories, NO database logic)
```

### ❌ ELIMINADO del Frontend

```
❌ /src/config/database.ts       → Movido a /backend/config/
❌ /src/models/types.ts          → Movido a /backend/models/
❌ /src/data/seed.ts             → Movido a /backend/data/
❌ /src/repositories/*           → Movido a /backend/repositories/
❌ /src/services/DatabaseService → Eliminado (lógica backend)
❌ /src/components/DatabaseStatus → Eliminado (innecesario)
```

---

## 🎯 Cómo Funciona AHORA (Modo Correcto)

### Opción 1: In-Memory (Actual - Sin servidor)

Perfecto para desarrollo rápido:

```typescript
// Backend funciona en memoria
// /backend/repositories/UserRepository.ts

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

**Frontend accede directamente (temporal):**
```typescript
// Temporalmente, mientras no hay servidor Express
import { UserRepository } from '../../backend/repositories';

const user = await UserRepository.findByEmail('demo@nardiha.com');
```

### Opción 2: Express.js Server (Recomendado)

Arquitectura profesional con servidor separado:

```typescript
// Backend servidor Express.js
// /backend/server.ts

import express from 'express';
import { UserController } from './controllers/UserController';

const app = express();

app.get('/api/users/:id', async (req, res) => {
  const result = await UserController.getById(req.params.id);
  res.json(result);
});

app.listen(3000);
```

**Frontend hace llamadas HTTP:**
```typescript
// Frontend React
const response = await fetch('http://localhost:3000/api/users/123');
const data = await response.json();

if (data.success) {
  setUser(data.data);
}
```

### Opción 3: Express + PostgreSQL (Producción)

Todo conectado y persistente:

```typescript
// Backend con PostgreSQL
// /backend/config/database.ts

export const DB_CONFIG = {
  ENABLED: true, // ✅ PostgreSQL activado
  PG: {
    host: 'localhost',
    port: 5432,
    database: 'nardiha_db',
    // ...
  }
};
```

---

## 🚀 Migración por Fases

### FASE 1: ✅ COMPLETADA - Reorganización

- [x] Mover config, models, repositories al backend
- [x] Crear controllers para HTTP handlers
- [x] Crear API routes documentation
- [x] Eliminar archivos incorrectos del frontend
- [x] Actualizar documentación

### FASE 2: ⏸️ OPCIONAL - Express.js Server

```bash
# Instalar dependencias
npm install express cors
npm install -D @types/express @types/cors tsx

# Crear servidor
cp backend/server-example.ts backend/server.ts
# Descomentar código en server.ts

# Ejecutar
tsx backend/server.ts
```

### FASE 3: ⏸️ OPCIONAL - PostgreSQL

```bash
# Instalar PostgreSQL
brew install postgresql@15

# Crear database
createdb nardiha_db

# Ejecutar schema
psql -U postgres -d nardiha_db -f database/migrate.sql

# Configurar .env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nardiha_db

# Activar en config
# /backend/config/database.ts
DB_ENABLED = true
```

---

## 📊 Comparación: Antes vs Ahora

### ❌ ANTES (Incorrecto)

```
/src/
├── config/database.ts          ❌ Config DB en frontend
├── models/types.ts             ❌ Models en frontend
├── repositories/               ❌ Repositories en frontend
│   ├── UserRepository.ts       ❌ Lógica DB en frontend
│   └── OrderRepository.ts      ❌ Acceso directo a DB
└── components/                 ❌ UI mezclada con lógica DB
```

**Problemas:**
- ❌ Frontend accede directamente a la DB (NUNCA hacer esto)
- ❌ Lógica de negocio en el frontend
- ❌ No hay separación de responsabilidades
- ❌ Imposible escalar
- ❌ Problemas de seguridad

### ✅ AHORA (Correcto)

```
/backend/
├── config/database.ts          ✅ Config DB en backend
├── models/types.ts             ✅ Models en backend
├── repositories/               ✅ Repositories en backend
│   ├── UserRepository.ts       ✅ Lógica DB aislada
│   └── OrderRepository.ts      ✅ Acceso controlado
└── controllers/                ✅ HTTP handlers

/src/
└── components/                 ✅ Solo UI, hace fetch al backend
```

**Ventajas:**
- ✅ Separación frontend/backend clara
- ✅ Frontend hace HTTP requests
- ✅ Backend maneja toda la lógica
- ✅ Fácil de escalar
- ✅ Seguro y profesional

---

## 🎓 Mejores Prácticas Seguidas

### ✅ 1. Separation of Concerns

- **Frontend**: UI, UX, Estado visual
- **Backend**: Lógica de negocio, DB, Validación
- **Database**: Persistencia de datos

### ✅ 2. API-First Architecture

- Frontend consume API REST
- Backend expone endpoints HTTP
- Comunicación mediante JSON

### ✅ 3. Repository Pattern

- Abstracción de acceso a datos
- Fácil cambio entre in-memory y PostgreSQL
- Testeable y mantenible

### ✅ 4. Layered Architecture

```
Controllers  →  HTTP handling
     ↓
Services     →  Business logic (future)
     ↓
Repositories →  Data access
     ↓
Database     →  Persistence
```

### ✅ 5. Environment Configuration

- `.env` para configuración
- Variables separadas backend/frontend
- Toggle fácil (DB_ENABLED)

---

## 📚 Documentación Adicional

- **Backend**: `/backend/README.md`
- **Database**: `/database/README.md`
- **General**: `/DATABASE_SUMMARY.md`
- **TODO**: `/DATABASE_TODO.md`

---

## ✨ Resumen Final

### Lo que TIENES ahora:

✅ **Arquitectura profesional** - Frontend/Backend separado  
✅ **Backend completo** - Config, Models, Repositories, Controllers  
✅ **Database schema** - PostgreSQL listo  
✅ **In-memory mode** - Funciona HOY sin setup  
✅ **Express.js template** - Listo para activar  
✅ **PostgreSQL ready** - Activar cuando quieras  
✅ **Buenas prácticas** - Siguiendo estándares de la industria  

### Lo que puedes hacer:

🎨 **Ahora**: Desarrollar frontend, todo funciona en memoria  
🔧 **Después**: Activar Express.js cuando necesites servidor  
🗄️ **Cuando quieras**: Conectar PostgreSQL para persistencia  

---

**¡Felicidades! Tu arquitectura ahora sigue las mejores prácticas de desarrollo web profesional.** 🎉

---

**Creado con ❤️ para Nardiha Genesis Realms** 🐉✨
