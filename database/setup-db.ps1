# ============================================
# NARDIHA DATABASE SETUP SCRIPT (Windows)
# ============================================
# Solo necesitas: DATABASE_URL en .env
# Ejecuta: .\setup-db.ps1
# Resultado: DB lista con toda la estructura
# ============================================

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Blue
Write-Host "🐉 NARDIHA DATABASE SETUP" -ForegroundColor Blue
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Blue
Write-Host ""

# Get script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# Load .env
$envFile = $null
if (Test-Path "$ScriptDir/../.env") {
    $envFile = "$ScriptDir/../.env"
} elseif (Test-Path "$ScriptDir/.env") {
    $envFile = "$ScriptDir/.env"
}

if ($envFile) {
    Get-Content $envFile | ForEach-Object {
        if ($_ -match '^([^#][^=]+)=(.*)$') {
            $name = $matches[1].Trim()
            $value = $matches[2].Trim()
            [Environment]::SetEnvironmentVariable($name, $value, "Process")
        }
    }
    Write-Host "✓ Loaded .env" -ForegroundColor Green
}

# Check DATABASE_URL
$DATABASE_URL = $env:DATABASE_URL
if (-not $DATABASE_URL) {
    Write-Host "✗ ERROR: DATABASE_URL not found" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please set DATABASE_URL in your .env file:"
    Write-Host "DATABASE_URL=postgresql://user:password@localhost:5432/nardiha_db"
    Write-Host ""
    exit 1
}

Write-Host "✓ DATABASE_URL found" -ForegroundColor Green
Write-Host ""

# Check if psql is available
if (-not (Get-Command psql -ErrorAction SilentlyContinue)) {
    Write-Host "✗ psql not found in PATH" -ForegroundColor Red
    Write-Host ""
    Write-Host "Options:"
    Write-Host "1. Install PostgreSQL and add to PATH"
    Write-Host "2. Use npm run db:migrate (if Prisma is configured)"
    Write-Host ""
    exit 1
}

# Test connection
Write-Host "Testing database connection..." -ForegroundColor Yellow
try {
    $result = psql $DATABASE_URL -c "SELECT 1" 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "Connection failed"
    }
    Write-Host "✓ Database connection successful" -ForegroundColor Green
} catch {
    Write-Host "✗ Cannot connect to database" -ForegroundColor Red
    Write-Host ""
    Write-Host "Make sure PostgreSQL is running and credentials are correct."
    Write-Host "DATABASE_URL format: postgresql://user:password@host:port/database"
    Write-Host ""
    exit 1
}

Write-Host ""

# Run migrations
Write-Host "Running migrations..." -ForegroundColor Yellow
$migrations = Get-ChildItem "$ScriptDir/migrations/*.sql" | Sort-Object Name

foreach ($migration in $migrations) {
    $migrationName = $migration.BaseName

    # Check if already applied (handle case where _migrations table doesn't exist yet)
    try {
        $applied = psql $DATABASE_URL -t -c "SELECT COUNT(*) FROM _migrations WHERE name = '$migrationName'" 2>$null
        $applied = [int]$applied.Trim()
    } catch {
        $applied = 0
    }

    if ($applied -gt 0) {
        Write-Host "  ⊘ Skipping $($migration.Name) (already applied)" -ForegroundColor Cyan
    } else {
        Write-Host "  → Applying $($migration.Name)..." -ForegroundColor Yellow
        psql $DATABASE_URL -f $migration.FullName | Out-Null
        if ($LASTEXITCODE -ne 0) {
            Write-Host "  ✗ Failed to apply $($migration.Name)" -ForegroundColor Red
            exit 1
        }
        Write-Host "  ✓ Applied $($migration.Name)" -ForegroundColor Green
    }
}

Write-Host ""

# Ask about seeds
$seedChoice = Read-Host "Do you want to seed the database with demo data? (y/N)"

if ($seedChoice -match '^[Yy]') {
    Write-Host "Running seeds..." -ForegroundColor Yellow
    $seeds = Get-ChildItem "$ScriptDir/seeds/*.sql" | Sort-Object Name

    foreach ($seed in $seeds) {
        Write-Host "  → Applying $($seed.Name)..." -ForegroundColor Yellow
        psql $DATABASE_URL -f $seed.FullName | Out-Null
        if ($LASTEXITCODE -ne 0) {
            Write-Host "  ✗ Failed to apply $($seed.Name)" -ForegroundColor Red
            exit 1
        }
        Write-Host "  ✓ Applied $($seed.Name)" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Green
Write-Host "✓ DATABASE SETUP COMPLETE!" -ForegroundColor Green
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Green
Write-Host ""

# Show table counts
Write-Host "Tables created:" -ForegroundColor Blue
psql $DATABASE_URL -t -c @"
SELECT
    tablename as table_name,
    n_live_tup as rows
FROM pg_stat_user_tables
WHERE schemaname = 'public'
ORDER BY tablename;
"@

Write-Host ""
Write-Host "🚀 Your database is ready!" -ForegroundColor Green
Write-Host ""
