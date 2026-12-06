#!/usr/bin/env bash
# PostToolUse(Edit|Write): non-blocking reminder when TypeScript files change.
set -uo pipefail
f=$(jq -r '.tool_input.file_path // empty')
case "$f" in
  *.ts|*.tsx)
    echo "Edited TypeScript file: $(basename "$f"). Remember to run npm run check." >&2
    ;;
esac
exit 0
