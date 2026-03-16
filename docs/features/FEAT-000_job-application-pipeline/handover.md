---
updated: 2026-03-13T00:00:00Z
session: FEAT-000 Phase 2 build session
status: IN PROGRESS — 8 files remain
---

# FEAT-000 Phase 2 — Handover

**Goal:** Implement FEAT-000 Phase 2 — `/apply` pipeline command, `/prep` interview brief generator, 4 specialist agent files, 3 skill directories, and 5 existing-file updates. Full spec was the blueprint plan passed as the session prompt. If not available, rebuild from the working docs listed at the bottom.

---

## Critical Discovery — Read This First

**Task tool sub-agents cannot use the `Write` tool in this project's permission mode.** Three background agents were spawned in parallel — all failed on `Write` with permission denied. All file creation must happen in the **main Claude Code thread** using the `Write` tool directly. Do not spawn Task agents for file creation tasks in this project.

---

## Completion State

### ✅ Done — Existing file updates (all 5)

| File | Change |
|---|---|
| `.claude/agents/README.md` | Added Job Application Pipeline Agents section (4 agents + Consultant Panel note), updated Tool Access table |
| `.claude/skills/README.md` | Added job-researcher, ats-checker, outreach-drafter to Job Application Skills section |
| `CLAUDE.md` | Updated Repository Layout (new skills), Key References (new skills), updated last-updated note |
| `PROJECT.md` | v0.3.0, Phase 2 complete framing, roadmap checkboxes updated, architecture diagram updated, Key Files table updated |
| `docs/system/connections.md` | Timestamp, statistics table, /apply + /prep added to command flow diagram |

### ✅ Done — New files (5 of 12)

| File | Status |
|---|---|
| `.claude/agents/jd-fit-evaluator.md` | Full — fit score, gap severity, Apply/Tweak/Skip |
| `.claude/agents/resume-optimizer.md` | Full — keyword gap, ATS format, before/after rewrites, AI-language detector |
| `.claude/agents/interview-drill-sergeant.md` | Full — phone-screen coaching, FAANG dimensions, gap-handling scripts |
| `.claude/agents/outreach-coach.md` | Phase 2 scaffold — status: planned, voice rules and sequence framework documented |
| `.claude/skills/job-researcher/SKILL.md` | Full — 3-batch research, agency resolution, exact gap-flagging phrases |

### ❌ Still needed — 8 files

Write in the **main thread** using the `Write` tool. Mkdir first for new directories.

```bash
mkdir -p .claude/skills/ats-checker/references
mkdir -p .claude/skills/outreach-drafter
```

**File 1: `.claude/skills/job-researcher/references/query-sets.md`**
Directory exists. 3 sections (Batch A/B/C), each with labelled query patterns using `[Company]`, `[role title]` placeholders. Batch A must include Glassdoor patterns (`site:glassdoor.com "[Company]" interview OR reviews`). ~40 lines.

**File 2: `.claude/skills/ats-checker/SKILL.md`**
Invoked at Stage 4 of `/apply`. 5 dimensions: (1) formatting compliance — coreSkills/additionalSkills short phrases, (2) semantic keyword match — JD must-haves vs all cv-data.json fields with synonym expansion, (3) PM keyword library — load from `references/pm-keywords.md`, (4) quantified impact — flag bullets in top 3 roles lacking metrics, (5) frequency — flag stuffing (>5x) and underuse (<20% JD coverage). Threshold ≥70% pass. Outputs inline summary + `ats-report.md`. Read `architecture.md` §6 for full ATS checker spec.

**File 3: `.claude/skills/ats-checker/references/pm-keywords.md`**
4 tiers: Required (≥80%: Roadmap, OKRs, User Stories, Stakeholder Management, Agile, A/B Testing, User Research, GTM, API/SDK/Platform, Data-Driven), AI PM (≥60%: LLM, RAG, Agent/Agentic, Evaluation, Orchestration, MLOps, Prompt Engineering, Vector DB, Fine-tuning), Leadership (≥60%: Cross-functional, Team leadership, Strategic planning, Executive communication, P&L/Revenue, Programme management, Influence without authority), Preferred (good-to-have: NPS, PLG, Developer experience, Internal tools, Workflow automation, Regulated industries, Healthcare/Fintech/Insurance, B2B/Enterprise).

**File 4: `.claude/skills/outreach-drafter/SKILL.md`**
Phase 2 scaffold only. When invoked, output Phase 2 stub message. Document: what it will do (LinkedIn DM, cold email, Day 0/4/10 sequences), voice requirements (MUST load brand-voice-v3.md + voice-lexicon-v3.md), brand constraints (no emojis, no hype language, no hedging). Output directory: `applications/[slug]/outreach/`. ~60 lines.

**File 5: `.claude/commands/apply.md`** ← most complex, ~300 lines
5-stage pipeline. Read `blueprint.md` for command formatting style. Key elements:
- Frontmatter: `description:` orchestration summary, `argument-hint: [JD URL or paste JD text]`
- Stage 0: URL (WebFetch) or paste → generate slug (`YYYY-MM-DD-[company]-[role]`, unknown company → `YYYY-MM-DD-unknown-co-[role]`) → mkdir → jd-raw.md → applications.json entry (status: `discovered`)
- Stage 1: Load `@.claude/agents/jd-fit-evaluator.md` → extract company/role/keywords/cover letter req → fit score → write jd.md
- Stage 2: 3 sequential WebSearch batches (Batch A: company+Glassdoor, B: role+comp, C: people+network) — **ALL in main thread, never Task sub-agents** — write research-brief.md
- Stage 3: Inline 3-perspective synthesis (Recruiter lens / HM lens / Domain Expert lens) → strategy-brief.md → **AskUserQuestion (3 options: Approved / Request changes / Skip)**
- Stage 4: cp cv-data.base.json → cv-data.json → Load `@.claude/agents/resume-optimizer.md` → guide tailoring → `node cv-generator/generate-cv.js cv-jack-[co]-[YYYY-MM] --data applications/[slug]/cv-data.json --output applications/[slug]/` → ATS check → ats-report.md
- Stage 5: write candidacy-brief.md → update applications.json (status: `strategy-approved`) → regenerate applications.md → summary output box

**File 6: `.claude/commands/prep.md`** ~100 lines
- Parse `[slug] --stage [type]`
- Unsupported stages (interview-1, interview-2, offer): output Phase 2 stub, stop
- Validate slug in applications.json (error if not found)
- Load: candidacy-brief.md + research-brief.md + professional-profile.json + `@.claude/agents/interview-drill-sergeant.md`
- Generate `applications/[slug]/interview-brief-phone-screen-[YYYY-MM-DD].md` using interview-brief-template.md
- Contents: company recap (5 facts), positioning + 90-sec opening, 3 STAR stories with trigger mapping, gap-handling scripts (top 2), 5 questions (Tier 1 recruiter-level), logistics checklist

**File 7: `docs/features/FEAT-000_job-application-pipeline/plan.md`**
Implementation blueprint record. Key sections: Technical Approach, Key Decisions table (12 rows — see blueprint plan for all decisions), New Files table (12 rows), Modified Files table (5 rows), Phase 2 Roadmap (5 items), Research References.

**File 8: `docs/features/FEAT-000_job-application-pipeline/README.md`**
Feature README with: status table, What's Built (Phase 1 + Phase 2 checklists), Quick Start (`/apply`, `/prep`), Pipeline Overview diagram, Manual Test Steps (6 scenarios: /apply URL, /apply paste, agency posting detection, /prep phone-screen, /prep unsupported stage, /prep unknown slug).

---

## Decisions Made This Session Not in Blueprint Plan

- **agents/README.md:** Added "Consultant Panel Architecture" section explaining the inline synthesis is not a multi-agent debate loop — that's Phase 2. Job Application Pipeline Agents placed as first section (before Core Agents).
- **jd-fit-evaluator.md output format:** Gap severity uses 🔴/🟡/⚪ emoji markers (readable in terminal).
- **resume-optimizer.md:** Added explicit "AI-Language Detection" section with signal patterns — this was implied in the blueprint but not explicitly specced.
- **outreach-coach.md:** Added "Multi-Touch Sequence Framework" section (Day 0/4/10 messaging strategy) and "Phase 2 Roadmap Notes" (5 tips for whoever builds it).
- **PROJECT.md:** Added a "Phase 2 Roadmap (FEAT-000 extensions)" sub-section with 5 items.
- **CLAUDE.md:** did NOT add /prep (already present from prior session). Added new skills to Repository Layout + Key References sections only.

---

## After Creating Remaining 8 Files

1. Verify: `git status --short` — should show 12 new untracked files + 5 modified
2. Quick sanity check: read `.claude/commands/apply.md` and confirm Stage 3 AskUserQuestion gate is present
3. Commit: `/commit` with message `feat: implement FEAT-000 Phase 2 — /apply + /prep commands + specialist agent suite (FEAT-000)`

---

## Reference Files (read only if needed to fill spec gaps)

- `docs/features/FEAT-000_job-application-pipeline/working/architecture.md` — ATS spec §6, stage-by-stage design §8
- `docs/features/FEAT-000_job-application-pipeline/working/recruitment-agent-design.md` — agent system prompts
- `.claude/commands/blueprint.md` — command formatting pattern for apply.md/prep.md
- `templates/` — strategy-brief, research-brief, candidacy-brief, interview-brief, jd templates (for stage output references in commands)

Do NOT read `data/professional-profile.json` or `data/cv-data.base.json` during the build — runtime inputs only.
