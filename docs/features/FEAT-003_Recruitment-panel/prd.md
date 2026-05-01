---
id: FEAT-003
title: Recruitment Panel
status: approved
created: 2026-03-30
updated: 2026-03-30
---

# FEAT-003: Recruitment Panel

## Problem Statement

the user's job application pipeline has single-agent reviewers (jd-fit-evaluator, resume-optimizer, interview-drill-sergeant) that run sequentially in the main thread. Each provides one perspective. There is no mechanism for parallel multi-perspective critique, no Devil's Advocate to stress-test claims, no SME to verify technical credibility, and no structured synthesis that surfaces disagreements between expert lenses.

The quality bar for FAANG and elite-tier applications is McKinsey PEI-level: stories must survive 20 minutes of deep probing. CVs must pass ATS signal density checks AND convince a hiring committee. Outreach must earn line 2 from line 1. Single-perspective review cannot catch what a multi-lens panel can.

## What We're Building

A reusable multi-persona critique engine invoked via `/panel` that:

1. Accepts any recruitment artifact (STAR story, CV, cover letter, cold outreach)
2. Spawns 3-5 independent expert personas as parallel sub-agents (mode-dependent roster)
3. Each persona evaluates independently through its unique lens — no cross-contamination
4. Collects structured outputs and runs a synthesis pass
5. Surfaces consensus issues, conflicts between personas, and priority actions
6. Adapts to any role type, seniority level, company context, and industry vertical

### Design Principles

- **Parallel-first** — personas run independently for uncontaminated perspectives; synthesis follows
- **Mode-specific rosters** — not all 5 personas run for every artifact type; reduces noise and cost
- **FAANG/McKinsey quality bar** — critique standard is elite-level hiring, not baseline acceptable
- **Advisory, not automated** — panel output is a deliverable; story bank edits require the user's confirmation gate
- **Context-parameterised** — behaviour adapts based on JD, sector, company stage, seniority target

## Architecture

### Components

```
.claude/commands/panel.md           ← Entry point: /panel command
.claude/skills/recruitment-panel/
  SKILL.md                          ← Orchestrator: context injection, fan-out, synthesis
.claude/agents/
  panel-career-coach.md             ← SOAR structure, story craft, voice
  panel-hiring-manager.md           ← Credibility, ownership, committee lens
  panel-devil-advocate.md           ← Stress-test, eloquence asymmetry, claims
  panel-recruiter.md                ← ATS signal density, skim test, keywords
  panel-sme.md                      ← Domain credibility, technical judgment (WebSearch)
```

### Flow

```
/panel [artifact]
  ↓
Command: gather context (mode, role, seniority, sector, JD/slug)
  ↓
SKILL.md: determine persona roster for mode
  ↓
Fan-out: spawn N parallel Agent invocations (Sonnet, medium thinking)
  ├─ Career Coach evaluates (Read)
  ├─ Hiring Manager evaluates (Read)
  ├─ Devil's Advocate evaluates (Read)
  ├─ Recruiter evaluates (Read)          ← mode-dependent
  └─ SME researches domain, then evaluates (Read, WebSearch)  ← mode-dependent
  ↓
Collect structured outputs (~150 words each)
  ↓
Main agent: synthesis pass
  ├─ Consensus issues (flagged by 2+ personas)
  ├─ Conflicts (where personas disagree)
  ├─ Priority actions (max 5, ranked)
  ├─ SOAR upgrade recommendation
  └─ Overall strength rating
  ↓
Present to the user → optional artifact revision with confirmation gate
```

### Two Operating Modes

**General Mode** (no slug, no JD):
- Story bank calibration, story audit, general quality improvement
- Reads `data/professional-profile.json` for stories
- SME uses story's `relevance_tags` to determine domain
- Recruiter excluded (no JD keywords to match)

**Application Mode** (slug or JD provided):
- Application-specific artifact stress-testing
- Loads JD, strategy-brief, research-brief from `applications/[slug]/`
- Full context injection to all personas
- SME gets domain context from JD + research-brief + WebSearch

### Mode-Specific Persona Rosters

| Mode | Personas |
|---|---|
| **star-story** | Career Coach, HM, Devil's Advocate, SME (if technical role) |
| **cv** | Recruiter, HM, Career Coach, Devil's Advocate |
| **outreach** | Recruiter, Devil's Advocate, Career Coach |
| **cover-letter** | Career Coach, HM, Devil's Advocate |
| **story-audit** | Career Coach, HM, Devil's Advocate, SME |

Override: the user can request all 5 for any mode.

## The 5 Personas

### 1. Career Coach
**Lens:** Story craft, SOAR structure, delivery quality, voice authenticity.

Evaluates against:
- **SOAR > STAR for senior roles.** Obstacle framing, not Task framing. Trigger conditions: senior IC+, organizational resistance, inherited situation, technical complexity.
- **Proportionality:** Situation/Obstacle 30-40% max, Action 50-60%, Result 10-20%.
- **McKinsey PEI dimensions:** Connection, Drive, Leadership, Growth.
- **Personal ownership:** "I" not "we" throughout action blocks.
- **Two-layer results:** Immediate metric + business consequence.
- **Verbal delivery:** Can it be told in under 3 minutes? Does it sound like the user speaking?
- **Decision reasoning:** Why this path over alternatives?

### 2. Hiring Manager
**Lens:** Would I trust this person to own this problem? Would I advocate in a hiring committee?

Evaluates against:
- **McKinsey PEI durability:** Must survive 10-20 minutes of deep probing.
- **Seniority calibration:** Does scope/complexity match L5+? Multi-team, ambiguity, influence?
- **Two-layer results:** Layer 2 volunteered, not prompted.
- **Decision reasoning:** Trade-offs considered and rejected — not just "I did X and it worked."
- **Committee lens:** Would this evidence survive a hiring committee packet?
- **Probing predictions:** What follow-up questions does this story invite?

### 3. Devil's Advocate
**Lens:** Skeptic, stress-tester, alternative interpreter.

Evaluates against:
- **Eloquence asymmetry:** Generate both strongest pro-interpretation and strongest con-interpretation. Flag when con is equally or more plausible. (From deception detection research: truth-tellers find pro-arguments easier; exaggerators have equal fluency both ways.)
- **6 failure modes:** "we" not "I", weak results, over-rehearsed, rambling (>2.5min), question misalignment, wrong example for role.
- **Decision-maker verification:** "I decided" vs "I contributed" vs "I was there."
- **Red flag surfacing:** What alternative interpretation makes the candidate look less capable?
- **Follow-up vulnerability:** What questions does this invite that can't be answered well?
- **Credit verification:** Is credit being implicitly claimed that isn't clearly earned?

### 4. Recruiter
**Lens:** ATS signal density + 30-second skim test + keyword alignment.

Evaluates against:
- **Signal density:** (skills + quantified outcomes + company brand + domain keywords) / word count.
- **30-second skim test:** First bullet on most recent role = dominant signal.
- **Auto-reject signals:** Missing title match, below experience threshold, knockout misalignment.
- **Keyword placement:** Top 3 JD requirements in experience bullets (not just skills section).
- **Seniority signal:** Formatting, language, and scope match the target level?
- **The 25% test:** 75% of applications are rejected by ATS. Is this artifact in the top 25%?

### 5. Subject Matter Expert (SME)
**Lens:** Technical/functional credibility for the specific domain.

**Tools:** Read, WebSearch (self-researches domain norms before evaluating).

Evaluates against:
- **System understanding:** Can they explain WHY that architectural/technical choice?
- **Translation ability:** Can they explain a technical constraint to a CFO in 30 seconds?
- **Data fluency:** SQL, A/B testing, analytics — used directly, not "worked with analysts."
- **Method rationale:** "Why this approach" explained, not just "what we did."
- **Trade-off awareness:** Chose X over Y because... (judgment, not just execution).
- **Domain-specific terms:** Industry terminology that may be probed in interviews.

## Output Format

### Per-Persona Output (~150 words)

```
## [Persona Name]
**Verdict:** Strong / Developing / Needs Revision
**Top issues:** (max 3, each 1-2 sentences)
**What works:** (max 2, each 1 sentence)
**Priority rewrite:** (one specific suggestion — show the fix, not just the problem)
```

### Synthesis Output

```
## Panel Synthesis
**Consensus:** (issues flagged by 2+ personas)
**Conflicts:** (where personas disagree — flag for the user to decide)
**Priority actions:** (max 5, ranked)
**SOAR upgrade:** (yes/no + rationale)
**Overall strength:** Weak / Developing / Strong / Elite
```

## Mode Rubrics (inline in SKILL.md)

### star-story
- SOAR proportionality (30-40% setup max, 50-60% action)
- Two-layer results (immediate metric + business consequence)
- McKinsey PEI durability (survives 10+ minutes probing)
- Probing predictions (what follow-ups does this invite?)
- Personal ownership ("I" not "we")

### cv
- Signal density per line (target 2-3 concrete signals per bullet)
- ATS keyword alignment (exact JD phrases + semantic variants)
- Section ordering and hierarchy
- 30-second skim test (first impressions)
- Seniority signal match

### outreach
- Hook criteria (line 1 earns line 2; specific to THIS person/company)
- Claim-to-proof ratio (every claim has immediate evidence)
- CTA specificity (low-friction, time-bound ask)
- Mobile readability (short enough to read on phone)
- Voice check (sounds like the user, not a template)

### cover-letter
- Argument structure (not just CV in prose)
- Specificity (references company, role, and why NOW)
- Voice (brand voice rules apply; zero em dashes)
- Length discipline
- Credibility anchoring (claims grounded in evidence)

### story-audit
- Batch evaluation across multiple stories
- FAANG dimension coverage check
- Thin dimension identification (failure/recovery, conflict)
- Cross-story consistency
- Gap analysis (what dimensions lack story coverage?)

## Integration Points

| System | Relationship |
|---|---|
| `/apply` Stage 3 | Existing inline panel stays. `/panel` optionally invoked post-strategy-gate for deeper critique. |
| `/prep` | Panel output can inform interview brief story selection. Not auto-integrated in Phase 1. |
| `professional-profile.json` | READ-ONLY. Panel critique may lead to edits — requires explicit the user confirmation gate. |
| `applications/[slug]/` | Application mode reads JD, strategy-brief, research-brief for context injection. |

## Company Mode Handling

Company context (Amazon, Meta, Google, AI-native, etc.) is passed as a context variable, not a separate mode switch. Each persona interprets through its own lens:

- **Recruiter:** Checks LP keyword density for Amazon, scale metrics for Meta
- **HM:** Probes with LP-specific follow-ups for Amazon, committee packet clarity for Meta
- **Career Coach:** Enforces "I" language (80/20) for Amazon, SOAR for all senior roles
- **Devil's Advocate:** Tests bar-raiser durability for Amazon, committee packet survival for Google
- **SME:** Evaluates against company-specific PM bar

## Error Handling

- **1 persona Task fails:** Synthesize from remaining. Note: "[Persona] timed out — [lens] not evaluated in this pass."
- **2+ persona Tasks fail:** Report error, suggest re-running.
- **No JD in application mode:** Fall back to general mode with warning.
- **Story ID not found:** Report error with available story IDs.

## Post-Panel Workflow

Panel output is advisory. Next steps:

1. **Jack reviews** individual outputs + synthesis
2. **Decides what to adopt** from the recommendations
3. **Story bank edits:** Main agent proposes specific JSON edits to `professional-profile.json` → the user confirms each edit (confirmation gate, not automatic)
4. **CV edits:** Go directly to `applications/[slug]/cv-data.json` (mutable)
5. **Re-run:** the user can request another pass after revisions; new version evaluated on own merits

## Constraints

- Panel personas MUST evaluate independently — no cross-contamination of verdicts
- Panel output MUST NOT automatically edit `professional-profile.json` or `cv-data.base.json`
- Each persona output MUST be concise (~150 words) — not essays
- Synthesis MUST surface conflicts, not just consensus
- SME MUST self-research domain context before evaluating (WebSearch phase)
- All personas MUST evaluate against world-class standards (FAANG/McKinsey), not baseline acceptable

## Build Sequence

1. SKILL.md orchestration spec ← CHECKPOINT
2. panel-career-coach.md ← CHECKPOINT
3. panel-hiring-manager.md ← CHECKPOINT
4. panel-devil-advocate.md ← CHECKPOINT
5. panel-recruiter.md ← CHECKPOINT
6. panel-sme.md ← CHECKPOINT
7. /panel command ← CHECKPOINT
8. Calibration with 3 real stories ← CHECKPOINT
9. Optional: /apply Stage 3 integration

## Open Questions (All Resolved)

| # | Question | Decision |
|---|---|---|
| 1 | Agent scope | Project-scoped (.claude/agents/) |
| 2 | Task parallelism | Parallel Agent invocations, Sonnet (medium thinking) |
| 3 | Persona roster | Mode-specific (not always all 5) |
| 4 | Rubric location | Inline in SKILL.md |
| 5 | SME research | WebSearch directly on SME agent |
| 6 | Command name | /panel |
| 7 | Output format | Individual (~150 words) + synthesis |
| 8 | SOAR flagging | Always surface when applicable |
| 9 | Post-panel edits | Advisory; the user confirmation gate for story bank |
| 10 | Company modes | Context variable, not separate switches |
| 11 | Iteration | Simple re-run; new versions on own merits |
| 12 | Error handling | 1 fail = continue; 2+ = report + re-run |
| 13 | CLAUDE.md | Remove outdated WebSearch constraint |

## Related Documents

- [recruitment-panel-brief.md](./recruitment-panel-brief.md) — Original design brief from Claude Desktop
- [research-panel-design-2026-03-30.md](./research-panel-design-2026-03-30.md) — Research findings (SOAR, McKinsey PEI, FAANG bar, ATS, multi-agent design)
- [handover.md](./handover.md) — Previous session: story bank calibration (story accuracy now FAANG-safe)
- `docs/features/FEAT-000_job-application-pipeline/working/recruitment-best-practices.md` — 10 recruitment learnings from panel audit
- `docs/features/FEAT-000_job-application-pipeline/working/recruitment-agent-design.md` — Original agent architecture and FAANG company modes
