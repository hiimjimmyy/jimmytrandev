#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
FRONTEND_DIR="$ROOT_DIR/frontend"
BACKEND_DIR="$ROOT_DIR/backend"
VENV_PATH="$BACKEND_DIR/.venv"
PYTHON_BIN="${PYTHON_BIN:-python3}"
UV_BIN="$VENV_PATH/bin/uv"
export UV_CACHE_DIR="${UV_CACHE_DIR:-$BACKEND_DIR/.uv-cache}"

cleanup() {
  [[ -n "${FRONTEND_PID:-}" ]] && kill "$FRONTEND_PID" >/dev/null 2>&1 || true
  [[ -n "${WORKER_PID:-}" ]] && kill "$WORKER_PID" >/dev/null 2>&1 || true
}

trap cleanup EXIT INT TERM

require_cmd() {
  local cmd="$1"
  local hint="$2"
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "Missing required command: $cmd" >&2
    echo "$hint" >&2
    exit 1
  fi
}

check_node_version() {
  require_cmd node "Install Node.js 20.19+ (or 22.12+) via nvm, Volta, or the official installer."
  local version
  version="$(node -v | sed 's/^v//')"
  IFS='.' read -r major minor patch <<<"$version"
  major=${major:-0}
  minor=${minor:-0}
  patch=${patch:-0}

  local ok=false
  if (( major > 22 )); then
    ok=true
  elif (( major == 22 )); then
    if (( minor > 12 || (minor == 12 && patch >= 0) )); then ok=true; fi
  elif (( major == 20 )); then
    if (( minor > 19 || (minor == 19 && patch >= 0) )); then ok=true; fi
  fi

  if [[ "$ok" != true ]]; then
    cat <<EON >&2
Node.js $version detected. Vite 7 needs either Node 20.19+ (LTS) or 22.12+.\nInstall a newer runtime, e.g.:\n  nvm install 20.20.0 && nvm use 20.20.0
EON
    exit 1
  fi
}

ensure_frontend_env() {
  if [[ ! -f "$FRONTEND_DIR/.env" && -f "$FRONTEND_DIR/.env.example" ]]; then
    cp "$FRONTEND_DIR/.env.example" "$FRONTEND_DIR/.env"
    echo "Created frontend/.env from .env.example"
  fi
}

ensure_frontend_deps() {
  require_cmd npm "Install Node.js and npm first."
  if [[ ! -d "$FRONTEND_DIR/node_modules" ]]; then
    echo "Installing frontend dependencies..."
    (cd "$FRONTEND_DIR" && npm install)
  fi
}

ensure_virtualenv() {
  if [[ ! -d "$VENV_PATH" ]]; then
    require_cmd "$PYTHON_BIN" "Install Python 3.11+ to create the backend virtualenv."
    echo "Creating Python virtual environment at $VENV_PATH"
    "$PYTHON_BIN" -m venv "$VENV_PATH"
  fi
}

ensure_uv() {
  ensure_virtualenv
  if [[ ! -x "$UV_BIN" ]]; then
    echo "Installing uv inside $VENV_PATH"
    "$VENV_PATH/bin/python" -m pip install --upgrade pip uv
  fi
}

ensure_backend_deps() {
  ensure_uv
  mkdir -p "$UV_CACHE_DIR"
  echo "Syncing backend dependencies (uv sync)..."
  (cd "$BACKEND_DIR" && "$UV_BIN" sync)
}

start_worker() {
  echo "Starting Cloudflare Python Worker (pywrangler dev)..."
  (cd "$BACKEND_DIR" && "$UV_BIN" run pywrangler dev) &
  WORKER_PID=$!
}

start_frontend() {
  echo "Starting Vite dev server (npm run dev)..."
  (cd "$FRONTEND_DIR" && npm run dev -- --host) &
  FRONTEND_PID=$!
}

main() {
  check_node_version
  ensure_frontend_env
  ensure_frontend_deps
  ensure_backend_deps
  start_worker
  sleep 2
  start_frontend
  echo "\nDev servers running:\n  Frontend → http://localhost:4321\n  Worker   → http://localhost:8787/contact"
  echo "Press Ctrl+C to stop both."
  wait
}

main "$@"
