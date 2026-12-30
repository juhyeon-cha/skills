#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
node scripts/harness-manifest.mjs check
node tests/harness/skills-check.mjs
node tests/release-artifact-check.mjs

for check in tests/toolkit/*-check.sh; do
  if [[ "$check" == tests/toolkit/api-spec-viewer-check.sh ]]; then
    echo "제외 — $check (외부 샘플 저장소 다운로드 필요)"
    continue
  fi
  bash "$check"
done
echo "오프라인 개발 검사 통과"
