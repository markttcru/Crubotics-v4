#!/usr/bin/env bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"
if [ ! -f ".env" ]; then
  cp deployment/.env.example .env
  RAND=$(python - <<'PY'
import secrets; print(secrets.token_hex(24))
PY
)
  if command -v sed >/dev/null 2>&1; then
    sed -i.bak "s|JWT_SECRET=.*|JWT_SECRET=${RAND}|" .env || true
  fi
fi
docker compose -f deployment/docker-compose.yml up --build
