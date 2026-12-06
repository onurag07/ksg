#!/usr/bin/env bash
# PreToolUse(Bash): vet new dependencies (anti-slopsquatting). Blocks unknown packages and ones first published <30 days ago.
set -uo pipefail
cmd=$(jq -r '.tool_input.command // empty')
grep -Eq '(^|[;&|[:space:]])(npm[[:space:]]+(i|install|add)|pnpm[[:space:]]+(add|install)|yarn[[:space:]]+add)([[:space:]]+-[^[:space:]]+)*[[:space:]]+[^-[:space:];&|]' <<<"$cmd" || exit 0
args=$(sed -E 's/.*(npm[[:space:]]+(i|install|add)|pnpm[[:space:]]+(add|install)|yarn[[:space:]]+add)[[:space:]]*//; s/[;&|].*//' <<<"$cmd")
for a in $args; do
  case $a in -*) continue ;; esac
  name=$(sed -E 's/^(@?[^@]+)@.*/\1/' <<<"$a")
  created=$(npm view "$name" time.created 2>/dev/null) || {
    echo "BLOCKED (guard-deps): '$name' not found on npm (hallucinated?). Ask the user." >&2
    exit 2
  }
  [ -z "$created" ] && {
    echo "BLOCKED (guard-deps): '$name' has no publish metadata on npm. Ask the user." >&2
    exit 2
  }
  ts=$(date -d "$created" +%s 2>/dev/null) || continue
  age=$(( ($(date +%s) - ts) / 86400 ))
  if [ "$age" -lt 30 ]; then
    echo "BLOCKED (guard-deps): '$name' first published $age days ago. Ask the user to approve." >&2
    exit 2
  fi
done
exit 0
