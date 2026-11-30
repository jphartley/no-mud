#!/bin/sh
# Railway copies the files without a .git directory, so this must succeed there.
if command -v git >/dev/null 2>&1 && git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git config core.hooksPath .githooks
fi
