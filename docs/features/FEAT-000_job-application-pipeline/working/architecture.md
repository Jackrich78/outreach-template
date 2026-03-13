# Architecture Decisions: FEAT-000 Job Application Pipeline

**Created:** 2026-03-09
**Purpose:** Technical decisions, design rationale, and component specifications for future agents building this feature.

---

## 1. Pipeline Overview

The `/apply` command is the single entry point. It orchestrates all pipeline stages. Jack stays in control via a **review gate** at the strategy brief stage — nothing is generated until he approves the approach.

```
Jack types: /apply [pastes JD]
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│  STAGE 1: JD INTAKE + PARSE                                 │
│  Extract: company, role title, role type (perm/contract),   │
│  seniority, 20–25 keywords, required vs preferred,          │
│  implied requirements (what the JD signals but doesn't say) │
│  → Save: applications/[slug]/jd.md                          │
│  → Save: applications/[slug]/jd-brief.md                    │
│  → Create entry in applications.json (status: discovered)   │
└──────────────────────────┬──────────────────────────────────┘
                           │
    ▼
┌─────────────────────────────────────────────────────────────┐
│  STAGE 2: PARALLEL RESEARCH                                 │
│  Thread A: Company intelligence                             │
│    - Funding, valuation, headcount, product, recent news    │
│    - Leadership team (CEO, hiring manager if known)         │
│    - Competitive position, customer base                    │
│  Thread B: Role intelligence                                │
│    - What this role actually means in this company          │
│    - Team structure signals, mandate, success metrics       │
│    - Compensation benchmarks (Glassdoor, Levels.fyi)       │
│  Thread C: People + network                                 │
│    - Hiring manager: name, background, LinkedIn signals     │
│    - Recruiter background (if external)                     │
│    - Jack's connections at this company (manual input)      │
│    - Mutual connections via mutual friend network           │
│  NOTE: All research runs in main thread (WebSearch)         │
│  → Save: applications/[slug]/research-brief.md             │
│  → Update applications.json (status: researched)           │
└──────────────────────────┬──────────────────────────────────┘
                           │
    ▼
┌─────────────────────────────────────────────────────────────┐
│  STAGE 3: STRATEGY BRIEF + REVIEW GATE                     │
│  Synthesize research into:                                  │
│    - Positioning angle (1 sentence: "I am the person who…") │
│    - Killer differentiator (what Jack has that others don't) │
│    - 25 target keywords (ranked by ATS priority)            │
│    - STAR stories to highlight (from professional-          │
│      profile.json — matched by relevance_tags)              │
│    - CV sections needing update (with suggested copy)       │
│    - Outreach recommendation: yes/no + approach             │
│    - Role type framing: perm (leadership) vs contract       │
│      (delivery speed)                                        │
│  → Save: applications/[slug]/strategy-brief.md             │
│  *** JACK REVIEWS AND APPROVES BEFORE PROCEEDING ***       │
│  → Update applications.json (status: strategy-approved)    │
└──────────────────────────┬──────────────────────────────────┘
                           │ (Jack approves)
    ▼
┌─────────────────────────────────────────────────────────────┐
│  STAGE 4: CV GENERATION                                     │
│  1. Copy cv-data.base.json → applications/[slug]/cv-data.json│
│  2. Apply strategy brief changes to cv-data.json            │
│     - Update title, aboutMe, coreSkills, additionalSkills   │
│     - Update/add experience bullets (STAR-aligned)          │
│  3. Run: node cv-generator/generate-cv.js [name]            │
│     --output applications/[slug]/                           │
│  4. Run ATS keyword checker script                          │
│     → Report match % + missing high-priority keywords       │
│  5. If match <70%: suggest additional keywords to add        │
│  → Save: applications/[slug]/cv-[company]-[date].docx       │
│  → Save: applications/[slug]/ats-report.md                  │
└──────────────────────────┬──────────────────────────────────┘
                           │
    ▼
┌─────────────────────────────────────────────────────────────┐
│  STAGE 5: LOG + OPTIONAL OUTPUTS                           │
│  - Update applications.json (status: applied + metadata)   │
│  - Regenerate applications.md                               │
│  Optional (on request):                                     │
│    - /outreach → LinkedIn DM + cold email drafts            │
│    - /interview-prep → STAR mapping + Q&A from research     │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Decision: cv-generator as a Claude Skill

**Decision:** Create `.claude/skills/cv-generator/SKILL.md` as a wrapper skill.

**Rationale:** The generator is a Node.js script — it needs human-readable documentation so any Claude agent (or future Claude session) knows: where it lives, how to invoke it, what inputs it needs, what outputs it produces, common tailoring patterns, and error handling. Without this skill, each session rediscovers how to use it.

**What the skill documents:**
- Absolute path to generate-cv.js
- Input: cv-data.json structure (all fields, with descriptions)
- Output: DOCX location and naming convention
- How to invoke: `node /Users/builder/dev/content-creation/cv-generator/generate-cv.js [output-name] [--output path]`
- Common tailoring changes by scenario (keyword focus, leadership framing, contract framing)
- Known limitations (bullet colour = black not teal)
- ATS compliance notes

**Required code change:** Add `--output [directory]` flag to generate-cv.js so CVs are saved to `applications/[slug]/` not `cv-generator/`.

**Build using:** `/create-specialist` workflow per project standards.

---

## 3. Decision: cv-data.base.json as master template

**Decision:** Create `cv-generator/cv-data.base.json` from `cv-data.json.bak` (pre-Feedzai original) as the starting point for all future applications.

**Rationale:** Currently cv-data.json is the Feedzai-tailored version. If a new application starts from this, it will have Feedzai-specific language. We need a clean, un-tailored master.

**Workflow:**
1. Each new application copies cv-data.base.json to applications/[slug]/cv-data.json
2. Strategy brief changes are applied to the copy
3. Generator reads from applications/[slug]/cv-data.json with --output flag
4. cv-data.base.json is never modified by the pipeline

**Open question:** Is cv-data.json.bak the right base, or does Jack want to do a clean pass first? (See PRD open questions.)

---

## 4. Decision: Research pipeline runs in main thread

**Decision:** All WebSearch calls run in the main Claude Code thread, not in background sub-agents.

**Rationale (confirmed from FEAT-015 sessions):** Background agents invoked via Task tool have WebSearch auto-denied — the prompt appears as "unavailable" in background context. This is a permission model constraint in Claude Code.

**Implication:** The research pipeline makes 3 parallel WebSearch calls from the main thread (company, role, people). This still achieves parallelism within a single response turn. Total research time: ~5–10 minutes.

**Future re-evaluation:** If permission model changes (e.g. `bypassPermissions` mode confirmed to work), research could be delegated to Task sub-agents for true background parallel execution. Monitor this.

---

## 5. Decision: Professional-profile.json as the skills/stories source

**Decision:** `data/professional-profile.json` is the authoritative source for STAR story matching in the pipeline. `linkedin-experience-profile.md` is legacy narrative and not the primary source.

**Rationale:** professional-profile.json already has:
- 16 STAR stories with `keywords[]` and `relevance_tags[]`
- Machine-readable structure (JSON not prose)
- Consistent IDs (story-001 to story-016) for reference
- 10 skill categories with levels

**How the pipeline uses it:**
1. Strategy brief: filter stories by `relevance_tags` matching role domain → present top 3–5 for Jack's reference
2. CV tailoring: use story `result` fields (quantified outcomes) as bullet source material
3. Interview prep: map stories to predicted Q&A patterns

**Enhancement needed (Phase 2):** Build a skills-to-stories index. Each skill category should list which story IDs demonstrate it. Makes matching faster.

---

## 6. ATS Keyword Checker — Technical Spec

**What it does:**
1. Reads keyword list from `applications/[slug]/jd-brief.md`
2. Reads cv-data.json from `applications/[slug]/cv-data.json`
3. For each keyword: counts occurrences (case-insensitive) across all text fields
4. Reports: match %, list of matched keywords, list of missing high-priority keywords

**Implementation options:**
- Option A: Node.js script (consistent with existing stack, no new dependencies)
- Option B: Python script (richer text processing libraries)
- Option C: Inline Claude analysis (no script needed — Claude reads both files and reports)

**Recommendation:** Option C for MVP (zero implementation effort, Claude reads both files and reports inline). Option A (Node.js) for Phase 2 when we want persistent scripts and CI integration.

---

## 7. Application Tracker — Technical Spec

**applications.json** — schema defined in PRD. Updated at each pipeline stage.

**applications.md** — auto-generated from JSON. Should contain:
```markdown
# Job Applications

*Last updated: 2026-03-09*

## Summary
- **Total:** 3 | **Active:** 2 | **Interviews:** 1 | **Offers:** 0
- **Response rate:** 33% (1/3 applications → interview)

## Pipeline

| Company | Role | Status | Applied | ATS% | Source |
|---------|------|--------|---------|------|--------|
| Feedzai | Senior Product Lead | applied | 2026-02-08 | - | referral |
| ...     | ...  | ...    | ...     | ...  | ...    |

## Detailed Log
[One section per application with full details]
```

**Regeneration:** Run after every status update. Claude reads applications.json and overwrites applications.md.

---

## 8. `/apply` Command Design

**File:** `.claude/commands/apply.md`

**Interface:**
```
/apply
[paste JD here — or type company name and role if JD not available]
```

**Optional flags (future):**
```
/apply --company "Stripe" --role "Senior PM, Payments" --type contract
/apply --jd applications/stripe-senior-pm/jd.md  (if already saved)
```

**Command structure (pseudo-code):**
```
1. Receive JD content
2. Parse JD → create slug → save jd.md + jd-brief.md
3. Create applications/[slug]/ directory
4. Add to applications.json (status: discovered)
5. Run parallel research (WebSearch × 3)
6. Save research-brief.md
7. Synthesize strategy brief → save strategy-brief.md
8. PRESENT TO JACK: "Here's your strategy brief. Review and approve to proceed."
9. On approval:
   a. Copy cv-data.base.json → applications/[slug]/cv-data.json
   b. Apply strategy brief changes (guided edits with Jack)
   c. Run generator → save DOCX to applications/[slug]/
   d. Run ATS check → save ats-report.md
   e. Update applications.json (status: applied or strategy-approved)
   f. Offer: /outreach [slug] or /interview-prep [slug]
```

---

## 9. New Skills to Build

All skills built using `/create-specialist` workflow.

| Skill | File | Purpose | Phase |
|---|---|---|---|
| cv-generator | `.claude/skills/cv-generator/SKILL.md` | Wrapper for generate-cv.js — invocation, inputs, outputs, tailoring patterns | 1 |
| job-researcher | `.claude/skills/job-researcher/SKILL.md` | Company + role + people research methodology, WebSearch query patterns | 1 |
| ats-checker | `.claude/skills/ats-checker/SKILL.md` | Keyword matching logic, ATS rules, PM-specific keyword lists | 2 |
| outreach-drafter | `.claude/skills/outreach-drafter/SKILL.md` | LinkedIn DM + cold email templates, personalization patterns | 1 |

---

## 10. Code Changes Required

| File | Change | Priority |
|---|---|---|
| `cv-generator/generate-cv.js` | Add `--output [directory]` argument support | Phase 1 |
| `cv-generator/cv-data.base.json` | Create from cv-data.json.bak (or clean pass) | Phase 1 |
| `applications/` | Create directory with applications.json + applications.md | Phase 1 |
| `.claude/commands/apply.md` | New command file | Phase 1 |
| `.claude/skills/cv-generator/SKILL.md` | New skill | Phase 1 |
| `.claude/skills/job-researcher/SKILL.md` | New skill | Phase 1 |
| `.claude/skills/outreach-drafter/SKILL.md` | New skill | Phase 1 |
