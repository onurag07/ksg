#!/usr/bin/env bash
# UserPromptSubmit: refuse prompts that contain live-looking secrets. Exit 2 blocks the prompt.
set -uo pipefail
p=$(jq -r '.prompt // empty')
if grep -Eq 'sk-[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{35}|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{36,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[abp]-[0-9A-Za-z-]{10,}' <<<"$p"; then
  printf '{"hookSpecificOutput":{"hookEventName":"UserPromptSubmit","suppressOriginalPrompt":true}}\n'
  echo "Prompt blocked: it looks like it contains a secret. Remove it and refer to an env var name instead." >&2
  exit 2
fi
exit 0
