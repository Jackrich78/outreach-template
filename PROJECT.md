---
updated: 2026-03-13T00:00:00Z
version: 0.2.0
status: Active
---

# jacks-outreach — Project Plan

## Vision

AI-orchestrated outreach hub. Primary use: job search pipeline (FEAT-000) — JD intake, company research,
strategy gating, CV generation, and application tracking. Secondary: BD and partnership outreach (future).

## Current State

**Version:** 0.2.0
**Phase:** Structure complete — pipeline commands to build

### Active Features
- **FEAT-000: Job Application Pipeline** — Phase 1 complete (base assets, structure, worked example)
  - Phase 2: `/apply` and `/prep` commands (next `/build` session)
  - Spec: `docs/features/FEAT-000_job-application-pipeline/working/recruitment-agent-design.md`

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
- [ ] `/apply` command — 5-stage pipeline orchestrator (JD → research → strategy gate → CV → track)
- [ ] `/prep` command — day-before interview brief generator (`/prep [slug] --stage [type]`)
- [ ] Recruitment agent suite:
  - [ ] JD Fit Evaluator (0–100 fit score)
  - [ ] Resume & LinkedIn Optimizer (ATS keyword matching)
  - [ ] Interview Drill Sergeant (simulation + coaching)
  - [ ] Outreach & Networking Coach (LinkedIn DM + cold email)
  - [ ] Offer & Negotiation Advisor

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
| `docs/features/FEAT-000_.../working/recruitment-agent-design.md` | Spec for `/apply` + `/prep` |

## Architecture

```
/apply (coming) → Stage 1: JD Parse → Stage 2: Research (WebSearch, main thread)
               → Stage 3: Strategy Brief [REVIEW GATE] → Stage 4: CV Generation
               → Stage 5: Log + Optional Outputs

/prep  (coming) → Load candidacy-brief.md + professional-profile.json
               → Generate interview-brief-[stage]-[date].md
```

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Research in main thread | WebSearch in main thread, not sub-agents | Sub-agents have WebSearch auto-denied |
| Strategy gate | Hard stop at Stage 3 | No CV or outreach until Jack approves narrative |
| Base CV read-only | Never edit cv-data.base.json | Always copy → slug/cv-data.json to tailor |
| Application slug | `[company]-[role]-[YYYY-MM]` | Sortable, unambiguous, consistent |
| Outreach scope | Placeholder only for now | Jobs pipeline is priority; BD is future FEAT |
