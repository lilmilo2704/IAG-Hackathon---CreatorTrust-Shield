#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cleanup() {
  kill 0 2>/dev/null || true
}
trap cleanup EXIT INT TERM

(
  cd "$ROOT/services/api"
  source .venv/bin/activate
  fastapi dev app/main.py --port 8000
) &

(
  cd "$ROOT/apps/web"
  npm run dev
) &

wait
