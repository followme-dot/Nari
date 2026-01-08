#!/usr/bin/env node
/**
 * NARDIHA DATABASE MIGRATION RUNNER
 * ---------------------------------
 * Ejecuta migraciones SQL directamente sin Prisma
 * Uso: node scripts/run-migrations.js [--seed]
 */

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const DATABASE_URL = process.env.DATABASE_URL;
const SEED_FLAG = process.argv.includes('--seed');

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(color, message) {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function main() {
  console.log('');
  log('blue', '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  log('blue', '🐉 NARDIHA DATABASE MIGRATION RUNNER');
  log('blue', '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('');

  if (!DATABASE_URL) {
    log('red', '✗ ERROR: DATABASE_URL not found in environment');
    console.log('');
    console.log('Set DATABASE_URL in your .env file:');
    console.log('DATABASE_URL=postgresql://user:password@localhost:5432/nardiha_db');
    process.exit(1);
  }

  log('green', '✓ DATABASE_URL found');
  console.log('');

  const client = new Client({ connectionString: DATABASE_URL });

  try {
    // Connect
    log('yellow', 'Connecting to database...');
    await client.connect();
    log('green', '✓ Connected successfully');
    console.log('');

    // Run migrations
    log('yellow', 'Running migrations...');
    const migrationsDir = path.join(__dirname, '../migrations');
    const migrationFiles = fs.readdirSync(migrationsDir)
      .filter(f => f.endsWith('.sql'))
      .sort();

    for (const file of migrationFiles) {
      const migrationName = path.basename(file, '.sql');

      // Check if already applied
      let applied = false;
      try {
        const result = await client.query(
          'SELECT COUNT(*) FROM _migrations WHERE name = $1',
          [migrationName]
        );
        applied = parseInt(result.rows[0].count) > 0;
      } catch (e) {
        // Table doesn't exist yet, that's fine
      }

      if (applied) {
        log('cyan', `  ⊘ Skipping ${file} (already applied)`);
      } else {
        log('yellow', `  → Applying ${file}...`);
        const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
        await client.query(sql);
        log('green', `  ✓ Applied ${file}`);
      }
    }

    console.log('');

    // Run seeds if flag is set
    if (SEED_FLAG) {
      log('yellow', 'Running seeds...');
      const seedsDir = path.join(__dirname, '../seeds');
      const seedFiles = fs.readdirSync(seedsDir)
        .filter(f => f.endsWith('.sql'))
        .sort();

      for (const file of seedFiles) {
        log('yellow', `  → Applying ${file}...`);
        const sql = fs.readFileSync(path.join(seedsDir, file), 'utf8');
        await client.query(sql);
        log('green', `  ✓ Applied ${file}`);
      }

      console.log('');
    }

    // Show summary
    log('green', '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    log('green', '✓ DATABASE SETUP COMPLETE!');
    log('green', '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');

    // Show table counts
    log('blue', 'Tables created:');
    const tables = await client.query(`
      SELECT tablename, n_live_tup as rows
      FROM pg_stat_user_tables
      WHERE schemaname = 'public'
      ORDER BY tablename
    `);

    for (const row of tables.rows) {
      console.log(`  ${row.tablename}: ${row.rows} rows`);
    }

    console.log('');
    log('green', '🚀 Your database is ready!');
    console.log('');

  } catch (error) {
    log('red', `✗ Error: ${error.message}`);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();
