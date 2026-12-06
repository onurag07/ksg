#!/usr/bin/env bash
# PostToolUse(*): append-only audit trail of what agents ran/edited. Never blocks.
dir="${CLAUDE_PROJECT_DIR:-.}/.agents/logs"
mkdir -p "$dir"
jq -c '{ts:(now|floor), tool:.tool_name, cmd:(.tool_input.command // null), file:(.tool_input.file_path // null)}' >> "$dir/audit.jsonl" 2>/dev/null
exit 0
