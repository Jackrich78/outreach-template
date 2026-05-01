# Outreach Template

An AI-orchestrated job search pipeline running inside Claude Code. Paste a job description, get a researched strategy, a tailored CV, and an ATS score. Progress to interview? Get a day-of prep brief in minutes.

Built on Claude Code. Requires no external services beyond Claude Code itself and Node.js (for the CV generator).

---

## What this is

A structured harness for running a high-quality job search at volume. Instead of applying ad hoc, every application moves through the same pipeline: fit assessment → company research → strategy review → CV generation → tracking. Interview prep is one command away once you have an offer.

The key insight: consistency beats one-offs. A repeatable process with a strategy gate produces better applications than bespoke effort every time.

---

## How it works

### `/apply` — Full application pipeline

```
/apply
[paste JD]
```

Five stages run automatically:

1. **Fit score** — jd-fit-evaluator reads your `professional-profile.json` and scores the role 0–100. Surfaces gaps, flags hard exclusions, gives Apply/Tweak/Skip recommendation.
2. **Research** — 3 batches of WebSearch: company intelligence, role signals, hiring manager/team context. Writes `research-brief.md`.
3. **Strategy brief + review gate** — Positioning angle, 25 target keywords, CV edit plan. **Pipeline stops here until you approve in writing.**
4. **CV generation** — resume-optimizer tailors `cv-data.json`. Node.js generator produces a DOCX. ATS keyword coverage reported.
5. **Track + candidacy brief** — Logs to `applications.json`, regenerates `applications.md`, writes `candidacy-brief.md` for interview prep.

### `/prep` — Interview brief

```
/prep [slug] --stage phone-screen
```

Generates a day-of brief from the candidacy brief and research: 90-second opening statement, 3 STAR stories mapped to likely questions (with dig-deeper predictions), gap-handling scripts written in your voice, 5 questions to ask.

### `/panel` — Multi-persona critique

```
/panel
[paste artifact]
```

Spawns 5 expert personas in parallel — recruiter, hiring manager, career coach, devil's advocate, domain SME — each evaluating independently. Synthesis surfaces consensus issues and conflicts. Use on STAR stories, CV sections, cover letters, or outreach drafts.

---

## Setup

### 1. Prerequisites

| Requirement | Why |
|-------------|-----|
| [Claude Code](https://claude.ai/code) | The CLI this template runs inside |
| Node.js ≥ 18 | CV generator (DOCX output) |

### 2. Install dependencies

```bash
npm install
```

### 3. Fill in your data (one-time setup)

Before your first `/apply`, complete the setup checklist in `CLAUDE.md`:

| File | What to add |
|------|-------------|
| `data/professional-profile.json` | Your STAR stories, skills, FAANG dimensions |
| `data/cv-data.base.json` | Your CV content (experience, education, skills) |
| `content/positioning.md` | Your professional identity, headline, proof points |
| `content/brand-voice.md` | Your communication style and content pillars |
| `CLAUDE.md` | Replace all `[YOUR NAME]`, `[YOUR COMPANY]` etc. placeholders |

### 4. Run your first application

```bash
claude .
# Then in Claude Code:
/apply
# Paste the job description when prompted
```

---

## Repository layout

```
data/
  professional-profile.json   ← Your STAR stories — READ-ONLY during apply
  cv-data.base.json           ← Your base CV — READ-ONLY, copied per application
  qa-bank.json                ← Q&A bank for portal answers and interview prep

content/
  positioning.md              ← Your professional identity and headline variants
  brand-voice.md           ← How you communicate — voice, pillars, tone
  voice-lexicon.md         ← Openers, transitions, closures for longer content
  about-me-v2.1.md            ← Personal context for AI writer reference

applications/
  applications.json           ← Master tracker — source of truth
  applications.md             ← Auto-generated view — do not edit directly
  [slug]/                     ← One folder per application

cv-generator/
  generate-cv.js              ← Node.js DOCX generator (invoke from project root)

templates/                    ← Blank templates for all pipeline stages
docs/features/                ← How each command was designed (architecture context)
.claude/agents/               ← Specialist agents (jd-fit-evaluator, panel personas, etc.)
.claude/skills/               ← Modular skills loaded by commands as needed
```

---

## Commands

| Command | What it does |
|---------|-------------|
| `/apply` | Full pipeline: JD → research → strategy gate → CV → track |
| `/prep [slug] --stage phone-screen` | Day-of interview brief |
| `/panel` | Multi-persona critique of any artifact |
| `/prime [mode]` | Load session context (`think`, `build`, `review`) |
| `/handover` | Save session state before ending |

---

## The strategy gate

After Stage 2 (research), the pipeline writes a strategy brief and stops. You review it and approve or request changes before any CV is generated or outreach drafted.

This is non-negotiable by design. It prevents the most common mistake in job applications: spending an hour tailoring a CV for a role that was never the right fit, or with the wrong positioning angle.

---

## Application tracking

Every application is logged in `applications/applications.json` with a status that flows through:

```
discovered → researched → strategy-approved → applied → phone-screen
  → interview-1 → interview-2 → offer
  → rejected / withdrawn / skipped
```

`applications.md` is auto-generated from this file after every status update. Never edit it directly.

---

## Further reading

- `CLAUDE.md` — your identity, key conventions, session context table, setup checklist
- `docs/features/FEAT-000_job-application-pipeline/README.md` — pipeline design decisions
- `docs/features/FEAT-003_Recruitment-panel/README.md` — how `/panel` works
- `.claude/agents/README.md` — full agent index
