# FEAT-001: Session Context Recovery

How the harness recovers context between Claude Code sessions.

---

## The problem

Claude Code sessions have no persistent memory. When a session ends — or hits context limits and compacts — in-progress work context is lost. Without a recovery mechanism, every session starts from scratch.

---

## How it works

**`/handover`** — run before ending a session. Produces a token-budgeted summary (~1,500 tokens max) capturing:
- What was worked on
- Key decisions made
- Files modified
- Suggested next action

Written to `docs/features/[FEAT-ID]/handover.md`.

**`/prime [mode]`** — run at the start of every session. Loads:
- Architecture docs for the relevant mode (`think`, `build`, `review`)
- The feature's `handover.md` if one exists
- Feature PRD and plan (first 40 lines)

**Pre-compact hook** — fires automatically when context approaches limits. Saves current state to `.claude/session-state.json` so recovery is possible even if the session is interrupted mid-task.

---

## What to do

1. Run `/prime think` (or `build` or `review`) at the start of every session
2. Run `/handover` before ending a long session
3. If you hit context limits mid-task, the hook saves state automatically — start the next session with `/prime` and it will reload

---

## What NOT to do

- Don't skip `/prime` — you'll lose the architecture context and feature history
- Don't rely on `/handover` alone for continuity — it's a summary, not a transcript
