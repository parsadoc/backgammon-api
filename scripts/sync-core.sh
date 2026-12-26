#!/bin/sh
# Compiles the shared Dart rules into the JS file the server runs.
# Production never runs Dart; this happens before nest build.
set -e
backend=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
if [ -n "$BACKGAMMON_ROOT" ]; then
  root=$BACKGAMMON_ROOT
else
  root=$(CDPATH= cd -- "$backend/../backgammon" 2>/dev/null && pwd || true)
fi
entry="$root/packages/backgammon_core/bin/server_main.dart"
out="$backend/src/game/core"

if [ ! -f "$entry" ]; then
  if [ -z "$BACKGAMMON_ROOT" ] && [ -f "$out/backgammon_core.js" ]; then
    echo "backgammon core source not found; keeping the vendored core"
    exit 0
  fi
  echo "backgammon core source not found at $entry" >&2
  exit 1
fi

if ! command -v dart >/dev/null 2>&1; then
  echo "dart is required to compile the core" >&2
  exit 1
fi

mkdir -p "$out"
(cd "$root/packages/backgammon_core" && dart pub get >/dev/null)
dart compile js -O2 -o "$out/backgammon_core.js" "$entry"

if command -v shasum >/dev/null 2>&1; then
  hash=$(shasum -a 256 "$out/backgammon_core.js" | awk '{print $1}')
else
  hash=$(sha256sum "$out/backgammon_core.js" | awk '{print $1}')
fi
printf '{\n  "sha256": "%s"\n}\n' "$hash" > "$out/core-meta.json"
echo "vendored $hash"
