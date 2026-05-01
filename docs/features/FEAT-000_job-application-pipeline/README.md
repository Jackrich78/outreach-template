# FEAT-000: Job Application Pipeline

The core pipeline. Everything in this repo is built around `/apply` and `/prep`.

---

## What it does

### `/apply` — Full application pipeline

Paste a job description and the pipeline runs 5 stages automatically:

| Stage | What happens |
|-------|-------------|
| **1 — JD Parse + Fit Score** | Parses the JD. jd-fit-evaluator agent scores fit 0–100, surfaces gaps, and gives Apply/Tweak/Skip recommendation. |
| **2 — Research** | WebSearch runs 3 batches: company intelligence, role signals, people/network. Outputs `research-brief.md`. |
| **3 — Strategy Brief + Review Gate** | Combines fit assessment and research into a positioning angle, 25 target keywords, and CV edit plan. **Hard stop — you approve before anything else runs.** |
| **4 — CV Generation** | resume-optimizer tailors `cv-data.json`. CV generator produces a DOCX. ATS score reported. |
| **5 — Track + Candidacy Brief** | Logs application to `applications.json`, regenerates `applications.md`, writes `candidacy-brief.md` for interview prep. |

### `/prep` — Interview brief generator

Given an application slug and stage, generates a day-of brief: 90-second opening, 3 STAR stories mapped to likely questions, gap-handling scripts, 5 questions to ask.

Currently supports: `--stage phone-screen`. Interview-1, interview-2, and offer stages are Phase 2.

---

## Key design decisions

**Strategy gate is non-negotiable.** No CV is generated, no outreach drafted, until you approve the strategy brief in writing. This prevents wasted output from a misread role.

**Research runs in the main thread.** Sub-agents don't have WebSearch access. Research batches run sequentially in the main conversation.

**Base CV is read-only.** `data/cv-data.base.json` is never edited. Always copied to `applications/[slug]/cv-data.json` before tailoring.

**One folder per application.** Everything for a role lives in `applications/[slug]/`. Nothing is shared between applications.

---

## Outputs per application

```
applications/[slug]/
├── jd.md                          ← Parsed job description
├── research-brief.md              ← Company + role + people research
├── strategy-brief.md              ← Positioning + keywords + CV plan [GATE]
├── cv-data.json                   ← Tailored CV data
├── cv-[company]-[date].docx       ← Generated CV
├── ats-report.md                  ← ATS keyword coverage
├── candidacy-brief.md             ← Interview prep foundation
└── interview-brief-[stage].md     ← Day-of interview brief (from /prep)
```

---

## Full spec

`docs/features/FEAT-000_job-application-pipeline/prd.md` — detailed requirements, schema, and status flow.
