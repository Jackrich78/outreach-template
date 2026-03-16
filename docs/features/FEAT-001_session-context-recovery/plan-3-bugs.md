# Plan: Hook Bug Fixes + Downstream Sync SOP

**Scope:** Fix 3 confirmed bugs in hook files, create propagation tooling, push to public template.
**Build in:** `ai-workflow-starter` (this repo)
**Date:** 2026-03-14

> **What this is NOT:** This plan does NOT include the larger session_context.py shared module or DB-backed recovery (that's future FEAT-001 scope). This is strictly the bug fixes discovered during the hook audit, plus the SOP for syncing template changes to downstream projects.

---

## Background

A hook audit on a downstream project (`jacks-outreach`) found 3 bugs in the shared hook files. The fixes were applied there manually but NOT applied here in `ai-workflow-starter` — the source of truth for all template infrastructure. These fixes need to be applied here, then pushed to the public template (`project-starter` on GitHub) and synced to downstream projects.

### Reference

The full bug descriptions, root causes, and verification steps are documented in `docs/system/hook-audit-guide.md` (if it exists in this repo — if not, the details are fully specified below).

---

## Bug A — `post_tool_use.py`: Wrong Payload Key Names

**File:** `.claude/hooks/post_tool_use.py`
**Lines:** 168-169, 177

**Problem:** The hook reads `"tool"` and `"params"` from the stdin JSON payload. Claude Code actually provides `"tool_name"` and `"tool_input"`. The hook silently gets empty strings and exits — auto-formatting never triggers.

### Exact Changes

**Line 168** — change:
```python
# BEFORE
tool_name = input_data.get("tool", "")
# AFTER
tool_name = input_data.get("tool_name", "")
```

**Line 169** — change:
```python
# BEFORE
params = input_data.get("params", {})
# AFTER
tool_input = input_data.get("tool_input", {})
```

**Line 177** — update downstream reference:
```python
# BEFORE
file_path = params.get("file_path", "")
# AFTER
file_path = tool_input.get("file_path", "")
```

That's it. Three lines. No other changes to this file.

### Verify

After fixing, edit any `.py` file in the project. If a formatter is configured, it should run. If no formatter is installed, verify the hook at least reaches the formatting check (add a temporary `print("reached formatting check")` if needed, then remove it).

---

## Bug B — `stop.py`: Main Branch False Alarm

**File:** `.claude/hooks/stop.py`
**Lines:** 229-235

**Problem:** `suggest_next_action()` has a hard-coded check that returns "create a feature branch" whenever the current branch is `main` or `master`. This fires on every single response in projects that work directly on main — which is most solo/template projects.

### Exact Change

**Remove lines 229-235** (the entire `if branch in ['main', 'master']:` block):

```python
# REMOVE THIS BLOCK ENTIRELY:
    # Check if on main branch
    if branch in ['main', 'master']:
        return {
            "action": "create_branch",
            "message": "You're on the main branch. Create a feature branch first.",
            "command": "git checkout -b feat/your-feature-name"
        }
```

The function continues normally after removal — the next check (`test_files`) becomes the first thing evaluated after the `total_changes == 0` early return.

### Verify

Run any command while on `main` branch. The stop hook output should NOT contain "Create a feature branch first."

---

## Bug C — `pre_compact.py`: Strip Down to Useful Core

**File:** `.claude/hooks/pre_compact.py`
**Lines:** Significant rewrite (current file is 223 lines)

**Problem (multiple issues):**

1. **Wrong input keys:** Reads `input_data.get("trigger")` and `input_data.get("instructions")` — these don't exist in the Claude Code PreCompact payload. The actual payload provides `session_id`, `hook_event_name`, `transcript_path`, `cwd`.

2. **Low-value feature scanning:** `scan_active_features()` checks for `research.md` and `architecture.md` which aren't standard files. But even fixing these to `plan.md` misses the point — knowing that a prd.md file *exists* on disk tells Claude nothing useful after compaction. Claude can re-read any file. What's actually lost during compaction is *session activity*: what was being worked on, what was asked, what was tried.

3. **Low-value doc scanning:** `get_recent_changes()` lists recently modified markdown files by mtime. This is filesystem metadata that Claude can discover itself. Not worth the hook execution time.

4. **Hardcoded recovery hints:** The `recovery_hints` section contains canned strings ("I've recovered from context compaction...") and a hardcoded `"phase"` field. These are guesses, not data.

### Design Decision

The *right* fix for pre_compact is to read from the observability DB and transcript (session_context.py — future FEAT-001 work). But that module doesn't exist yet, and building it is out of scope for this bug fix pass.

So the fix here is: **strip pre_compact.py down to what's actually useful today** (git state + feature directory listing), remove everything that's broken or misleading, and read the correct input keys so it's ready for future enhancement.

### Replacement File

Replace the entire contents of `.claude/hooks/pre_compact.py` with:

```python
#!/usr/bin/env python3
"""
PreCompact Hook — Session State Snapshot

Saves minimal session state before context compaction.
CLAUDE.md is re-read after compaction, so any recovery instruction
there can point Claude to this file.

Reads the standard Claude Code hook payload from stdin.
Always exits 0 — never blocks compaction.
"""
import json
import sys
import subprocess
from pathlib import Path
from datetime import datetime, timezone


def find_project_root():
    """Find project root by looking for CLAUDE.md."""
    current = Path.cwd()
    while current != current.parent:
        if (current / "CLAUDE.md").exists():
            return current
        current = current.parent
    return Path.cwd()


def get_git_state():
    """Get current branch, dirty file count, and last commit."""
    result = {"branch": "unknown", "dirty_count": 0, "last_commit": ""}
    try:
        branch = subprocess.run(
            ["git", "branch", "--show-current"],
            capture_output=True, text=True, timeout=2
        )
        if branch.returncode == 0:
            result["branch"] = branch.stdout.strip()

        status = subprocess.run(
            ["git", "status", "--short"],
            capture_output=True, text=True, timeout=2
        )
        if status.returncode == 0 and status.stdout.strip():
            result["dirty_count"] = len(status.stdout.strip().splitlines())

        log = subprocess.run(
            ["git", "log", "--oneline", "-1"],
            capture_output=True, text=True, timeout=2
        )
        if log.returncode == 0:
            result["last_commit"] = log.stdout.strip()
    except Exception:
        pass
    return result


def scan_features(project_root):
    """List FEAT-XXX directories and whether they have prd.md / plan.md."""
    features_dir = project_root / "docs" / "features"
    if not features_dir.exists():
        return []

    features = []
    for feat_dir in sorted(features_dir.iterdir()):
        if feat_dir.is_dir() and feat_dir.name.startswith("FEAT-"):
            has_prd = (feat_dir / "prd.md").exists()
            has_plan = (feat_dir / "plan.md").exists()
            features.append({
                "id": feat_dir.name,
                "has_prd": has_prd,
                "has_plan": has_plan,
            })
    return features


def main():
    try:
        input_data = json.load(sys.stdin)

        session_id = input_data.get("session_id")
        transcript_path = input_data.get("transcript_path")

        project_root = find_project_root()
        git = get_git_state()
        features = scan_features(project_root)

        state = {
            "generated": datetime.now(timezone.utc).isoformat(),
            "source": "pre_compact",
            "session_id": session_id,
            "transcript_path": transcript_path,
            "git": git,
            "features": features,
        }

        # Write to .claude/session-state.json
        state_file = project_root / ".claude" / "session-state.json"
        state_file.parent.mkdir(exist_ok=True)
        state_file.write_text(json.dumps(state, indent=2))

        # Summary to stdout
        print(json.dumps({
            "message": "Session state saved",
            "state_file": str(state_file.relative_to(project_root)),
            "git_branch": git["branch"],
            "dirty_files": git["dirty_count"],
        }))

        sys.exit(0)

    except Exception as e:
        # Never block compaction
        print(json.dumps({"error": str(e)}), file=sys.stderr)
        sys.exit(0)


if __name__ == "__main__":
    main()
```

### What Changed vs Current

| Aspect | Before (broken) | After (fixed) |
|---|---|---|
| Input keys | `trigger`, `instructions` (wrong) | `session_id`, `transcript_path` (correct) |
| Feature files checked | `research.md`, `architecture.md` (wrong) | `prd.md`, `plan.md` (correct) |
| Doc mtime scanning | 60+ lines scanning all docs/*.md | Removed (low value) |
| Primary feature detection | Complex mtime-based heuristic | Removed (low value — future FEAT-001 will use DB) |
| Recovery hints | Hardcoded canned strings | Removed (misleading) |
| Output schema | Flat, ad-hoc keys | Structured `git` + `features` sections |
| Lines of code | 223 | ~95 |
| Timestamp | `datetime.now()` (no timezone) | `datetime.now(timezone.utc)` (UTC) |

### What's Deliberately Kept

- **Git state** — genuinely useful; tells Claude what branch and how many uncommitted changes
- **Feature listing** — lightweight directory scan; tells Claude which features exist (it can then choose to read their PRDs)
- **session_id + transcript_path** — captured from the payload for future use when session_context.py is built

### What's Deliberately Left for FEAT-001

- Querying the observability DB for files modified, commands run, tools used
- Parsing the transcript for recent user prompts
- Building a full "recovery brief" with session activity data

---

## Phase 4: Create `sync-downstream.sh`

**File:** `sync-downstream.sh` (project root — new file)

```bash
#!/bin/bash
# Sync template infrastructure (.claude/hooks + .claude/commands) to a downstream project.
#
# Usage: ./sync-downstream.sh /path/to/downstream-project
#
# What it syncs:    .claude/hooks/  .claude/commands/
# What it skips:    CLAUDE.md  .claude/agents/  .claude/settings.json  .claude/logs/
#
# CLAUDE.md is always project-specific — update it manually if a template
# change requires a new instruction there.
set -e

TARGET="$1"

if [ -z "$TARGET" ]; then
    echo "Usage: $0 /path/to/downstream-project"
    echo ""
    echo "Syncs .claude/hooks/ and .claude/commands/ from this template."
    echo "CLAUDE.md and .claude/agents/ are NOT synced (project-specific)."
    exit 1
fi

if [ ! -d "$TARGET/.claude" ]; then
    echo "Error: $TARGET/.claude does not exist — is this a Claude Code project?"
    exit 1
fi

echo "Syncing template infrastructure → $TARGET"
echo ""

echo "→ .claude/hooks/"
rsync -av --delete --exclude='__pycache__' .claude/hooks/ "$TARGET/.claude/hooks/"
echo ""

echo "→ .claude/commands/"
rsync -av --delete .claude/commands/ "$TARGET/.claude/commands/"
echo ""

echo "Sync complete."
echo ""
echo "Next steps:"
echo "  cd $TARGET"
echo "  git diff .claude/   # review what changed"
echo "  git add .claude/ && git commit -m 'chore: sync template hooks and commands'"
```

After creating: `chmod +x sync-downstream.sh`

---

## Phase 5: Create or Update `docs/system/hook-audit-guide.md`

Copy the hook audit guide from the downstream project if it doesn't already exist here. This document serves as the reference for anyone auditing hooks in any project.

If it already exists, verify it matches. If it doesn't exist, create it with the content from jacks-outreach's version at `docs/system/hook-audit-guide.md`.

---

## Execution Order

```
1. Bug A  — post_tool_use.py (3 lines changed)
2. Bug B  — stop.py (7 lines removed)
3. Bug C  — pre_compact.py (full rewrite, ~95 lines replacing ~223)
4. Create — sync-downstream.sh
5. Copy   — hook-audit-guide.md (if missing)
6. Test   — verify all three hooks work
7. Commit — single commit with all fixes
8. Push   — git push origin main && git push public main
```

Steps 1-3 are independent and can be done in any order. Step 6 must follow 1-3. Step 8 must follow 7.

### Commit Message

```
fix: correct hook payload keys, remove branch false alarm, simplify pre_compact

Bug A: post_tool_use.py — "tool"→"tool_name", "params"→"tool_input"
Bug B: stop.py — remove main/master branch check (false alarm)
Bug C: pre_compact.py — fix input keys, remove low-value scanning,
       strip to git state + feature listing

Also adds sync-downstream.sh for propagating template changes
and hook-audit-guide.md as reference documentation.
```

---

## Verification Checklist

After applying all fixes, before committing:

- [ ] `python3 -c "import json, sys; sys.stdin = open('/dev/null'); exec(open('.claude/hooks/post_tool_use.py').read())" 2>&1` — no import errors
- [ ] `python3 -c "import json, sys; sys.stdin = open('/dev/null'); exec(open('.claude/hooks/stop.py').read())" 2>&1` — no import errors
- [ ] `echo '{"session_id":"test","hook_event_name":"PreCompact","transcript_path":"/tmp/test"}' | python3 .claude/hooks/pre_compact.py` — exits 0, writes `.claude/session-state.json`
- [ ] `cat .claude/session-state.json` — has `generated`, `source`, `session_id`, `git`, `features` keys
- [ ] `grep -n '"tool"' .claude/hooks/post_tool_use.py` — should return NO matches (old key gone)
- [ ] `grep -n '"params"' .claude/hooks/post_tool_use.py` — should return NO matches (old key gone)
- [ ] `grep -n "main.*master" .claude/hooks/stop.py` — should return NO matches (branch check gone)
- [ ] `grep -n "research.md\|architecture.md" .claude/hooks/pre_compact.py` — should return NO matches
- [ ] `./sync-downstream.sh /tmp/test-sync` — should fail gracefully ("does not exist")
- [ ] All hooks contain `sys.exit(0)` in their except blocks (fail-open)

---

## Post-Fix: Propagation

After committing and pushing from ai-workflow-starter:

```bash
# Push to public template
git push public main

# Sync to downstream projects
./sync-downstream.sh /Users/builder/dev/jacks-outreach
# Then in jacks-outreach: review with git diff, commit

# For any other downstream projects:
# ./sync-downstream.sh /Users/builder/dev/other-project
```

### Note on jacks-outreach

The jacks-outreach project already has Bugs A and B fixed, and has a partial Bug C fix (swapped to plan.md but kept the rest of the scanning logic). After syncing, the diff should show:
- **post_tool_use.py** — minimal or no diff (already fixed)
- **stop.py** — minimal or no diff (already fixed)
- **pre_compact.py** — significant diff (the full simplification from this plan)

Review that diff carefully before committing in jacks-outreach.

---

## Future Work (Out of Scope)

These are noted here so the implementing session doesn't scope-creep:

- **FEAT-001 session_context.py** — shared module querying observability DB + transcript for real session activity. The simplified pre_compact.py is designed to be easy to enhance when this module is built.
- **prime.md Step 0** — recovery context loading after compaction. Depends on session_context.py.
- **handover.md Step 4b** — DB-supplemented file tracking. Depends on session_context.py.

---

*Copy this file + the hook-audit-guide.md to ai-workflow-starter before starting. The implementing session needs only this plan and the current hook files.*
