#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
RUNTIME="$ROOT/runtime"
if [ ! -d "$RUNTIME/node_modules" ]; then
  echo "먼저 설치를 진행합니다."
  node "$ROOT/install.mjs"
fi
cd "$RUNTIME"
echo "AI 매크로 에이전트를 실행합니다."
echo "브라우저에서 http://127.0.0.1:4318 을 여세요."
npm run dev
