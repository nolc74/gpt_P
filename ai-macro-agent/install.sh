#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
echo "AI 매크로 에이전트 설치를 시작합니다."
node "$ROOT/install.mjs"
echo "설치가 완료되었습니다. 다음 명령으로 실행하세요: bash run.sh"
