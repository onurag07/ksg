#!/usr/bin/env bash
# PreToolUse(Bash): blocks destructive commands, git push, env reads, and edits to protected files.
set -uo pipefail
cmd=$(jq -r '.tool_input.command // empty')
[ -z "$cmd" ] && exit 0
if grep -Eq '(^|[;&|[:space:]])git[[:space:]]+push([[:space:]]|$)' <<<"$cmd"; then
  echo "BLOCKED (guard-bash): git push is disabled for agents." >&2
  exit 2
fi
if grep -Eq '(^|[;&|[:space:]])rm[[:space:]]+-[a-zA-Z]*r[a-zA-Z]*f?[[:space:]]+(/|~|\$HOME|\.)([[:space:]]|$)' <<<"$cmd"; then
  echo "BLOCKED (guard-bash): destructive recursive delete blocked." >&2
  exit 2
fi
if grep -Eq '(^|[;&|[:space:]])(mv|cp|sed|tee|rm|chmod|install|cat|printf|echo)[[:space:]].*(\.agents/hooks/|\.claude/settings\.json)' <<<"$cmd"; then
  echo "BLOCKED (guard-bash): do not modify .agents/hooks/ or .claude/settings.json via Bash." >&2
  exit 2
fi
if grep -Ev '\.env\.example' <<<"$cmd" | grep -Eq '(^|[[:space:]/])\.env([[:space:]]|\.local|\.prod|\.dev|$)'; then
  echo "BLOCKED (guard-bash): do not access .env* files except .env.example." >&2
  exit 2
fi
exit 0
