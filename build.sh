#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

rm -rf dist
for target in chromium firefox; do
  mkdir -p "dist/$target"
  cp -R shared/. "$target/." "dist/$target/"
done
find dist -name .DS_Store -delete
(cd dist/firefox && zip -qr ../teams-stickers-firefox.xpi .)
echo "built dist/chromium, dist/firefox, dist/teams-stickers-firefox.xpi"
