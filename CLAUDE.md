# Job Application Pipeline — Claude Context

> [YOUR NAME]'s job search command centre. AI-orchestrated research, strategy, CV tailoring, and tracking.

---

## [YOUR NAME] — Professional Identity

**Name:** [YOUR NAME] | **Location:** [YOUR CITY, COUNTRY] | **LinkedIn:** linkedin.com/in/[YOUR-HANDLE]

**Current:** [YOUR CURRENT ROLE] at [YOUR CURRENT COMPANY] — [brief description of what company does and your role in it].

**Previous:** [YOUR PREVIOUS ROLE] at [PREVIOUS COMPANY] — [scope: team size, budget, platform scale, etc.].

**Primary target:** [TARGET ROLE TITLE(S)]. Seniority: [TARGET LEVEL]. Permanent roles preferred.

**Also open to:** [CONTRACT / FREELANCE preferences — hours, rate, remote/hybrid, stackable with other work].

**Exclude:** [Role types or tech stacks you don't want].

**Best angle:** [YOUR STRONGEST POSITIONING ANGLE] — feature in CV, candidacy brief, and outreach. It is the #1 external validation signal.

---

## Key Conventions — Never Violate

1. **NEVER modify `data/professional-profile.json`** — master story bank, read-only.
2. **NEVER modify `data/cv-data.base.json`** — base CV template, read-only. Always copy to `applications/[slug]/cv-data.json` before tailoring.
3. **NEVER run generator from `cv-generator/` directory** — post_tool_use hook breaks. Always invoke from project root: `node cv-generator/generate-cv.js [name] --data applications/[slug]/cv-data.json --output applications/[slug]/`
4. **NEVER change company names, dates, or role titles on CV** — factual accuracy is non-negotiable.
5. **NEVER skip the strategy-brief review gate** — no CV edits, no outreach, no candidacy brief until [YOUR NAME] approves in writing.
6. **NEVER generate cover letter unless the JD explicitly requires one.**
7. **Application slug format:** `YYYY-MM-DD-[company-slug]-[role-slug]` (date = day application created)
8. **`applications.json` is source of truth.** `applications.md` is auto-generated — regenerate after every status update.
9. **Status flow:** `discovered` → `researched` → `strategy-approved` → `applied` → `phone-screen` → `interview-1` → `interview-2` → `offer` → `rejected` / `withdrawn` / `skipped` (terminal — evaluated and intentionally passed; folder moves to `applications/archived/`)
10. **Amazon "I vs we":** Every action block in STAR stories must use "I" not "we". Review before any LP-heavy application.
11. **Consultancy framing:** [If applicable: your framing rule for your current or previous consultancy/freelance work. Otherwise delete this convention.]
12. **GitHub signal:** [YOUR KEY GITHUB PROJECT OR EXTERNAL VALIDATION SIGNAL — e.g. a public repo, open-source project, or case study. Feature in CV, candidacy brief, and outreach.]

---

## Repository Layout

```
data/professional-profile.json     ← Master KB: STAR stories + skills — READ-ONLY
data/cv-data.base.json             ← Base CV template — READ-ONLY, copy per application
data/qa-bank.json                  ← Q&A response bank — mutable (append/refine, never delete)
cv-generator/generate-cv.js        ← Node.js DOCX generator (invoke from project root)
applications/applications.json     ← Master tracker — source of truth
applications/[slug]/               ← One folder per application
content/                           ← brand-voice.md, voice-lexicon.md, positioning.md, about-me.md
templates/                         ← blank pipeline templates for all stages
docs/features/FEAT-000_.../        ← pipeline design explainers
.claude/agents/README.md           ← Agent index (incl. jd-fit-evaluator, resume-optimizer, interview-drill-sergeant)
.claude/skills/cv-generator/       ← CV generator invocation, ATS rules, tailoring patterns
.claude/skills/job-researcher/     ← Company + role + people research methodology (Stage 2)
.claude/skills/ats-checker/        ← ATS evaluation: formatting + keywords + PM library (Stage 4)
```

Per-application folder: `jd.md` · `research-brief.md` · `strategy-brief.md` · `cv-data.json` · `cv-[co]-[date].docx` · `ats-report.md` · `candidacy-brief.md` · `interview-brief-[stage]-[date].md` · `application-responses.md` · `outreach/`

---

## Brand Voice — 10 Rules (Always Active)

1. State positions clearly, then invite challenge. "I think X" not "X might be considered."
2. Ground every opinion in something built, tested, or observed. Never unsubstantiated claims.
3. Down to earth — complex ideas explained simply, never dumbed down.
4. Production-minded: "ships", "works in production", "reliable" — not "demonstrates potential."
5. Never float abstract concepts without concrete examples. Abstract → Concrete → Strategic → Application.
6. Orchestration thinking: systems, composition, routing, failure handling, human-in-the-loop.
7. Show trade-offs explicitly. "I gained X but lost Y." Resist oversimplification.
8. No hedging. When [YOUR NAME] has an opinion, state it. Confidence ≠ arrogance.
9. Technical depth available but accessible. Correct terms; brief inline explanations for non-technical readers.
10. Invites challenge, not lectures. Posture: "I have a point of view and I'm still learning."

**Never:** Emojis. Hype language (game-changer, revolutionary, transformative). Theory without practice. Hedging phrases. Hot-take signalling. Lazy CTAs.
**Vocab — use:** build, ship, test, orchestrate, compose, route, architect, deploy. **Avoid:** leverage (verb), synergy, "AI-powered", delve into, unpack.
**For content >250 words:** Read `content/voice-lexicon.md` for openers, transitions, closures.

> Note: the 10 rules above are defaults — rewrite them to match your actual voice before using `/apply` or `/profile` in earnest. See `content/brand-voice.md` for the full framework.

---

## Pipeline — Quick Reference

Entry point: `/apply` (paste JD) → 5 stages: JD parse → research → strategy brief **[REVIEW GATE]** → CV generation → log + optional outputs.
Interview prep: `/prep [slug] --stage [type]` → generates `interview-brief-[stage]-[date].md`.
Profile copy: `/profile [platform]` → researches platform, generates paste-ready copy from `content/positioning.md`.
**Full spec:** `docs/features/FEAT-000_job-application-pipeline/prd.md` | **CV generator:** `.claude/skills/cv-generator/SKILL.md`
**Panel critique:** `/panel` — multi-persona critique of any artifact (STAR story, CV, outreach, cover letter). See `.claude/skills/recruitment-panel/SKILL.md`.

---

## Active Applications

**Tracker:** `applications/applications.json` | **View:** `applications/applications.md`

_No active applications yet. Run `/apply` and paste a JD to get started._

---

## Context Loading

| Session type | Load at start | Load JIT |
|---|---|---|
| `/apply` | This file + `templates/strategy-brief-template.md` | `data/professional-profile.json` (story matching), `data/qa-bank.json` (Stage 5 candidacy brief + portal answers), `templates/validation-checklist.md` |
| `/prep` | This file + `applications/[slug]/candidacy-brief.md` | Relevant stories from `professional-profile.json`, `data/qa-bank.json` (prior answers by theme), `research-brief.md` |
| Portal answers | This file + `applications/[slug]/strategy-brief.md` | `data/qa-bank.json` (theme-matched prior answers), `applications/[slug]/candidacy-brief.md` |
| Writing / outreach | This file (10 voice rules inline) | `content/voice-lexicon.md` (>250 words); `content/brand-voice.md` (positioning) |
| STAR story / FAANG prep | This file | `data/professional-profile.json` → filter by `faang_dimensions` + `company_modes` |
| `/profile` | This file + `content/positioning.md` + `.claude/skills/profile-generator/SKILL.md` | `data/professional-profile.json`, `content/brand-voice.md`, `content/voice-lexicon.md`. Stage 1 runs WebSearch for platform research (cached <30 days). |
| Feature dev (`/build`) | This file + relevant PRD | `.claude/agents/README.md` |

---

## Commands

**Outreach:** `/apply` — full pipeline | `/prep [slug] --stage [type]` — interview brief | `/profile [platform]` — platform profile copy
**Dev:** `/explore` · `/blueprint` · `/build` · `/qa` · `/commit` · `/handover` · `/retro` · `/debug` · `/prime [mode]`

---

## Key References

| Source | Authority for |
|---|---|
| `data/professional-profile.json` | STAR stories, FAANG dimensions, company modes — READ-ONLY |
| `data/qa-bank.json` | Q&A response bank — best portal answers + interview prep by theme. Mutable. |
| `docs/features/FEAT-000_.../prd.md` | Full pipeline spec, applications.json schema, status vocabulary |
| `.claude/skills/cv-generator/SKILL.md` | CV generator invocation, ATS rules, tailoring patterns |
| `content/positioning.md` | Living professional identity — headline, proof points, skills, platform notes |
| `.claude/skills/profile-generator/SKILL.md` | Profile copy generation: 6-stage flow, platform guidance, voice guardrails |
| `content/brand-voice.md` | Full voice guide (load JIT for positioning work) |
| `content/voice-lexicon.md` | Openers, transitions, closures (load for content >250 words) |
| `templates/recruitment-best-practices.md` | 10 recruitment learnings + targeting door scores |
| `templates/validation-checklist.md` | Pre-submission quality gate |
| `.claude/agents/README.md` | Full agent index (load JIT for dev sessions) |
| `.claude/skills/job-researcher/SKILL.md` | Research methodology: company, role, people — 3-batch WebSearch |
| `.claude/skills/ats-checker/SKILL.md` | ATS scoring: formatting + semantic keywords + PM library |

---

## Setup Checklist (New User)

Before your first `/apply`, complete these steps:

- [ ] Replace all `[YOUR NAME]`, `[YOUR CITY]`, `[YOUR HANDLE]` etc. placeholders in this file
- [ ] Populate `data/professional-profile.json` with your own STAR stories (see schema in file)
- [ ] Populate `data/cv-data.base.json` with your CV content (see schema in file)
- [ ] Write `content/positioning.md` — your professional identity, headline, proof points
- [ ] Rewrite the Brand Voice rules above to match your actual communication style
- [ ] Run `npm install` from project root (one-time setup for CV generator)
- [ ] Test with `/apply` on a real JD

*Last updated: template version — replace this line with your own update notes*
