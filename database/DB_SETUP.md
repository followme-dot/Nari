# NARDIHA DATABASE SETUP

## Configuracion Rapida (Un Solo Comando)

### Opcion 1: Con Prisma (Recomendado)

```bash
# 1. Configura DATABASE_URL en .env
echo "DATABASE_URL=postgresql://user:password@localhost:5432/nardiha_db" > .env

# 2. Ejecuta setup
cd database
npm install
npm run setup
```

### Opcion 2: Con SQL Directo

```bash
# Windows (PowerShell)
cd database
.\setup-db.ps1

# Linux/Mac
cd database
chmod +x setup-db.sh
./setup-db.sh
```

### Opcion 3: Node.js Script

```bash
cd database
npm install
node scripts/run-migrations.js --seed
```

---

## Variables de Entorno

Crea un archivo `.env` en la raiz del proyecto:

```env
# Minimo requerido
DATABASE_URL=postgresql://user:password@localhost:5432/nardiha_db

# Opcional (valores por defecto)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nardiha_db
DB_USER=nardiha_admin
DB_PASSWORD=your_secure_password
```

### Formato DATABASE_URL

```
postgresql://[USER]:[PASSWORD]@[HOST]:[PORT]/[DATABASE]?schema=public
```

**Ejemplos:**

```bash
# Local
DATABASE_URL=postgresql://postgres:password@localhost:5432/nardiha_db

# Docker
DATABASE_URL=postgresql://postgres:password@db:5432/nardiha_db

# Supabase
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres

# Neon
DATABASE_URL=postgresql://[USER]:[PASSWORD]@[HOST].neon.tech/neondb?sslmode=require

# Railway
DATABASE_URL=${{Postgres.DATABASE_URL}}
```

---

## Estructura de Base de Datos

### Diagrama de Tablas

```
┌─────────────────────────────────────────────────────────────────────┐
│                         NARDIHA DATABASE                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────┐     ┌──────────────────┐     ┌─────────────────┐  │
│  │   users     │────▶│  user_profiles   │     │    waitlist     │  │
│  │             │     └──────────────────┘     └─────────────────┘  │
│  │  - id (PK)  │                                                    │
│  │  - email    │     ┌──────────────────┐                          │
│  │  - password │────▶│    sessions      │                          │
│  │  - ...      │     └──────────────────┘                          │
│  └──────┬──────┘                                                    │
│         │                                                           │
│         │         ┌──────────────────┐                              │
│         ├────────▶│    addresses     │                              │
│         │         └────────┬─────────┘                              │
│         │                  │                                        │
│         │         ┌────────▼─────────┐     ┌─────────────────┐     │
│         ├────────▶│     orders       │────▶│   order_items   │     │
│         │         └────────┬─────────┘     └─────────────────┘     │
│         │                  │                                        │
│         │         ┌────────▼─────────┐                              │
│         ├────────▶│    payments      │                              │
│         │         └──────────────────┘                              │
│         │                                                           │
│         │         ┌──────────────────┐                              │
│         ├────────▶│   cart_items     │                              │
│         │         └──────────────────┘                              │
│         │                                                           │
│         │         ┌──────────────────┐     ┌─────────────────┐     │
│         └────────▶│   nari_devices   │     │    products     │     │
│                   └──────────────────┘     └─────────────────┘     │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Tablas y Relaciones

| Tabla | Descripcion | Relaciones |
|-------|-------------|------------|
| `users` | Cuentas de usuario | → profiles, addresses, orders, payments, cart, sessions, devices |
| `user_profiles` | Perfil extendido | ← users (1:1) |
| `sessions` | Sesiones JWT | ← users (1:N) |
| `addresses` | Direcciones envio/facturacion | ← users (1:N), → orders |
| `orders` | Pedidos | ← users, addresses → order_items, payments |
| `order_items` | Items de pedido | ← orders (1:N) |
| `payments` | Transacciones | ← orders, users |
| `cart_items` | Carrito de compras | ← users (1:N) |
| `products` | Catalogo de productos | Standalone |
| `waitlist` | Lista de espera | Standalone |
| `nari_devices` | Dispositivos IoT | ← users (opcional) |

### Tipos de Datos para Fintech

```sql
-- Dinero (fiat): DECIMAL(10, 2)
total_amount DECIMAL(10, 2) NOT NULL  -- Ej: 299.99

-- Crypto: DECIMAL(18, 8) para precision
crypto_amount DECIMAL(18, 8)  -- Ej: 0.00234567

-- NUNCA usar FLOAT para dinero
-- FLOAT causa errores de redondeo
```

---

## Comandos NPM

```bash
# Desde /database

# Migrar (produccion)
npm run db:migrate

# Migrar (desarrollo - crea migration files)
npm run db:migrate:dev

# Resetear DB (elimina todo y re-migra)
npm run db:migrate:reset

# Seed (datos iniciales)
npm run db:seed

# Setup completo (migrate + seed)
npm run setup

# Abrir Prisma Studio (GUI)
npm run db:studio

# Generar Prisma Client
npm run db:generate

# Push schema sin migrations
npm run db:push
```

---

## Workflow de Migracion

### Desarrollo

```bash
# 1. Editar schema.prisma
# 2. Crear migration
npx prisma migrate dev --name add_feature_x

# 3. Prisma genera:
#    - migrations/[timestamp]_add_feature_x/migration.sql
#    - Actualiza Prisma Client
```

### Produccion

```bash
# Solo aplica migrations pendientes
npx prisma migrate deploy
```

### CI/CD Pipeline

```yaml
# GitHub Actions example
- name: Run migrations
  env:
    DATABASE_URL: ${{ secrets.DATABASE_URL }}
  run: |
    cd database
    npm ci
    npx prisma migrate deploy
```

---

## Verificar Setup

```bash
# Conectar y verificar tablas
psql $DATABASE_URL -c "\dt"

# O con Prisma Studio
npx prisma studio
```

**Tablas esperadas:**

```
 Schema |      Name      | Type
--------+----------------+-------
 public | _migrations    | table
 public | addresses      | table
 public | cart_items     | table
 public | nari_devices   | table
 public | order_items    | table
 public | orders         | table
 public | payments       | table
 public | products       | table
 public | sessions       | table
 public | user_profiles  | table
 public | users          | table
 public | waitlist       | table
```

---

## Troubleshooting

### Error: Connection refused

```bash
# Verificar PostgreSQL esta corriendo
pg_isready -h localhost -p 5432

# Docker
docker ps | grep postgres
```

### Error: Database does not exist

```bash
# Crear database manualmente
createdb nardiha_db

# O con psql
psql -U postgres -c "CREATE DATABASE nardiha_db"
```

### Error: Permission denied

```bash
# Verificar usuario tiene permisos
psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE nardiha_db TO your_user"
```

### Reset completo

```bash
# Eliminar todo y empezar de cero
npx prisma migrate reset --force
```

---

## Usuario Demo

Despues del seed, puedes usar:

```
Email: demo@nardiha.com
Password: NardihaDemo123!
```

---

## Archivos Generados

```
/database
├── prisma/
│   └── schema.prisma      # Schema Prisma (fuente de verdad)
├── migrations/
│   └── 001_initial_schema.sql  # SQL migration
├── seeds/
│   ├── 001_initial_data.sql    # SQL seed
│   └── prisma-seed.js          # Prisma seed
├── scripts/
│   └── run-migrations.js       # Node.js migration runner
├── setup-db.sh               # Setup script (Linux/Mac)
├── setup-db.ps1              # Setup script (Windows)
├── package.json              # NPM scripts
└── DB_SETUP.md              # Este archivo
```

---

**Resultado:** Ejecutando `npm run setup` la base de datos queda lista con:
- 12 tablas creadas
- Indices optimizados
- Triggers para updated_at
- Views para analytics
- Datos demo (opcional)
