#!/usr/bin/env bash
# Build แล้ว push โฟลเดอร์ dist/ ขึ้น branch gh-pages
# ใช้ credential helper ของ repo นี้ (git config --local credential.helper)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
npm run build
REMOTE="$(git config --get remote.origin.url)"
HELPER="$(git config --local --get credential.helper || true)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp -r dist/. "$TMP/"
touch "$TMP/.nojekyll"
cd "$TMP"
git init -q
git checkout -q -b gh-pages
[ -n "$HELPER" ] && git config credential.helper "$HELPER"
git config user.name "$(git -C "$ROOT" config user.name)"
git config user.email "$(git -C "$ROOT" config user.email)"
git add -A
git commit -q -m "Deploy $(git -C "$ROOT" rev-parse --short HEAD)"
git push -f "$REMOTE" gh-pages
