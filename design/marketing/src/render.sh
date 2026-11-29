#!/usr/bin/env bash
# Re-render the UNL marketing marketing images (2026-11-29, UNL#60) from the HTML in this folder.
# Needs Chrome and Python with Pillow; fonts load from Google Fonts, so stay online.
# Usage: bash render.sh            (all)   |   bash render.sh og-image   (one)
set -euo pipefail
cd "$(dirname "$0")"
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
OUT=".."
TMP="$(mktemp -d)"

render() { # name width height outfile
  local src="$1" w="$2" h="$3" out="$4"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --allow-file-access-from-files --virtual-time-budget=8000 \
    --window-size="$w,$h" --screenshot="$TMP/$src.png" "file:///$(cygpath -m "$PWD")/$src.html" >/dev/null 2>&1
  python - "$TMP/$src.png" "$OUT/$out" "$w" "$h" <<'PY'
import sys
from PIL import Image
src, out, w, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
im = Image.open(src).convert("RGB")
assert im.size == (w, h), im.size
if out.endswith(".jpg"):
    im.save(out, quality=90, optimize=True, progressive=True)
else:
    im.save(out, optimize=True)
print(out, im.size)
PY
}

want="${1:-all}"
[[ $want == all || $want == facebook-cover ]] && render facebook-cover 1640 624 facebook-cover-1640x624.jpg
[[ $want == all || $want == line-oa-cover ]]  && render line-oa-cover 1080 878 line-oa-cover-1080x878.jpg
[[ $want == all || $want == line-richmenu ]]  && render line-richmenu 2500 1686 line-richmenu-2500x1686.png
[[ $want == all || $want == og-image ]]       && render og-image 1200 630 og-image-1200x630.jpg
rm -rf "$TMP"
