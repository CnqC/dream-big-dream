#!/usr/bin/env bash
# Chụp lại toàn bộ ảnh màn hình prototype. Yêu cầu: server đang chạy ở :5199
#   npx vite design/ux-v2 --port 5199
# Chạy: bash design/ux-v2/prototype/shoot.sh
set -u
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
BASE="http://localhost:5199/prototype/index.html#"
OUT="$(cd "$(dirname "$0")/.." && pwd)/screenshots"
mkdir -p "$OUT"
shot() { # name width height route
  local prof; prof="$(mktemp -d)"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$prof" \
    --window-size="$2,$3" --virtual-time-budget=4000 \
    --screenshot="$(cygpath -w "$OUT/$1.png" 2>/dev/null || echo "$OUT/$1.png")" "$BASE$4" >/dev/null 2>&1
  rm -rf "$prof"; echo "✓ $1"
}
# Desktop 1440x900
shot 01-today-code-light        1440 900 "/today?shift=code"
shot 02-today-read-light        1440 900 "/today?shift=read"
shot 03-today-code-dark         1440 900 "/today?shift=code&theme=dark"
shot 04-checkin-sheet           1440 900 "/today?shift=code&sheet=checkin&lv=3&cf=solid"
shot 05-task-drawer             1440 900 "/today?shift=code&sheet=task:B1-T01"
shot 06-reader-split            1440 900 "/today?sheet=reader:src-01"
shot 07-week-picker             1440 900 "/today?sheet=week"
shot 08-budget                  1440 900 "/today?sheet=budget"
shot 09-reflect-weekend         1440 900 "/today?shift=code&weekend=1"
shot 10-reflect-sheet           1440 900 "/today?sheet=reflect"
shot 11-journey-list            1440 900 "/journey"
shot 12-journey-graph           1440 900 "/journey?view=graph"
shot 13-library-sources         1440 900 "/library"
shot 14-library-skills          1440 900 "/library?tab=skills"
shot 15-library-jobs            1440 900 "/library?tab=jobs"
shot 16-tool-idea               1440 900 "/today?sheet=idea"
shot 17-tool-bug-over           1440 900 "/today?sheet=bug&over=1"
shot 18-tool-sync               1440 900 "/today?sheet=sync"
shot 19-add-source              1440 900 "/library?sheet=add"
# Tỷ lệ khác
shot w01-today-2400x1080        2400 1080 "/today?shift=code"
shot w02-today-1440x1080        1440 1080 "/today?shift=read"
# Mobile 390x844 qua khung iframe (Chrome headless Windows có bề rộng cửa sổ tối thiểu ~500px)
FRAME="http://localhost:5199/prototype/frame.html?w=390&h=844#"
mshot() { BASE_SAVE="$BASE"; BASE="$FRAME"; shot "$@"; BASE="$BASE_SAVE"; }
mshot m01-today-code            390 844  "/today?shift=code"
mshot m02-today-read-dark       390 844  "/today?shift=read&theme=dark"
mshot m03-checkin               390 844  "/today?sheet=checkin&lv=2&cf=needs_review"
mshot m04-reader-guide          390 844  "/today?sheet=reader:src-01"
mshot m05-journey               390 844  "/journey"
mshot m06-library               390 844  "/library"
mshot m07-task-drawer           390 844  "/today?shift=code&sheet=task:B1-T01"
