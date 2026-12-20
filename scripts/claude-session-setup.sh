#!/usr/bin/env bash
# Restores the agent skills pinned in skills-lock.json and rebuilds the
# graphify code graph, so every Claude Code session starts with both.
# Safe to re-run; never fails the session.
set -u
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/..}" || exit 0

if ! command -v graphify >/dev/null 2>&1; then
  if command -v uv >/dev/null 2>&1; then uv tool install -q graphifyy >/dev/null 2>&1
  else pip install -q --user graphifyy >/dev/null 2>&1; fi
  export PATH="$HOME/.local/bin:$PATH"
fi

npx -y skills install --agent claude-code </dev/null >/dev/null 2>&1 || true
command -v graphify >/dev/null 2>&1 && graphify update . >/dev/null 2>&1 || true
exit 0
