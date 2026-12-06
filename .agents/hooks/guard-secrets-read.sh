#!/usr/bin/env bash
# PreToolUse(Read): blocks reading .env* files except .env.example.
set -uo pipefail
f=$(jq -r '.tool_input.file_path // .tool_input.path // empty')
[ -z "$f" ] && exit 0
f=${f//\\//}
base=$(basename "$f")
if [ "$base" != ".env.example" ] && grep -Eq '(^|/)\.env($|\.)' <<<"$f"; then
  echo "BLOCKED (guard-secrets-read): reading '$base' is forbidden." >&2
  exit 2
fi
exit 0
