#!/usr/bin/env bash
# Run by a HUMAN. Agents are blocked from editing hooks/settings on purpose.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
install -m 755 .agents/_staging/hooks/*.sh .agents/hooks/
diff -u .claude/settings.json .agents/_staging/settings.json || true
read -rp "Apply settings.json change? [y/N] " a
if [ "${a:-}" = "y" ] || [ "${a:-}" = "Y" ]; then
  cp .agents/_staging/settings.json .claude/settings.json
fi
rm -rf .agents/_staging && bash .agents/hooks/selftest.sh
