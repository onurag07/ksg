#!/usr/bin/env bash
# PreToolUse(Edit|Write|MultiEdit): protects hooks, settings, .git, and .env* (except .env.example).
set -uo pipefail
f=$(jq -r '.tool_input.file_path // .tool_input.path // empty')
[ -z "$f" ] && exit 0
f=${f//\\//}
root=$(git rev-parse --show-toplevel 2>/dev/null || printf '%s' "$PWD")
rel=${f#"$root"/}
rel=${rel#"$PWD"/}
base=$(basename "$rel")
if [ "$base" != ".env.example" ] && grep -Eq '(^|/)\.env($|\.)' <<<"$rel"; then
  echo "BLOCKED (guard-files): refusing to edit env file '$rel'." >&2
  exit 2
fi
if grep -Eq '(^\.agents/hooks/|^\.claude/settings\.json$|^\.git/)' <<<"$rel"; then
  echo "BLOCKED (guard-files): '$rel' is protected. Stage hook/settings edits in .agents/_staging/." >&2
  exit 2
fi
exit 0
