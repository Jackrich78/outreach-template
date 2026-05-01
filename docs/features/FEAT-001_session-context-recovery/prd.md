# PRD: Session Context Recovery

**Feature ID:** FEAT-001
**Status:** Planning
**Created:** 2026-03-13
**Target:** Template-level feature (AI Workflow Starter → all downstream projects)
**Origin:** Hook audit session — discovered PreCompact, handover, and prime don't share a coherent recovery strategy

---

## Problem

When Claude Code's context compacts mid-session, valuable session-specific knowledge is lost:
- What task was being worked on
- What files were modified and why
- What decisions were made
- What was tried and failed

The current PreCompact hook captures low-value data (feature directory file existence) using wrong file paths. The handover command captures high-value data (decisions, progress, next steps) but only runs when the user explicitly invokes it. The prime command loads handovers but doesn't know about mid-session recovery.

**There are two distinct recovery scenarios with no shared infrastructure:**

| Scenario | Trigger | Current tool | Gap |
|---|---|---|---|
| Mid-session compaction | Auto (context full) or `/compact` | `pre_compact.py` | Captures wrong data, nothing reads it back |
| Cross-session handover | Manual (`/handover`) | `handover.md` command | Good structure, but relies on conversation review not data |

---

## Constraints (from Claude Code docs)

1. **PreCompact has no decision control** — cannot inject context into post-compaction conversation
2. **CLAUDE.md is re-read from disk after compaction** — this is the one guaranteed recovery channel
3. **The transcript is readable** at `transcript_path` (JSONL, one JSON object per line)
4. **The observability DB** has every tool call for the session (when `send_event.py` is configured)
5. **Hooks must exit 0** — never block compaction or legitimate work
6. **Hook timeout** — hooks should complete within a few seconds; parsing large transcripts needs to be bounded

---

## Solution: Shared Session Activity Extraction

### Core Idea

Create a **shared Python module** (`session_context.py`) that both `pre_compact.py` and the `/handover` command can use to extract session activity from real data sources (DB + transcript), not from file existence guesses.

### Data Sources (Priority Order)

1. **Observability DB** (`agent.db`) — fast, structured, reliable
   - Files modified this session (PostToolUse Edit/Write events)
   - Commands run (PreToolUse Bash events)
   - Sub-agents spawned (Task events)
   - Tools used and frequency
2. **Transcript** (`transcript_path`) — rich but large
   - User prompts (the "what was asked" context)
   - Recent assistant messages (the "what was decided" context)
   - Bounded: read last N lines, not the full transcript
3. **Git state** — what's changed on disk
   - Branch, dirty count, recent commits
4. **File system** — what features exist (lightweight, keep but fix)
   - `prd.md` and `plan.md` existence per FEAT-XXX directory

### Recovery Brief Format

Both PreCompact and /handover write to a **session-state.json** with a common schema:

```json
{
  "generated": "ISO timestamp",
  "source": "pre_compact | handover",
  "session_id": "uuid",
  "git": {
    "branch": "main",
    "dirty_count": 5,
    "last_commit": "abc1234 commit message"
  },
  "activity": {
    "files_modified": ["path/to/file.py", ...],
    "files_read": ["path/to/other.md", ...],
    "commands_run": ["git status", "python3 test.py", ...],
    "tools_summary": {"Read": 15, "Edit": 8, "Bash": 12, ...},
    "subagents_spawned": ["researcher", "challenger", ...]
  },
  "context": {
    "recent_user_prompts": ["last 2-3 user messages, truncated to 200 chars each"],
    "primary_feature": "FEAT-000",
    "active_features": [{"id": "FEAT-000", "status": "planning", "has_prd": true, "has_plan": false}]
  }
}
```

### Recovery Path (PreCompact → Prime)

```
Context fills up
    ↓
PreCompact hook fires
    ↓
session_context.py extracts activity from DB + transcript
    ↓
Writes .claude/session-state.json
    ↓
Compaction occurs — CLAUDE.md re-read from disk
    ↓
CLAUDE.md contains recovery instruction:
  "If .claude/session-state.json exists, read it to recover context"
    ↓
Claude reads session-state.json and continues with context
```

### Enhancement to /handover

The `/handover` command currently relies on Claude reviewing the conversation (which is accurate but depends on context being available). Enhance it to also read from session_context.py, so even if context is partially lost, the handover still captures real activity data.

This is an **additive enhancement** — the command keeps its existing conversation-review approach but supplements with DB/transcript data for the "files touched" and "progress" sections.

### Enhancement to /prime

Add a Step 0 to `/prime`:

```
Step 0: Check for recovery context
  If .claude/session-state.json exists and is < 1 hour old:
    Read it, report: "Recovery context loaded (from [source] at [time])"
  Always proceed to normal prime flow after.
```

---

## Components to Build/Modify

| Component | Location | Action | Scope |
|---|---|---|---|
| `session_context.py` | `.claude/hooks/session_context.py` | **NEW** — shared extraction module | Template |
| `pre_compact.py` | `.claude/hooks/pre_compact.py` | **REWRITE** — use session_context.py | Template |
| `handover.md` | `.claude/commands/handover.md` | **ENHANCE** — add Step 4b: supplement with DB data | Template |
| `prime.md` | `.claude/commands/prime.md` | **ENHANCE** — add Step 0: recovery context check | Template |
| CLAUDE.md | Project root | **ADD LINE** — recovery instruction for post-compaction | Template |

---

## session_context.py — Module Design

```python
# Public API

def extract_session_activity(session_id: str, db_path: str, transcript_path: str = None) -> dict:
    """Extract session activity from DB and optionally transcript.
    Returns the activity + context sections of the recovery brief."""

def extract_recent_prompts(transcript_path: str, limit: int = 3) -> list[str]:
    """Read last N user messages from transcript JSONL.
    Each truncated to 200 chars. Returns empty list if transcript unavailable."""

def build_recovery_brief(session_id: str, db_path: str, transcript_path: str = None, source: str = "pre_compact") -> dict:
    """Build complete recovery brief. Combines DB activity, transcript context, git state, and feature scan."""

def get_session_tool_calls(session_id: str, db_path: str) -> dict:
    """Query DB for this session's tool calls. Returns files modified, commands run, tools summary."""
```

### Performance Bounds

- DB queries: bounded by session_id, should be fast
- Transcript parsing: read **last 100 lines only** (tail, not full parse)
- Total hook execution target: **< 3 seconds**
- Fail open on any error

---

## Implementation Order

1. **`session_context.py`** — the shared module (no dependencies on existing hooks)
2. **`pre_compact.py`** — rewrite to use session_context.py
3. **`prime.md`** — add Step 0 recovery check
4. **CLAUDE.md** — add recovery instruction line
5. **`handover.md`** — enhance with DB supplement (lower priority, existing approach works)

---

## Out of Scope

- Modifying what Claude Code preserves during compaction (we can't control that)
- Automatic session resumption (Claude Code has `--continue` for this)
- Persisting session state across machine restarts
- Changes to `send_event.py` or `stop.py` (already fixed separately)
- Changes to `pre_tool_use.py` security patterns

---

## Success Criteria

1. After compaction, Claude can identify: what feature was being worked on, what files were touched, and what the last user request was
2. `/handover` produces accurate "files touched" and "progress" sections even when conversation context is partially lost
3. `/prime` loads recovery context when available, without adding noise when it's not
4. All hooks complete in < 3 seconds
5. Everything fails open — no hook error should block legitimate work
6. The module works across projects with different feature structures

---

## Testing Approach

- Manual: trigger compaction with `/compact`, verify session-state.json is written correctly
- Manual: run `/prime` after compaction, verify recovery context is loaded
- Script: `python3 -c "from session_context import build_recovery_brief; ..."` to test module directly
- Verify fail-open: delete agent.db, run compaction — hook should still exit 0

---

---

## Build Location & Propagation Strategy

### Decision: Build in `ai-workflow-starter`, not downstream projects

This feature was discovered in `outreach-template` but affects shared infrastructure (hooks, commands). The fix must be built in the **source of truth** (`ai-workflow-starter`) and propagated outward.

### Repository Topology

| Repo | Path | Role | Remotes |
|---|---|---|---|
| `ai-workflow-starter` | `/Users/builder/dev/ai-workflow-starter` | Source of truth for template infrastructure | `origin` → GitHub (private), `public` → project-starter (public) |
| `project-starter` | GitHub: `[YOUR_LINKEDIN_HANDLE]8/project-starter` | Public template for new projects | Already configured as `public` remote |
| `outreach-template` | `/Users/builder/dev/outreach-template` | Downstream project | Independent repo |

### Propagation SOP (Repeatable)

**Step 1 — Build in ai-workflow-starter.** All `.claude/hooks/` and `.claude/commands/` changes happen here first.

**Step 2 — Push to public template.** From ai-workflow-starter: `git push public main`. The `public` remote is already wired to `[YOUR_LINKEDIN_HANDLE]8/project-starter`.

**Step 3 — Sync to downstream projects.** Use `sync-downstream.sh` (created as part of this feature):
```bash
./sync-downstream.sh /Users/builder/dev/outreach-template
```
This uses `rsync --delete` to wholesale replace `.claude/hooks/` and `.claude/commands/`. It does NOT touch CLAUDE.md (project-specific).

**Step 4 — Manual CLAUDE.md updates.** If a template change requires a CLAUDE.md line (like the recovery instruction), add it manually per-project. This is intentional friction — CLAUDE.md is always project-specific.

### Key Principle: Separation of Concerns

- `.claude/hooks/` and `.claude/commands/` = **pure shared infrastructure** → wholesale sync
- `CLAUDE.md` = **project-specific context** → manual updates only
- `~/.claude/CLAUDE.md` = **global developer rules** → lives on machine, not in any repo

### sync-downstream.sh (New — Part of This Feature)

```bash
#!/bin/bash
# Usage: ./sync-downstream.sh /path/to/downstream-project
set -e
TARGET="$1"
[ -z "$TARGET" ] && echo "Usage: $0 /path/to/downstream-project" && exit 1
[ ! -d "$TARGET" ] && echo "Error: $TARGET does not exist" && exit 1

echo "Syncing template infrastructure to $TARGET..."
rsync -av --delete .claude/hooks/   "$TARGET/.claude/hooks/"
rsync -av --delete .claude/commands/ "$TARGET/.claude/commands/"
echo "Done. Review changes in $TARGET before committing."
echo "Reminder: CLAUDE.md was NOT synced — update manually if needed."
```

---

## Current State of Affected Files (in ai-workflow-starter)

For the implementing session's reference — these are the actual files as they exist today.

### .claude/hooks/pre_compact.py (REWRITE)
- 223 lines, scans `docs/features/` for FEAT-XXX directories
- Captures: feature directory existence, recent doc modifications, git state
- **Problem:** Captures low-value data (file existence) instead of actual session activity (what was edited, what was asked)
- **Problem:** `recovery_hints` section is hardcoded/guessed, not derived from real activity

### .claude/hooks/send_event.py (READ-ONLY — DO NOT MODIFY)
- Logs all hook events to SQLite at `.claude/logs/agent.db`
- Schema: `events` table with `session_id`, `hook_event_type`, `tool_name`, `file_path`, `payload`
- This is the data source that `session_context.py` will query

### .claude/commands/prime.md (ENHANCE — add Step 0)
- 4 modes: bare, think, build, review, create
- Steps: 1 (git state) → 2 (load files by mode) → 3 (feature files) → 4 (output summary)
- **Enhancement:** Insert Step 0 before Step 1 — check for `.claude/session-state.json`, load if < 1 hour old

### .claude/commands/handover.md (ENHANCE — add Step 4b)
- 10-step process, heavily conversation-review based
- **Enhancement:** After Step 4 (analyze conversation), add Step 4b that queries DB for supplemental data

### CLAUDE.md (ADD LINE)
- Template CLAUDE.md is minimal (project-specific stub)
- **Add:** Recovery instruction line so post-compaction Claude knows to check session-state.json

---

*This is a template-level feature. Build in ai-workflow-starter, push to public, sync to downstream projects.*
