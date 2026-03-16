# FEAT-000 — Job Application Pipeline

> AI-orchestrated application system: JD parse, company research, strategy review, CV generation, ATS scoring, interview prep. Jack's job search command centre.

---

## Status

| Field | Value |
|-------|-------|
| Phase | Phase 2 Complete |
| Last Updated | 2026-03-13 |
| PRD | [prd.md](./prd.md) |
| Plan | [plan.md](./plan.md) |
| Handover | [handover.md](./handover.md) |

---

## What's Built

### Phase 1 — Foundation (complete)

- [x] Repository structure: `applications/`, `data/`, `templates/`, `content/`
- [x] Master tracker: `applications/applications.json` + auto-generated `applications.md`
- [x] Base CV template: `data/cv-data.base.json` (read-only)
- [x] Master story bank: `data/professional-profile.json` (18 STAR stories, read-only)
- [x] CV generator: `cv-generator/generate-cv.js` (Node.js DOCX generator)
- [x] 9 pipeline templates in `templates/`
- [x] Brand voice guides in `content/`
- [x] First application: `applications/feedzai-senior-product-lead-2026-02/` (quality bar)

### Phase 2 — Pipeline Commands + Agents (complete)

- [x] `/apply` command — full 5-stage orchestration pipeline
- [x] `/prep` command — phone-screen brief generator
- [x] `jd-fit-evaluator` agent — fit scoring, gap severity, Apply/Tweak/Skip
- [x] `resume-optimizer` agent — ATS-aware bullet rewrites, AI-language detection
- [x] `interview-drill-sergeant` agent — phone-screen coaching, STAR scoring
- [x] `outreach-coach` agent — Phase 2 scaffold
- [x] `job-researcher` skill — 3-batch research methodology + query sets
- [x] `ats-checker` skill — 5-dimension ATS evaluation + PM keyword library
- [x] `outreach-drafter` skill — Phase 2 scaffold

### Phase 3 — Roadmap (not yet implemented)

- [ ] `/panel` command — multi-agent consultant debate loop
- [ ] Outreach stage in `/apply` — LinkedIn DM + cold email sequences
- [ ] `/prep --stage interview-1`, `interview-2`, `offer`
- [ ] LinkedIn network scan (requires manual input or LinkedIn MCP)
- [ ] ATS checker as persistent Node.js script

---

## Quick Start

### Run a full application

```
/apply [paste JD text or provide JD URL]
```

Pipeline: Stage 0 (setup) → Stage 1 (JD parse + fit score) → Stage 2 (research) → Stage 3 (strategy brief + **review gate**) → Stage 4 (CV generation + ATS check) → Stage 5 (candidacy brief + tracking)

**Hard stop at Stage 3.** Jack must approve the strategy brief before CV generation proceeds.

### Generate interview prep

```
/prep [slug] --stage phone-screen
```

Validates the application exists, loads candidacy brief + research + story bank, generates `applications/[slug]/interview-brief-phone-screen-[YYYY-MM-DD].md`.

---

## Pipeline Overview

```
/apply [JD]
  │
  ├─ Stage 0: Setup
  │   └─ Generate slug · create folder · write jd-raw.md · add to applications.json (discovered)
  │
  ├─ Stage 1: JD Parse + Fit Score
  │   └─ Load @jd-fit-evaluator · extract keywords + requirements · score 0–100 · write jd.md
  │
  ├─ Stage 2: Research (3 WebSearch batches — main thread)
  │   ├─ Batch A: Company deep-dive (news, Glassdoor, tech stack)  ← skip if company unknown
  │   ├─ Batch B: Role intelligence (comp, org structure, PM expectations)
  │   └─ Batch C: Network + people signals → write research-brief.md (status: researched)
  │
  ├─ Stage 3: Consultant Panel + Strategy Brief ◀ GATE (Jack approves before proceeding)
  │   └─ 3-lens synthesis · 25 target keywords · story selection · write strategy-brief.md
  │
  ├─ Stage 4: CV Generation + ATS
  │   └─ cp cv-data.base.json · load @resume-optimizer · tailor · generate DOCX · ATS check · write ats-report.md
  │
  └─ Stage 5: Track + Candidacy Brief
      └─ write candidacy-brief.md · update applications.json (strategy-approved) · regenerate applications.md

/prep [slug] --stage phone-screen
  └─ Validate slug · load candidacy-brief + research-brief + story bank · write interview-brief-phone-screen-[date].md
```

---

## Manual Test Steps

Complete these 6 scenarios to verify the pipeline works end-to-end.

---

### Scenario 1: `/apply` with a URL

**Setup:** Find a real job posting URL (LinkedIn or company careers page).

**Run:**
```
/apply https://[job-posting-url]
```

**Verify:**
- [ ] `applications/[slug]/` folder created with correct slug format (`YYYY-MM-DD-[company]-[role]`)
- [ ] `jd-raw.md` written with source URL preserved
- [ ] `jd.md` structured with all template sections populated
- [ ] Fit score surfaced (0–100) with Apply/Tweak/Skip recommendation
- [ ] Cover letter flag noted (required / not required)
- [ ] Research batches run (4–6 + 3–4 + 2–3 searches visible in output)
- [ ] `research-brief.md` written with all template sections
- [ ] Consultant panel perspectives present (3 lenses visible in output)
- [ ] `strategy-brief.md` written
- [ ] AskUserQuestion gate fires with 3 options
- [ ] After approval: cv-data.json copied, DOCX generated, ATS score in output
- [ ] `ats-report.md` written
- [ ] `candidacy-brief.md` written
- [ ] `applications.json` updated (status: `strategy-approved`, fitScore and atsScore populated)
- [ ] `applications.md` regenerated

---

### Scenario 2: `/apply` with pasted JD

**Setup:** Copy a full job description as text.

**Run:**
```
/apply [paste full JD text]
```

**Verify:**
- [ ] Pipeline runs identically to Scenario 1
- [ ] No URL in jd-raw.md (source noted as "pasted")
- [ ] Slug generated correctly from pasted text (company and role extracted)

---

### Scenario 3: Agency posting detection

**Setup:** Find a JD posted by a recruitment agency where the employer is not named.

**Run:**
```
/apply [agency JD URL or paste]
```

**Verify:**
- [ ] Company identity resolution runs (1–2 searches to identify real employer)
- [ ] If unresolved: slug uses `YYYY-MM-DD-unknown-co-[role-slug]` format
- [ ] research-brief.md opens with "Real employer unknown — Batch A company research skipped"
- [ ] Batch A is skipped; Batches B and C run normally
- [ ] Gap-flagging language appears for missing company data

---

### Scenario 4: `/prep` — phone-screen brief

**Prerequisites:** A completed application with status `strategy-approved` or later.

**Run:**
```
/prep [slug] --stage phone-screen
```

**Verify:**
- [ ] Slug validated against `applications.json` (no error)
- [ ] `applications/[slug]/interview-brief-phone-screen-[YYYY-MM-DD].md` created
- [ ] 5 company facts present
- [ ] 90-second opening written
- [ ] 3 STAR stories mapped to question types with S/A/R breakdown
- [ ] 2 gap-handling scripts with scripted language (not just frameworks)
- [ ] 5 interviewer questions present
- [ ] Logistics checklist present

---

### Scenario 5: `/prep` with unsupported stage

**Run:**
```
/prep [slug] --stage interview-1
```

**Verify:**
- [ ] Clear "Phase 2 — not yet implemented" message output
- [ ] Pipeline stops — no brief generated
- [ ] Message mentions phone-screen as the supported alternative

---

### Scenario 6: `/prep` with unknown slug

**Run:**
```
/prep nonexistent-slug-2026-03 --stage phone-screen
```

**Verify:**
- [ ] Error message: "Application 'nonexistent-slug-2026-03' not found in applications.json"
- [ ] Pipeline stops cleanly — no files created

---

## Quality Bar

Compare all outputs to `applications/feedzai-senior-product-lead-2026-02/` — this was built manually before the pipeline existed and represents the target artifact quality:

- `jd.md` — structured, all sections, keyword lists clean
- `research-brief.md` — company intelligence with sources cited
- `strategy-brief.md` — positioning angle + story selection + CV modifications
- `cv-data.json` — tailored from base, no structural changes
- `cv-jack-feedzai-2026-02.docx` — generated DOCX
- `candidacy-brief.md` — full interview playbook
