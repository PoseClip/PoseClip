#!/usr/bin/env bash
# Runs the migration and the server-rule checks on a throwaway local database.
# Needs a local PostgreSQL (psql on PATH, a superuser). Usage: supabase/tests/run.sh [dbname]
set -euo pipefail
cd "$(dirname "$0")/../.."
DB="${1:-poseclip_test}"
PSQL="${PSQL:-psql}"
$PSQL -qc "drop database if exists $DB" -c "create database $DB" postgres
cat supabase/tests/local-auth-stub.sql supabase/migrations/*.sql supabase/tests/rules.sql | $PSQL -q -v ON_ERROR_STOP=1 -d "$DB" 2>&1 | tee /dev/stderr | grep -q "FAIL" && { echo "server rules: FAIL"; exit 1; }
echo "server rules: ok"
