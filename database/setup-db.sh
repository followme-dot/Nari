#!/bin/bash
# ============================================
# NARDIHA DATABASE SETUP SCRIPT
# ============================================
# Solo necesitas: DATABASE_URL en .env
# Ejecuta: ./setup-db.sh
# Resultado: DB lista con toda la estructura
# ============================================

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🐉 NARDIHA DATABASE SETUP"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${NC}"

# Get script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Load .env from root or database folder
if [ -f "$SCRIPT_DIR/../.env" ]; then
    source "$SCRIPT_DIR/../.env"
    echo -e "${GREEN}✓ Loaded .env from project root${NC}"
elif [ -f "$SCRIPT_DIR/.env" ]; then
    source "$SCRIPT_DIR/.env"
    echo -e "${GREEN}✓ Loaded .env from database folder${NC}"
fi

# Check DATABASE_URL
if [ -z "$DATABASE_URL" ]; then
    echo -e "${RED}✗ ERROR: DATABASE_URL not found${NC}"
    echo ""
    echo "Please set DATABASE_URL in your .env file:"
    echo "DATABASE_URL=postgresql://user:password@localhost:5432/nardiha_db"
    echo ""
    exit 1
fi

echo -e "${GREEN}✓ DATABASE_URL found${NC}"
echo ""

# Test connection
echo -e "${YELLOW}Testing database connection...${NC}"
if psql "$DATABASE_URL" -c "SELECT 1" > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Database connection successful${NC}"
else
    echo -e "${RED}✗ Cannot connect to database${NC}"
    echo ""
    echo "Make sure PostgreSQL is running and credentials are correct."
    echo "DATABASE_URL format: postgresql://user:password@host:port/database"
    echo ""
    exit 1
fi

echo ""

# Run migrations
echo -e "${YELLOW}Running migrations...${NC}"
for migration in "$SCRIPT_DIR/migrations"/*.sql; do
    if [ -f "$migration" ]; then
        migration_name=$(basename "$migration")

        # Check if already applied
        applied=$(psql "$DATABASE_URL" -t -c "SELECT COUNT(*) FROM _migrations WHERE name = '${migration_name%.sql}'" 2>/dev/null || echo "0")

        if [ "$applied" -gt 0 ] 2>/dev/null; then
            echo -e "  ${BLUE}⊘ Skipping $migration_name (already applied)${NC}"
        else
            echo -e "  ${YELLOW}→ Applying $migration_name...${NC}"
            psql "$DATABASE_URL" -f "$migration" > /dev/null
            echo -e "  ${GREEN}✓ Applied $migration_name${NC}"
        fi
    fi
done

echo ""

# Ask about seeds
read -p "Do you want to seed the database with demo data? (y/N): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}Running seeds...${NC}"
    for seed in "$SCRIPT_DIR/seeds"/*.sql; do
        if [ -f "$seed" ]; then
            seed_name=$(basename "$seed")
            echo -e "  ${YELLOW}→ Applying $seed_name...${NC}"
            psql "$DATABASE_URL" -f "$seed" > /dev/null
            echo -e "  ${GREEN}✓ Applied $seed_name${NC}"
        fi
    done
fi

echo ""
echo -e "${GREEN}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✓ DATABASE SETUP COMPLETE!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${NC}"

# Show table counts
echo -e "${BLUE}Tables created:${NC}"
psql "$DATABASE_URL" -t -c "
SELECT
    schemaname || '.' || tablename as table,
    n_live_tup as rows
FROM pg_stat_user_tables
WHERE schemaname = 'public'
ORDER BY tablename;
"

echo ""
echo -e "${GREEN}🚀 Your database is ready!${NC}"
echo ""
