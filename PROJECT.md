---
updated: 2026-03-13T00:00:00Z
version: 0.3.0
status: Active
---

# jacks-outreach — Project Plan

## Vision

AI-orchestrated outreach hub. Primary use: job search pipeline (FEAT-000) — JD intake, company research,
strategy gating, CV generation, and application tracking. Secondary: BD and partnership outreach (future).

## Current State

**Version:** 0.3.0
**Phase:** Phase 2 complete — /apply + /prep commands + specialist agent suite

### Active Features
- **FEAT-000: Job Application Pipeline** — Phase 2 complete (full pipeline operational)
  - `/apply`: 5-stage JD → research → strategy gate → CV → track
  - `/prep`: Phone-screen brief generator (interview-1/2/offer: Phase 2)
  - Agent suite: jd-fit-evaluator, resume-optimizer, interview-drill-sergeant, outreach-coach (scaffold)
  - Skills: job-researcher, ats-checker, outreach-drafter (scaffold)
  - Spec: `docs/features/FEAT-000_job-application-pipeline/prd.md`

### Capabilities (Live)
- Data files: `data/professional-profile.json` (18 STAR stories), `data/cv-data.base.json`
- CV generator: `cv-generator/generate-cv.js` (Node.js DOCX, npm install required once)
- Application tracker: `applications/applications.json` + Feedzai worked example
- Brand identity: `content/` (voice, archetypes, audiences, pillars, lexicon)
- Pipeline templates: `templates/` (9 blank templates for all pipeline stages)
- Outreach placeholder: `outreach/README.md` (BD/partnerships/speaking — future FEAT)

## Roadmap

### FEAT-000: Job Application Pipeline
- [x] Base assets finalised (`cv-data.base.json`, `professional-profile.json`)
- [x] Runtime structure set up (`data/`, `cv-generator/`, `applications/`, `content/`, `templates/`)
- [x] Worked example committed (`applications/feedzai-senior-product-lead-2026-02/`)
- [x] `/apply` command — 5-stage pipeline orchestrator (JD → research → strategy gate → CV → track)
- [x] `/prep` command — interview brief generator (Phase 1: phone-screen only)
- [x] Recruitment agent suite (Phase 1):
  - [x] JD Fit Evaluator (0–100 fit score + Apply/Tweak/Skip)
  - [x] Resume Optimizer (ATS-aware bullet rewrites, keyword gap analysis)
  - [x] Interview Drill Sergeant (phone-screen simulation + coaching)
  - [x] Outreach Coach (Phase 2 scaffold — voice rules documented)
  - [ ] Offer & Negotiation Advisor (future)
- [x] Skills: job-researcher, ats-checker, outreach-drafter (scaffold)

### Phase 2 Roadmap (FEAT-000 extensions)
- [ ] Full `/panel` command — consultant team debate loops
- [ ] Outreach stage in `/apply` — LinkedIn DM + cold email
- [ ] `/prep --stage interview-1, interview-2, offer`
- [ ] LinkedIn network scan (manual input or LinkedIn MCP)
- [ ] ATS checker as persistent Node.js script

### Future
- [ ] FEAT-001: BD / Partnership Outreach — structure and workflow for non-job outreach campaigns

## Key Files

| File | Role |
|------|------|
| `CLAUDE.md` | Startup hub: Jack's identity, key conventions, brand voice rules, session context table |
| `data/professional-profile.json` | Master KB — 18 STAR stories. **READ-ONLY** |
| `data/cv-data.base.json` | Base CV template. **READ-ONLY** — always copy per application |
| `cv-generator/generate-cv.js` | DOCX generator — invoke from project root |
| `applications/applications.json` | Application tracker — source of truth |
| `applications/feedzai-*/` | Worked example (reference for quality bar) |
| `content/brand-voice-v3.md` | Voice rules — load JIT for writing tasks |
| `templates/` | 9 blank pipeline templates |
| `.claude/commands/apply.md` | 5-stage application pipeline |
| `.claude/commands/prep.md` | Interview brief generator |
| `.claude/agents/jd-fit-evaluator.md` | JD fit scoring (0-100) — Stage 1 of /apply |
| `.claude/agents/resume-optimizer.md` | CV tailoring + ATS rewrites — Stage 4 of /apply |
| `.claude/agents/interview-drill-sergeant.md` | Mock interview coaching — used by /prep |
| `.claude/skills/job-researcher/SKILL.md` | Research methodology — Stage 2 of /apply |
| `.claude/skills/ats-checker/SKILL.md` | ATS evaluation — Stage 4 of /apply |

## Architecture

```
/apply [JD] → Stage 0: Setup (slug + folder)
            → Stage 1: JD Parse + Fit Score (jd-fit-evaluator agent)
            → Stage 2: Research (WebSearch, main thread — 3 batches)
            → Stage 3: Consultant Panel + Strategy Brief [REVIEW GATE]
            → Stage 4: CV Generation (resume-optimizer + cv-generator)
            → Stage 5: Track + Candidacy Brief

/prep [slug] --stage phone-screen
            → Load candidacy-brief.md + professional-profile.json
            → interview-drill-sergeant coaching context
            → Generate interview-brief-phone-screen-[date].md
```

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Research in main thread | WebSearch in main thread, not sub-agents | Sub-agents have WebSearch auto-denied |
| Strategy gate | Hard stop at Stage 3 | No CV or outreach until Jack approves narrative |
| Base CV read-only | Never edit cv-data.base.json | Always copy → slug/cv-data.json to tailor |
| Application slug | `YYYY-MM-DD-[company]-[role]` | Date-prefixed for chronological sorting |
| Outreach scope | Placeholder only for now | Jobs pipeline is priority; BD is future FEAT |
