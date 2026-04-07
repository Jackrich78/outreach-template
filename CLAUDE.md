# Job Application Pipeline — Claude Context

> Jack Rich's job search command centre. AI-orchestrated research, strategy, CV tailoring, and tracking.

---

## Jack Rich — Professional Identity

**Name:** Jack Rich | **Location:** Barcelona, Spain | **LinkedIn:** linkedin.com/in/jackrich7

**Current:** Product & Ops Director, Co-Founder at SherpasDurden — 3-person specialist AI consultancy, regulated industries (healthcare, insurance). Always lead with this framing; never say "consultant" without it.

**Previous:** Group Product Manager, Ocado Technology — 4 product teams (~35 people), £100M/year eCommerce monetisation platform.

**Primary target:** Senior AI PM / Technical PM / Internal Platform PM. Seniority: L6 (Amazon), IC5/IC6 (Meta), L5–L6 (Google), or equivalent at AI-native companies (Anthropic, Cohere, Glean). Permanent roles preferred.

**Also open to:** Contract/hourly AI-adjacent work — remote preferred, 10-30 hrs/week, stackable alongside consulting. Viable while searching for ideal permanent role. Jack runs SherpasDurden consulting concurrently, so contract stacking is natural.

**Exclude:** Pure data labelling, content moderation, roles requiring non-Claude AI tech stacks (e.g., forced Azure/AWS AI services only).

**Best angle:** Developer Tools / Internal Platform PM (72/100 fit score) via story-015 framed as platform product → AI Workflow Starter on GitHub (github.com/Jackrich78/project-starter). Feature in CV, candidacy brief, and outreach — it is the #1 external validation signal.

---

## Key Conventions — Never Violate

1. **NEVER modify `data/professional-profile.json`** — master story bank, read-only.
2. **NEVER modify `data/cv-data.base.json`** — base CV template, read-only. Always copy to `applications/[slug]/cv-data.json` before tailoring.
3. **NEVER run generator from `cv-generator/` directory** — post_tool_use hook breaks. Always invoke from project root: `node cv-generator/generate-cv.js [name] --data applications/[slug]/cv-data.json --output applications/[slug]/`
4. **NEVER change company names, dates, or role titles on CV** — factual accuracy is non-negotiable.
5. **NEVER skip the strategy-brief review gate** — no CV edits, no outreach, no candidacy brief until Jack approves in writing.
6. **NEVER generate cover letter unless the JD explicitly requires one.**
7. **Application slug format:** `YYYY-MM-DD-[company-slug]-[role-slug]` (date = day application created)
8. **`applications.json` is source of truth.** `applications.md` is auto-generated — regenerate after every status update.
9. **Status flow:** `discovered` → `researched` → `strategy-approved` → `applied` → `phone-screen` → `interview-1` → `interview-2` → `offer` → `rejected` / `withdrawn` / `skipped` (terminal — evaluated and intentionally passed; folder moves to `applications/archived/`)
10. **Amazon "I vs we":** Every action block in STAR stories must use "I" not "we". Review before any LP-heavy application.
11. **Consultancy framing:** Always lead with "3-person specialist consultancy, regulated industries: healthcare and insurance." Never just "consultant."
12. **GitHub signal:** The AI Workflow Starter repo (github.com/Jackrich78/project-starter) is the #1 external validation signal. Feature in CV, candidacy brief, and outreach.

---

## Repository Layout

```
data/professional-profile.json     ← Master KB: 32 STAR stories (31 active, story-012 retired) + skills — READ-ONLY
data/cv-data.base.json             ← Base CV template — READ-ONLY, copy per application
data/qa-bank.json                  ← Q&A response bank — mutable (append/refine, never delete)
cv-generator/generate-cv.js        ← Node.js DOCX generator (invoke from project root)
applications/applications.json     ← Master tracker — source of truth
applications/[slug]/               ← One folder per application
content/                           ← brand-voice-v3.md, voice-lexicon-v3.md, archetypes, audiences
templates/                         ← 9 blank pipeline templates
docs/features/FEAT-000_.../        ← prd.md, working/ (architecture, agent design, research notes)
.claude/agents/README.md           ← Agent index (incl. jd-fit-evaluator, resume-optimizer, interview-drill-sergeant)
.claude/skills/cv-generator/       ← CV generator invocation, ATS rules, tailoring patterns
.claude/skills/job-researcher/     ← Company + role + people research methodology (Stage 2)
.claude/skills/ats-checker/        ← ATS evaluation: formatting + keywords + PM library (Stage 4)
.claude/skills/outreach-drafter/   ← Outreach drafting scaffold (Phase 2)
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
8. No hedging. When Jack has an opinion, state it. Confidence ≠ arrogance.
9. Technical depth available but accessible. Correct terms; brief inline explanations for non-technical readers.
10. Invites challenge, not lectures. Posture: "I have a point of view and I'm still learning."

**Never:** Emojis. Hype language (game-changer, revolutionary, transformative). Theory without practice. Hedging phrases. Hot-take signalling. Lazy CTAs.
**Vocab — use:** build, ship, test, orchestrate, compose, route, architect, deploy. **Avoid:** leverage (verb), synergy, "AI-powered", delve into, unpack.
**For content >250 words:** Read `content/voice-lexicon-v3.md` for openers, transitions, closures.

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
`feedzai-senior-product-lead-2026-02` — Senior Product Lead (Agentic AI) — status: `applied`. Recruiter: Andy at MERJE (referral via Jimmy). Awaiting HM outreach.

---

## Context Loading

| Session type | Load at start | Load JIT |
|---|---|---|
| `/apply` | This file + `templates/strategy-brief-template.md` | `data/professional-profile.json` (story matching), `data/qa-bank.json` (Stage 5 candidacy brief + portal answers), `templates/validation-checklist.md` |
| `/prep` | This file + `applications/[slug]/candidacy-brief.md` | Relevant stories from `professional-profile.json`, `data/qa-bank.json` (prior answers by theme), `research-brief.md` |
| Portal answers | This file + `applications/[slug]/strategy-brief.md` | `data/qa-bank.json` (theme-matched prior answers), `applications/[slug]/candidacy-brief.md` |
| Writing / outreach | This file (10 voice rules inline) | `content/voice-lexicon-v3.md` (>250 words); `content/brand-voice-v3.md` (positioning) |
| STAR story / FAANG prep | This file | `data/professional-profile.json` → filter by `faang_dimensions` + `company_modes` |
| `/profile` | This file + `content/positioning.md` + `.claude/skills/profile-generator/SKILL.md` | `data/professional-profile.json`, `content/brand-voice-v3.md`, `content/voice-lexicon-v3.md`. Stage 1 runs WebSearch for platform research (cached <30 days). |
| Feature dev (`/build`) | This file + relevant PRD | `.claude/agents/README.md` |

---

## Commands

**Outreach:** `/apply` — full pipeline | `/prep [slug] --stage [type]` — interview brief | `/profile [platform]` — platform profile copy
**Dev:** `/explore` · `/blueprint` · `/build` · `/qa` · `/commit` · `/handover` · `/retro` · `/debug` · `/prime [mode]`

---

## Key References

| Source | Authority for |
|---|---|
| `data/professional-profile.json` | 32 STAR stories (31 active, story-012 retired), FAANG dimensions, company modes — READ-ONLY |
| `data/qa-bank.json` | Q&A response bank — best portal answers + interview prep by theme. Mutable. |
| `docs/features/FEAT-000_.../prd.md` | Full pipeline spec, applications.json schema, status vocabulary |
| `.claude/skills/cv-generator/SKILL.md` | CV generator invocation, ATS rules, tailoring patterns |
| `content/positioning.md` | Living professional identity — headline, proof points, skills, platform notes |
| `.claude/skills/profile-generator/SKILL.md` | Profile copy generation: 6-stage flow, platform guidance, voice guardrails |
| `content/brand-voice-v3.md` | Full voice guide (load JIT for positioning work) |
| `content/voice-lexicon-v3.md` | Openers, transitions, closures (load for content >250 words) |
| `templates/recruitment-best-practices.md` | 10 recruitment learnings + targeting door scores |
| `templates/validation-checklist.md` | Pre-submission quality gate |
| `.claude/agents/README.md` | Full agent index (load JIT for dev sessions) |
| `.claude/skills/job-researcher/SKILL.md` | Research methodology: company, role, people — 3-batch WebSearch |
| `.claude/skills/ats-checker/SKILL.md` | ATS scoring: formatting + semantic keywords + PM library |

---

*Last updated: 2026-04-03 (FEAT-004: + content/positioning.md, /profile command, profile-generator skill)*
