#!/bin/sh
# Sync the Dart core first, then publish production.
set -e
backend=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
cd "$backend"

core_files="src/game/core/backgammon_core.js src/game/core/backgammon_core.js.map src/game/core/backgammon_core.js.deps src/game/core/core-meta.json"

sh scripts/sync-core.sh

git checkout dev
git pull
# Pull can restore the remote core; compile again from the local Dart core.
sh scripts/sync-core.sh

if ! git diff --quiet -- $core_files || ! git diff --cached --quiet -- $core_files; then
  git add $core_files
  git commit -m "Sync the vendored backgammon core." -- $core_files
  git push origin dev
fi

node -e "require('fs').copyFileSync('.env.production', '.env')"
git checkout production
git pull
git merge dev --no-edit
git push --no-verify
open https://github.com/parsadoc/backgammon-api/actions
git checkout dev
node -e "require('fs').copyFileSync('.env.dev', '.env')"
