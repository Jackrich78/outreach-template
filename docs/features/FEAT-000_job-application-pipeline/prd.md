# PRD: Job Application Pipeline v2

**Feature ID:** FEAT-000 *(previously FEAT-017 in the `content-creation` project)*
**Status:** Scaffolding complete — Phase 1 (build `/apply` + `/prep`) pending
**Created:** 2026-03-09
**Last Updated:** 2026-03-13
**Predecessor:** FEAT-015 in `content-creation` project (Job Application Assistant — prototype, single-application proof of concept)

---

## Problem Statement

The user is an AI-focused senior product leader actively seeking permanent and contract roles at strong tech companies. The FEAT-015 prototype (in `content-creation` project) proved the approach: deep company research + tailored CV + interview prep produces high-quality applications. However, FEAT-015 was bespoke (designed for one role) and required multiple sessions. Applying to multiple roles per week at that quality level is not currently feasible.

The gap: no repeatable pipeline, no tracking, no automation of the research phase, no ATS scoring, and each application restarts from zero. The result is inconsistent quality, slow throughput, and no way to learn what works.

---

## Goals & Success Criteria

| Goal | Metric |
|---|---|
| Speed: reduce per-application effort | <2 hours manual effort per application (down from multi-session) |
| ATS pass rate | ≥70% keyword match between CV and JD on all submitted applications |
| Throughput | Support 3–10 active applications per week |
| Tracking | All applications logged in single JSON tracker with full history |
| Learning | After 10+ applications, identifiable patterns in response rates |

---

## User Stories

**Story 1: Job intake from paste**
Given the user finds a job posting, when he runs `/apply` and pastes the JD, then the system parses role type, seniority, company, keywords, and implied requirements within 2 minutes.

**Story 2: Parallel research brief**
Given a parsed JD, when the research pipeline runs, then it returns a consolidated research brief covering company intelligence, role analysis, and people/network signals within 10 minutes.

**Story 3: Strategy review gate**
Given the research brief is ready, when the user reviews the strategy brief (positioning angle, killer differentiator, 25 target keywords, CV sections to update), then he can approve or request changes before any documents are generated.

**Story 4: Tailored CV generation**
Given the user approves the strategy, when the CV tailoring step runs, then it produces a tailored cv-data.json, generates the DOCX, reports ATS keyword match %, and saves all outputs to the application folder.

**Story 5: Application tracking**
Given an application is ready to submit, when the user logs it, then applications.json is updated and applications.md is regenerated with current status across all applications.

**Story 6: Optional outreach**
Given an approved application, when the user requests outreach, then both a LinkedIn DM and cold email draft are generated, saved to the application's outreach/ subfolder.

**Story 7: Interview prep**
Given the user progresses to interview for a role, when he requests prep, then an interview prep document is auto-generated from the research brief with STAR stories from professional-profile.json mapped to the specific role requirements.

---

## Scope

### Phase 1 — MVP Build (`/apply` + `/prep` commands)

| Component | Description | Output location |
|---|---|---|
| `/apply` command | Main pipeline trigger. Accepts pasted JD. Orchestrates all steps. | `.claude/commands/apply.md` |
| `/prep` command | Day-before interview brief. Loads candidacy-brief.md + research-brief.md, maps STAR stories to role. | `applications/[slug]/interview-brief-[stage]-[date].md` |
| JD parser | Extracts: role title, company, role type (perm/contract), seniority level, 20–25 keywords, required vs preferred skills, implied requirements | `applications/[slug]/jd-brief.md` |
| Research pipeline | 3 parallel WebSearch threads: (A) company deep-dive, (B) role intelligence, (C) people/network manual hints + initial web scan. Runs in main thread. | `applications/[slug]/research-brief.md` |
| Strategy brief | Synthesizes research: positioning angle, killer differentiator, 25 target keywords, CV sections needing update, outreach recommendation | `applications/[slug]/strategy-brief.md` |
| CV tailoring | Guided: strategy brief tells the user what to change, the user edits application-specific cv-data.json. Generator invoked to output DOCX to application folder. | `applications/[slug]/cv-[company]-[date].docx` |
| ATS keyword checker | Node.js script: counts keyword hits from jd-brief.md in cv-data.json. Reports match % and flags missing high-priority terms. | Terminal output + `applications/[slug]/ats-report.md` |
| Application tracker | `applications.json` master log. Auto-regenerates `applications.md` after each update. | `applications/` |
| Candidacy brief | Full candidacy argument: story selection, gap bridges, positioning narrative. Always generated at Stage 5. | `applications/[slug]/candidacy-brief.md` |
| Outreach drafts | LinkedIn DM + cold email drafts. Optional. Triggered by the user after strategy approval. | `applications/[slug]/outreach/` |
| cv-data.base.json | Clean master CV template. Never overwritten. Copied per application. | `data/cv-data.base.json` |
| cv-generator skill | Claude skill wrapper around generate-cv.js. Documents invocation, output path, common tailoring patterns. | `.claude/skills/cv-generator/SKILL.md` |

### Phase 2 — Near-term (Weeks 1–4)

| Component | Description | Dependency |
|---|---|---|
| Cover letter generation | Optional draft per application (250–400 words, company-specific). Triggered post strategy-approval. | Phase 1 stable |
| Apify people research | LinkedIn scraper for hiring manager profile, mutual connections, recruiter background. Requires Apify API key. | Apify account setup |
| Contract vs perm CV variants | Two base CV templates: perm (leadership/vision) and contract (speed/delivery/specific skills). Strategy brief recommends which to use. | Phase 1 stable |
| Automated ATS scoring improvements | Use professional-profile.json `keywords` and `relevance_tags` fields for intelligent matching, not just string search. | Phase 1 stable |
| STAR story tagging index | Generate skills-to-stories index from professional-profile.json for faster matching during tailoring. | Phase 1 stable |

### Phase 3 — Future / Deferred

| Feature | Reason for deferral |
|---|---|
| RAG knowledge base for pattern recognition | Requires corpus of ≥10 completed applications before patterns are meaningful. Build after data exists. |
| Automated email monitoring | Integration complexity (OAuth, IMAP). Manual monitoring sufficient at this scale. Revisit at 10+ active applications. |
| Job board scraping / auto-discovery | the user prefers manual curation of roles. Volume not needed yet. Revisit if moving to high-volume search. |
| Analytics dashboard | Premature without data. Build after 20+ tracked applications with outcome data. |
| LinkedIn auto-apply | Quality risk — the user must review all applications before submission. Never fully automated. |
| Interview simulation | Nice-to-have. Manual prep with auto-generated brief is sufficient for now. |
| Semantic matching via embeddings | Overkill at this scale. Keyword string matching + LLM synthesis achieves the same result with less infrastructure. |
| Email follow-up automation | Requires CRM-style tracking maturity. Defer until Phase 2 tracking is stable. |

---

## Data Architecture

### Knowledge base hierarchy

```
data/professional-profile.json          ← Master KB (JSON Resume schema v1.2.0 + STAR extension)
                                           18 STAR stories, each with: keywords[], relevance_tags[]
                                           10 skill categories with levels
                                           Full work history (10 roles)
                                           NEVER edited per application — source of truth

data/cv-data.base.json                  ← Master CV template (ATS-optimized, clean narrative)
                                           Copied per application, never overwritten
                                           Source for all CV tailoring

applications/[slug]/cv-data.json        ← Application-specific copy, edited for this role
applications/[slug]/cv-[co]-[date].docx ← Generated output
```

> **Authority:** This section owns the `applications.json` schema definition and status flow vocabulary. CLAUDE.md and other files should defer here.

### applications.json schema

```json
{
  "_meta": {
    "version": "1.0.0",
    "description": "Application tracker. Status flows: discovered → researched → strategy-approved → applied → phone-screen → interview-1 → interview-2 → offer → rejected/withdrawn/skipped.",
    "schema": {
      "slug": "Directory name under applications/ — format: YYYY-MM-DD-[company]-[role-slug]",
      "company": "Company name",
      "role": "Job title as posted",
      "source": "Where you found the role (LinkedIn / referral / recruiter / direct)",
      "contact": "Recruiter or hiring manager name and company",
      "date_found": "ISO date when role discovered",
      "date_applied": "ISO date when CV submitted (null if not yet applied)",
      "status": "One of: discovered | researched | strategy-approved | applied | phone-screen | interview-1 | interview-2 | offer | rejected | withdrawn | skipped",
      "ats_score": "Keyword match % achieved (null until checked)",
      "cv_file": "Filename of the generated .docx",
      "notes": "Free text notes",
      "outcome": "Final outcome once closed: offered | rejected | withdrawn | hired",
      "salary_range": "Structured salary intelligence (from salary-researcher agent). null = not researched. Object: { min (int), max (int), currency (GBP|EUR|USD), basis ('annual'), confidence ('low'|'medium'|'high'), sources (string[]), ask (int|null), notes (string) }"
    }
  },
  "applications": [
    {
      "slug": "feedzai-senior-product-lead-2026-02",
      "company": "Feedzai",
      "role": "Senior Product Lead (Agentic AI)",
      "source": "referral",
      "contact": "Andy at MERJE (via Jimmy referral)",
      "date_found": "2026-02-08",
      "date_applied": "2026-02-08",
      "status": "applied",
      "ats_score": null,
      "cv_file": "cv-jack-feedzai-2026-02.docx",
      "notes": "Recruiter confirmed hiring manager will be in touch.",
      "outcome": null
    }
  ]
}
```

**Status values:** `discovered` → `researched` → `strategy-approved` → `applied` → `phone-screen` → `interview-1` → `interview-2` → `offer` → `rejected` / `withdrawn` / `skipped`

**Terminal statuses:** `rejected`, `withdrawn`, `skipped`. Skipped applications have their folder moved to `applications/archived/[slug]/` — research is preserved but kept out of the active directory.

### Application folder structure (per role)

```
applications/
├── applications.json                        ← master tracker
├── applications.md                          ← auto-generated markdown view
└── 2026-02-15-feedzai-senior-product-lead/   ← slug format: YYYY-MM-DD-[company]-[role]
    ├── jd.md                                ← original pasted JD
    ├── jd-brief.md                          ← parsed: keywords, requirements, role type
    ├── research-brief.md                    ← company + role + people (auto-generated)
    ├── strategy-brief.md                    ← positioning + keywords + CV changes (review gate)
    ├── cv-data.json                         ← application-specific cv-data copy
    ├── cv-[company]-[date].docx             ← generated CV
    ├── ats-report.md                        ← keyword match % + missing terms
    ├── candidacy-brief.md                   ← full candidacy argument + story selection (Stage 5)
    ├── interview-brief-[stage]-[date].md    ← day-before interview prep (one per stage)
    └── outreach/                            ← optional, generated on request
        ├── linkedin-dm.md
        └── cold-email.md
```

---

## Technical Constraints

- **WebSearch in sub-agents**: Background agents (Task tool) cannot use WebSearch — all web research runs in the main Claude Code thread. Research pipeline uses parallel WebSearch calls inline. (Note: verify if this changes with permission mode updates.)
- **CV generator engine**: `cv-generator/generate-cv.js` — `--output [path]` flag already implemented. Invoke from project root with `--data applications/[slug]/cv-data.json --output applications/[slug]/`.
- **Known CV limitation**: Bullet colours render black not teal in docx-js (library limitation). Cosmetic only, ATS-compliant.
- **ATS format**: Single-column .docx, Calibri font, standard headings — already compliant. Never switch to PDF for primary submission (ATS parsing inferior).
- **Skills created using skill-creator**: Any new Claude skills built for this feature must use the `/create-specialist` workflow and follow existing skill patterns.
- **Apify**: LinkedIn people research via Apify requires API key (Phase 2). MVP uses manual hints + public web search. Cost: ~$1.20/1,000 results.

---

## Open Questions

1. **Outreach format**: Should LinkedIn DM and cold email have the user's tone-of-voice guidelines baked in? Or is a research-informed prompt sufficient for now?
2. **Strategy brief review gate**: Should this block programmatically (command waits for `/approve`) or be conversational (Jack types "looks good")?
3. **CV base template**: Is `cv-data.json.bak` (pre-Feedzai) the right source for `cv-data.base.json`, or does the user want to do a clean pass first?
4. **ATS score threshold**: Is 70% keyword match the right minimum? FEAT-015 research set 60% — raise to 70% given competitive PM market?
5. **Interview prep trigger**: Auto-generate at application stage or only on-demand when interview is confirmed?

---

## Relationships & Dependencies

| Dependency | Direction | Notes |
|---|---|---|
| FEAT-015 (content-creation) | Predecessor | Feedzai application = proof of concept. Docs in `content-creation` project. Learnings promoted to `templates/`. |
| `data/professional-profile.json` | Source | Master KB for STAR story matching. 18 stories with keywords, relevance_tags, faang_dimensions, company_modes. |
| `cv-generator/generate-cv.js` | Engine | Node.js DOCX generator. `--output` and `--data` flags already implemented. |
| `cv-generator/cv-structure.md` | Spec | Formatting reference. No changes needed. |
| `.claude/skills/docx/` | Related | DOCX skill exists for editing. CV generator skill is separate (generation not editing). |
| FEAT-008 (Audience Deep Dive) | Context | Target audience profiles may inform role-type filtering. Low priority dependency. |

---

## References

- See `working/research-notes.md` for: ATS best practices, Apify tool details, PM keyword data, tool comparisons
- See `working/architecture.md` for: technical decisions, data model detail, command design, skill design
- FEAT-015 docs live in the `content-creation` project (not available in this repo) — learnings incorporated into `templates/cv-tailoring-process.md` and `templates/validation-checklist.md`
