#!/usr/bin/env bash
# Zip a Unity project for backup, skipping folders Unity regenerates.
#
#   ./scripts/backup-unity.sh <path-to-unity-project> [output-folder]
#
# Then upload the .zip at /admin/files -> "Back up a Unity project".
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <path-to-unity-project> [output-folder]" >&2
  exit 1
fi

PROJECT="$(cd "$1" && pwd)"
OUT_DIR="$(mkdir -p "${2:-$HOME/Desktop/unity-backups}" && cd "${2:-$HOME/Desktop/unity-backups}" && pwd)"

if [[ ! -d "$PROJECT/Assets" || ! -d "$PROJECT/ProjectSettings" ]]; then
  echo "\"$PROJECT\" doesn't look like a Unity project (no Assets/ or ProjectSettings/)." >&2
  exit 1
fi

NAME="$(basename "$PROJECT" | tr '[:upper:] ' '[:lower:]-' | tr -cd 'a-z0-9._-')"
STAMP="$(date +%Y-%m-%d_%H%M)"
ZIP="$OUT_DIR/${NAME}_${STAMP}.zip"

cd "$(dirname "$PROJECT")"
BASE="$(basename "$PROJECT")"

echo "Zipping $BASE ..."
zip -r -q -9 "$ZIP" "$BASE" \
  -x "$BASE/Library/*" "$BASE/Temp/*" "$BASE/Logs/*" "$BASE/obj/*" \
     "$BASE/Build/*" "$BASE/Builds/*" "$BASE/UserSettings/*" "$BASE/MemoryCaptures/*" \
     "$BASE/.vs/*" "$BASE/.idea/*" "$BASE/.gradle/*" \
     "*.csproj" "*.sln" "*.suo" "*.user" "*.pidb" "*.booproj" "*.apk" "*.aab" \
     "*/.DS_Store"

SIZE="$(du -h "$ZIP" | cut -f1)"
echo "Done: $ZIP ($SIZE)"
echo "Upload it at /admin/files -> 'Back up a Unity project' (project name: $NAME)."
