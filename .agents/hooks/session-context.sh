#!/usr/bin/env bash
# SessionStart: prints active branch and project verification command.
set -uo pipefail
branch=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "unknown")
echo "Branch: $branch | Verify with: npm run check | Never read .env* (except .env.example) or push."
exit 0
