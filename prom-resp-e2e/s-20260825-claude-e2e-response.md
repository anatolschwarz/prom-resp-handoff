# Phase 0 E2E — Claude Code publisher smoke test

Token: `s-20260825-claude-e2e`
Label: `prom-resp-e2e`
Date: 2026-08-25
Publisher: `CodeRoot/tools/prom-resp/push-response.sh`
Caller cwd: inside `CodeRoot/work` (git work tree)

## Purpose

Verify the Claude Code side of the prom-resp handoff end to end after Phase 0 of
`Claude_adapt_plan.txt` added four rules to `~/.claude/settings.json`
(`permissions.allow`), at user scope.

## What was verified before this publish

- `settings.json` parses; `permissions.allow` holds 5 rules (1 pre-existing coedit + 4 new).
- `ssh -T git@github-prom-resp` → `Hi anatolschwarz/prom-resp-handoff!` (exit 1, expected).
- `git ls-remote origin main` → `0e65478cc4bdf51c67157c63d458a6553e127c1e`.
- `prom-resp.handoffDir` resolves to `/home/anatolschwartz/CodeRoot/prom-resp-handoff`.
- Handoff repo on `main`, index clean.
- Staging dir created and both artifacts written with no permission prompt —
  rules 2 (`mkdir`) and 3 (`Edit(//tmp/prom-resp/**)`, which also covers the
  shell redirect target) are live.

## Diff payload

`git show --format= --binary HEAD` taken in `CodeRoot/work` — 484 bytes, the
`ClaudeRoot` → `CodeRoot` rename in `work/CLAUDE.md` (commit `2bb6d0c`). A real
tracked-change patch, chosen so the publish exercises a non-empty patch without
staging or committing anything in `work/`.

## Scope note

This is a plumbing test only. No project work is claimed. The `prom-resp-e2e`
label is a throwaway; no real case folder is touched.
