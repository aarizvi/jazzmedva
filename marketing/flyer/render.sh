#!/bin/bash
# Renders every piece to print-ready PDFs (trimmed + 0.125in bleed) and PNG previews.
# Usage: bash render.sh   (needs Google Chrome)
set -euo pipefail
cd "$(dirname "$0")"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE=$(mktemp -d)
trap 'rm -rf "$PROFILE"' EXIT
mkdir -p out

render() { # name width_px height_px (inches x 96)
  local name=$1 w=$2 h=$3 url="file://$PWD/$1.html"
  "$CH" --headless=new --user-data-dir="$PROFILE" --no-pdf-header-footer --virtual-time-budget=6000 \
    --print-to-pdf="$PWD/out/$name.pdf" "$url" 2>/dev/null
  "$CH" --headless=new --user-data-dir="$PROFILE" --no-pdf-header-footer --virtual-time-budget=6000 \
    --print-to-pdf="$PWD/out/$name-bleed.pdf" "$url?bleed" 2>/dev/null
  "$CH" --headless=new --user-data-dir="$PROFILE" --hide-scrollbars --virtual-time-budget=6000 \
    --force-device-scale-factor=2 --window-size="$w,$h" \
    --screenshot="$PWD/out/$name.png" "$url" 2>/dev/null
  echo "rendered $name"
}

render flyer 816 1056
render card-5x7 480 672
render card-4x6 384 576
