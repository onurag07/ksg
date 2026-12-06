#!/usr/bin/env bash
# Self-test suite for .agents/hooks/*.sh
set -uo pipefail
root=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
cd "$root" || exit 1
fail=0
t() {
  local want=$1 hook=$2 json=$3 got
  # shellcheck disable=SC2086
  printf '%s' "$json" | bash .agents/hooks/$hook >/dev/null 2>&1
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
t 2 "guard-role-paths.sh implementer" '{"tool_input":{"file_path":"src/a.test.ts"}}'
t 2 "guard-role-paths.sh implementer" '{"tool_input":{"file_path":"./src/../.agents/hooks/x.sh"}}'
t 0 "guard-role-paths.sh implementer" '{"tool_input":{"file_path":"src/a.ts"}}'
t 0 "guard-role-paths.sh test-writer" '{"tool_input":{"file_path":"e2e/flow.spec.ts"}}'
t 2 "guard-role-paths.sh test-writer" '{"tool_input":{"file_path":"src/a.ts"}}'
t 2 guard-prompt.sh '{"prompt":"use key AKIAABCDEFGHIJKLMNOP"}'
t 0 guard-prompt.sh '{"prompt":"add a feedback page"}'
t 0 guard-deps.sh '{"tool_input":{"command":"npm run check"}}'
t 2 guard-deps.sh '{"tool_input":{"command":"npm i zzq-not-a-real-pkg-9x"}}'
t 2 guard-deps.sh '{"tool_input":{"command":"npm i zzq-not-a-real-pkg-9x && npm run check"}}'

if [ "$fail" -eq 0 ]; then
  echo "selftest: all hook checks passed"
fi
exit "$fail"
