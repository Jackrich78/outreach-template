---
id: FEAT-003
title: Recruitment Panel — Build Plan
status: approved
created: 2026-03-30
updated: 2026-03-30
---

# FEAT-003: Recruitment Panel — Build Plan

## Context

Jack needs a reusable multi-persona critique engine for job application artifacts — STAR stories, CVs, cover letters, and cold outreach. The existing system has single-agent reviewers (jd-fit-evaluator, resume-optimizer, interview-drill-sergeant) that run sequentially in the main thread. The gap: no parallel multi-perspective stress-testing, no Devil's Advocate, no SME technical credibility check.

The panel should function as a "world-class consulting team" — 5 independent expert perspectives run in parallel via sub-agents, each with genuine isolation (no cross-contamination of verdicts), followed by a synthesis pass. Invoked via a generic `/panel` command that adapts to any artifact type.

**What triggered this:** Jack wants to prepare STAR stories, CVs, and outreach to FAANG/McKinsey-quality standards, not just "acceptable". The McKinsey PEI durability standard (survives 20 minutes of deep probing) is the quality bar.

## Key Architecture Decisions

- **Project-scoped agents** — `.claude/agents/` in this project, not global `~/.claude/`
- **Parallel Agent invocations** — Sonnet (medium thinking), no cross-contamination between personas
- **Mode-specific persona rosters** — not all 5 run every time
- **Rubrics inline in SKILL.md** — no separate rubric files
- **Persona evaluation logic** embedded in each agent file
- **Single entry point** — `/panel` command, prompts interactively, routes to correct mode
- **SME has WebSearch directly** — self-researches domain context
- **Output**: Individual (~150 words each) + synthesis. Panel is advisory.
- **Post-panel edits**: Jack confirmation gate for professional-profile.json
- **Company modes**: Context variable, each persona interprets through own lens
- **Iteration**: Simple re-run; new versions on own merits

## Files to Create

```
.claude/skills/recruitment-panel/SKILL.md     ← Orchestrator + inline mode rubrics
.claude/commands/panel.md                      ← /panel slash command
.claude/agents/panel-career-coach.md           ← SOAR structure, story craft
.claude/agents/panel-hiring-manager.md         ← Credibility, committee lens
.claude/agents/panel-devil-advocate.md         ← Stress-test, eloquence asymmetry
.claude/agents/panel-recruiter.md              ← ATS signal density, skim test
.claude/agents/panel-sme.md                    ← Domain credibility (WebSearch)
```

**Modified:** CLAUDE.md — remove outdated WebSearch sub-agent constraint

## Build Sequence

### Phase 1: FEAT-003 folder + PRD + research ← CHECKPOINT 1
- [x] Create README.md, prd.md, plan.md
- [x] Save research findings (SOAR, McKinsey PEI, FAANG bar, ATS, multi-agent design)
- [ ] Jack reviews PRD

### Phase 2: CLAUDE.md update
- [ ] Remove "WebSearch auto-denied for sub-agents" constraint

### Phase 3: SKILL.md ← CHECKPOINT 2
- [ ] Write .claude/skills/recruitment-panel/SKILL.md
- [ ] Mode rubrics (star-story, cv, outreach, cover-letter, story-audit)
- [ ] Persona rosters per mode
- [ ] Fan-out spec (parallel Agent, Sonnet, configurable model)
- [ ] Panel framing prompt (independence instruction)
- [ ] Per-persona output format (~150 words)
- [ ] Synthesis format (consensus, conflicts, priority actions, SOAR flag, strength)
- [ ] Error handling (1 fail = continue; 2+ = report)
- [ ] Jack reviews before agents are built

### Phase 4: Persona agents (one at a time, review each)

**4a. panel-career-coach** ← CHECKPOINT 3a
- Most nuanced persona, tests SOAR logic
- SOAR > STAR enforcement for senior roles
- Proportionality check (30-40% setup, 50-60% action, 10-20% result)
- McKinsey PEI dimensions (Connection, Drive, Leadership, Growth)
- Personal ownership ("I" not "we"), verbal delivery, decision reasoning

**4b. panel-hiring-manager** ← CHECKPOINT 3b
- McKinsey PEI durability (survives 10-20 min probing)
- Two-layer results (immediate + business consequence)
- Seniority calibration (L5+ scope/complexity)
- Committee lens, probing predictions

**4c. panel-devil-advocate** ← CHECKPOINT 3c
- Eloquence asymmetry test (pro vs con interpretation plausibility)
- 6 failure modes check
- Decision-maker verification ("decided" vs "contributed" vs "was there")
- Red flag surfacing, follow-up vulnerability, credit verification

**4d. panel-recruiter** ← CHECKPOINT 3d
- Signal density scoring
- 30-second skim test
- Auto-reject signal detection
- Keyword placement and seniority signal

**4e. panel-sme** ← CHECKPOINT 3e
- WebSearch domain research phase (20-30 sec)
- System understanding, translation ability, data fluency
- Method rationale, trade-off awareness
- Domain-specific terminology

### Phase 5: /panel command ← CHECKPOINT 4
- Interactive prompts (artifact, mode, role, seniority, sector, JD/slug)
- Mode detection (general vs application)
- SKILL.md loading and orchestration

### Phase 6: Calibration ← CHECKPOINT 5
- 3 stories: strong (story-005), thin (story-017/018), middle
- Run panel in star-story mode on each
- Evaluate: specific? actionable? DA catches what Coach misses?
- Synthesis adds value beyond individuals?
- Iterate prompts based on findings

### Phase 7: /apply integration (optional)
- Offer /panel invocation post-strategy-gate in /apply Stage 3

## Mode-Specific Persona Rosters

| Mode | Personas |
|---|---|
| star-story | Career Coach, HM, Devil's Advocate, SME (if technical role) |
| cv | Recruiter, HM, Career Coach, Devil's Advocate |
| outreach | Recruiter, Devil's Advocate, Career Coach |
| cover-letter | Career Coach, HM, Devil's Advocate |
| story-audit | Career Coach, HM, Devil's Advocate, SME |

## Verification

- `/panel` with story-005 against a FAANG JD → mode-appropriate roster activates
- Independent outputs with no cross-contamination
- Synthesis surfaces consensus AND conflicts
- Devil's Advocate catches weaknesses others miss
- SME self-researches domain via WebSearch
- Output is concise (~150 words per persona)
- General mode works without JD
- Application mode loads full context from application folder
- Story bank edits require Jack's explicit confirmation

## Dependencies

- `data/professional-profile.json` — story bank (READ-ONLY, calibrated in previous session)
- `data/cv-data.base.json` — base CV (READ-ONLY)
- `.claude/agents/TEMPLATE.md` — agent template structure to follow
- Existing agents stay untouched (jd-fit-evaluator, resume-optimizer, interview-drill-sergeant, challenger)
