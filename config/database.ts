/**
 * BACKEND - Database Configuration
 * 
 * Controls PostgreSQL connection
 * Change DB_ENABLED to true to activate PostgreSQL
 */

export const DB_CONFIG = {
  // Toggle database: false = in-memory, true = PostgreSQL
  ENABLED: false, // Set to true when you have PostgreSQL server
  
  // PostgreSQL connection (ready but not active)
  PG: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'nardiha_db',
    user: process.env.DB_USER || 'nardiha_admin',
    password: process.env.DB_PASSWORD || '',
    ssl: process.env.DB_SSL === 'true',
    // Connection pool settings
    max: 20, // Maximum number of clients in the pool
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  }
};

/**
 * Database Status
 */
export function getDatabaseStatus() {
  return {
    mode: DB_CONFIG.ENABLED ? 'PostgreSQL' : 'In-Memory',
    connected: DB_CONFIG.ENABLED,
    ready: true,
  };
}

/**
 * When you're ready to use PostgreSQL:
 * 1. Set up PostgreSQL server
 * 2. Run /database/schema.sql to create tables
 * 3. Run /database/seed.sql to populate initial data
 * 4. Set DB_ENABLED = true in this file
 * 5. Add credentials to .env file:
 *    DB_HOST=localhost
 *    DB_PORT=5432
 *    DB_NAME=nardiha_db
 *    DB_USER=nardiha_admin
 *    DB_PASSWORD=your_secure_password
 */
