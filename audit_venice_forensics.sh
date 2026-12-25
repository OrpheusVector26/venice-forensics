#!/usr/bin/env bash
set -u; cd "$(dirname "$0")"
echo "node $(node -v) npm $(npm -v)"; git rev-parse HEAD 2>/dev/null || echo "no git head"
npx tsc --noEmit -p tsconfig.json && echo "tsc clean"
npm run build 2>&1 | tail -4
grep -rE "VITE_[A-Z_]*KEY|VENICE_API_KEY" dist/ && echo "LEAK" || echo "dist clean"
grep -rnE "fetch\(|XMLHttpRequest|WebSocket|sendBeacon|eval\(|innerHTML" src/ || echo "no network/eval in src"
npm audit 2>&1 | tail -5
