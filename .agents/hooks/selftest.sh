#!/usr/bin/env bash
# Self-test suite for .agents/hooks/*.sh
set -uo pipefail
root=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
cd "$root" || exit 1
fail=0
t() {
  local want=$1 hook=$2 json=$3 got
  printf '%s' "$json" | bash ".agents/hooks/$hook" >/dev/null 2>&1
  got=$?
  if [ "$got" -ne "$want" ]; then
    echo "FAIL: $hook (want $want, got $got) payload=$json" >&2
    fail=1
  fi
}

t 2 guard-files.sh '{"tool_input":{"file_path":".agents/hooks/guard-files.sh"}}'
t 2 guard-files.sh '{"tool_input":{"file_path":".claude/settings.json"}}'
t 2 guard-files.sh '{"tool_input":{"file_path":".env.local"}}'
t 0 guard-files.sh '{"tool_input":{"file_path":".env.example"}}'
t 0 guard-files.sh '{"tool_input":{"file_path":".agents/_staging/hooks/test.sh"}}'
t 2 guard-bash.sh '{"tool_input":{"command":"git push origin main"}}'
t 2 guard-bash.sh '{"tool_input":{"command":"cp foo .claude/settings.json"}}'
t 2 guard-bash.sh '{"tool_input":{"command":"cat .env.local"}}'
t 0 guard-bash.sh '{"tool_input":{"command":"npm run check"}}'
t 2 guard-secrets-read.sh '{"tool_input":{"file_path":".env"}}'
t 0 guard-secrets-read.sh '{"tool_input":{"file_path":".env.example"}}'

if [ "$fail" -eq 0 ]; then
  echo "selftest: all hook checks passed"
fi
exit "$fail"
