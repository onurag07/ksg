#!/usr/bin/env bash
# PreToolUse(Bash): vet new dependencies (anti-slopsquatting). Blocks unknown packages and ones first published <30 days ago.
set -uo pipefail
cmd=$(jq -r '.tool_input.command // empty') || {
  echo "BLOCKED (guard-deps): invalid hook JSON payload." >&2
  exit 2
}
[ -z "$cmd" ] && exit 0

check_pkg() {
  local raw=$1 name created ts age
  name=$(sed -E 's/^(@?[^@]+)@.*/\1/' <<<"$raw")
  created=$(npm view "$name" time.created 2>/dev/null) || {
    echo "BLOCKED (guard-deps): '$name' not found on npm (hallucinated?). Ask the user." >&2
    exit 2
  }
  [ -z "$created" ] && {
    echo "BLOCKED (guard-deps): '$name' has no publish metadata on npm. Ask the user." >&2
    exit 2
  }
  ts=$(date -d "$created" +%s 2>/dev/null) || {
    echo "BLOCKED (guard-deps): could not parse publish date for '$name'. Ask the user." >&2
    exit 2
  }
  age=$(( ($(date +%s) - ts) / 86400 ))
  if [ "$age" -lt 30 ]; then
    echo "BLOCKED (guard-deps): '$name' first published $age days ago. Ask the user to approve." >&2
    exit 2
  fi
}

set -f
while IFS= read -r seg; do
  grep -Eq '(^|[[:space:]])(npm([[:space:]]+--?[^[:space:]]+)*[[:space:]]+(i|install|add)|pnpm([[:space:]]+--?[^[:space:]]+)*[[:space:]]+(add|install)|yarn([[:space:]]+--?[^[:space:]]+)*[[:space:]]+add)([[:space:]]|$)' <<<"$seg" || continue
  read -ra tokens <<<"$seg"
  seen_sub=0
  for tok in "${tokens[@]}"; do
    if [ "$seen_sub" -eq 0 ]; then
      case $tok in
        i|install|add) seen_sub=1 ;;
      esac
      continue
    fi
    case $tok in
      -*|"") continue ;;
      *) check_pkg "$tok" ;;
    esac
  done
done < <(tr ';&|\n' '\n' <<<"$cmd")
set +f
exit 0
