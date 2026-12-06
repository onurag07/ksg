#!/usr/bin/env bash
# Subagent-scoped PreToolUse(Edit|Write|MultiEdit): limits WHERE a role may write. Usage: guard-role-paths.sh <role>
set -uo pipefail
role=${1:?role}
case $role in
  test-writer)     mode=allow; re='(\.(test|spec)\.[jt]sx?$|^(e2e|tests?)/|__tests__/|^docs/specs/)' ;;
  implementer)     mode=deny;  re='(\.(test|spec)\.[jt]sx?$|^(e2e|tests?|evals)/|__tests__/|^docs/specs/|^\.agents/|^\.claude/)' ;;
  prompt-engineer) mode=allow; re='^(src/)?(prompts|evals)/|^docs/specs/' ;;
  docs-keeper)     mode=allow; re='(\.mdx?$|^docs/)' ;;
  *) exit 0 ;;
esac
input=$(cat)
f=$(jq -r '.tool_input.file_path // .tool_input.path // empty' <<<"$input") || {
  echo "BLOCKED (role guard): invalid hook JSON payload." >&2
  exit 2
}
[ -z "$f" ] && exit 0
f=${f//\\//}
cwd=$(jq -r '.cwd // empty' <<<"$input") || cwd=""
cwd=${cwd//\\//}
root=$(git rev-parse --show-toplevel 2>/dev/null || printf '%s' "$PWD")
base=${cwd:-$root}
case $f in
  /*) target=$f ;;
  *)  target="$base/$f" ;;
esac
if command -v realpath >/dev/null 2>&1; then
  canon=$(realpath -m -- "$target" 2>/dev/null) || canon=$target
else
  canon=$target
fi
rel=${canon#"$root"/}
[ -n "$cwd" ] && rel=${rel#"$cwd"/}
rel=${rel#"$PWD"/}
rel=${rel#./}
grep -Eq "$re" <<<"$rel" && hit=1 || hit=0
if { [ "$mode" = allow ] && [ "$hit" = 0 ]; } || { [ "$mode" = deny ] && [ "$hit" = 1 ]; }; then
  echo "BLOCKED (role guard): $role may not edit '$rel'. Hand this back to the orchestrator." >&2
  exit 2
fi
exit 0
