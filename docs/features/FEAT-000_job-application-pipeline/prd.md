# PRD: Job Application Pipeline v2

**Feature ID:** FEAT-017
**Status:** Planning
**Created:** 2026-03-09
**Last Updated:** 2026-03-09
**Predecessor:** FEAT-015 (Job Application Assistant — prototype, single-application proof of concept)

---

## Problem Statement

Jack is an AI-focused senior product leader actively seeking permanent and contract roles at strong tech companies. The FEAT-015 prototype proved the approach: deep company research + tailored CV + interview prep produces high-quality applications. However, FEAT-015 was bespoke (designed for one role) and required multiple sessions. Applying to multiple roles per week at that quality level is not currently feasible.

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
Given Jack finds a job posting, when he runs `/apply` and pastes the JD, then the system parses role type, seniority, company, keywords, and implied requirements within 2 minutes.

**Story 2: Parallel research brief**
Given a parsed JD, when the research pipeline runs, then it returns a consolidated research brief covering company intelligence, role analysis, and people/network signals within 10 minutes.

**Story 3: Strategy review gate**
Given the research brief is ready, when Jack reviews the strategy brief (positioning angle, killer differentiator, 25 target keywords, CV sections to update), then he can approve or request changes before any documents are generated.

**Story 4: Tailored CV generation**
Given Jack approves the strategy, when the CV tailoring step runs, then it produces a tailored cv-data.json, generates the DOCX, reports ATS keyword match %, and saves all outputs to the application folder.

**Story 5: Application tracking**
Given an application is ready to submit, when Jack logs it, then applications.json is updated and applications.md is regenerated with current status across all applications.

**Story 6: Optional outreach**
Given an approved application, when Jack requests outreach, then both a LinkedIn DM and cold email draft are generated, saved to the application's outreach/ subfolder.

**Story 7: Interview prep**
Given Jack progresses to interview for a role, when he requests prep, then an interview prep document is auto-generated from the research brief with STAR stories from professional-profile.json mapped to the specific role requirements.

---

## Scope

### Phase 1 — MVP (Days 1–2, current sprint)

| Component | Description | Output location |
|---|---|---|
| `/apply` command | Main pipeline trigger. Accepts pasted JD. Orchestrates all steps. | `.claude/commands/apply.md` |
| JD parser | Extracts: role title, company, role type (perm/contract), seniority level, 20–25 keywords, required vs preferred skills, implied requirements | `applications/[slug]/jd-brief.md` |
| Research pipeline | 3 parallel WebSearch threads: (A) company deep-dive, (B) role intelligence, (C) people/network manual hints + initial web scan. Runs in main thread. | `applications/[slug]/research-brief.md` |
| Strategy brief | Synthesizes research: positioning angle, killer differentiator, 25 target keywords, CV sections needing update, outreach recommendation | `applications/[slug]/strategy-brief.md` |
| CV tailoring | Guided: strategy brief tells Jack what to change, Jack edits application-specific cv-data.json. Generator invoked to output DOCX to application folder. | `applications/[slug]/cv-[company]-[date].docx` |
| ATS keyword checker | Node.js script: counts keyword hits from jd-brief.md in cv-data.json. Reports match % and flags missing high-priority terms. | Terminal output + `applications/[slug]/ats-report.md` |
| Application tracker | `applications.json` master log. Auto-regenerates `applications.md` after each update. | `applications/` |
| Interview prep generator | Auto-populates from research-brief.md + professional-profile.json STAR stories mapped to role keywords. | `applications/[slug]/interview-prep.md` |
| Outreach drafts | LinkedIn DM + cold email drafts. Optional. Triggered by Jack after strategy approval. | `applications/[slug]/outreach/` |
| cv-data.base.json | Clean master CV template. Never overwritten. Copied per application. | `cv-generator/cv-data.base.json` |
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
| Job board scraping / auto-discovery | Jack prefers manual curation of roles. Volume not needed yet. Revisit if moving to high-volume search. |
| Analytics dashboard | Premature without data. Build after 20+ tracked applications with outcome data. |
| LinkedIn auto-apply | Quality risk — Jack must review all applications before submission. Never fully automated. |
| Interview simulation | Nice-to-have. Manual prep with auto-generated brief is sufficient for now. |
| Semantic matching via embeddings | Overkill at this scale. Keyword string matching + LLM synthesis achieves the same result with less infrastructure. |
| Email follow-up automation | Requires CRM-style tracking maturity. Defer until Phase 2 tracking is stable. |

---

## Data Architecture

### Knowledge base hierarchy

```
data/professional-profile.json          ← Master KB (JSON Resume schema v1.2.0 + STAR extension)
                                           16 STAR stories, each with: keywords[], relevance_tags[]
                                           10 skill categories with levels
                                           Full work history (10 roles)
                                           NEVER edited per application — source of truth

cv-generator/cv-data.base.json          ← Master CV template (ATS-optimized, clean narrative)
                                           Copied per application, never overwritten
                                           Source for all CV tailoring

applications/[slug]/cv-data.json        ← Application-specific copy, edited for this role
applications/[slug]/cv-[co]-[date].docx ← Generated output
```

### applications.json schema

```json
{
  "version": "1.0",
  "applications": [
    {
      "id": "app-001",
      "slug": "feedzai-senior-product-lead",
      "company": "Feedzai",
      "role": "Senior Product Lead",
      "roleType": "permanent",
      "source": "referral",
      "jdUrl": null,
      "recruiter": "Andy at MERJE",
      "referral": "Jimmy",
      "dateDiscovered": "2026-02-01",
      "dateApplied": "2026-02-08",
      "status": "applied",
      "cvVersion": "cv-jack-feedzai-2026-02.docx",
      "atsMatchScore": null,
      "keywordsTargeted": [],
      "strategyAngle": "Production agentic AI builder at $2B fraud platform",
      "followUpDate": "2026-02-15",
      "notes": "No JD available. Research brief built from signals. CV generated.",
      "interviews": [],
      "outcome": null
    }
  ]
}
```

**Status values:** `discovered` → `researched` → `strategy-approved` → `applied` → `phone-screen` → `interview-1` → `interview-2` → `offer` → `rejected` → `withdrawn`

### Application folder structure (per role)

```
applications/
├── applications.json              ← master tracker
├── applications.md                ← auto-generated markdown view
└── feedzai-senior-product-lead/
    ├── jd.md                      ← original pasted JD
    ├── jd-brief.md                ← parsed: keywords, requirements, role type
    ├── research-brief.md          ← company + role + people (auto-generated)
    ├── strategy-brief.md          ← positioning + keywords + CV changes (review gate)
    ├── cv-data.json               ← application-specific cv-data copy
    ├── cv-feedzai-2026-02.docx    ← generated CV
    ├── ats-report.md              ← keyword match % + missing terms
    ├── interview-prep.md          ← auto-generated from research + STAR mapping
    └── outreach/
        ├── linkedin-dm.md
        └── cold-email.md
```

---

## Technical Constraints

- **WebSearch in sub-agents**: Background agents (Task tool) cannot use WebSearch — all web research runs in the main Claude Code thread. Research pipeline uses parallel WebSearch calls inline. (Note: verify if this changes with permission mode updates.)
- **CV generator engine**: `cv-generator/generate-cv.js` stays as-is. Needs one update: accept `--output [path]` argument so DOCX is written to `applications/[slug]/` not `cv-generator/`.
- **Known CV limitation**: Bullet colours render black not teal in docx-js (library limitation). Cosmetic only, ATS-compliant.
- **ATS format**: Single-column .docx, Calibri font, standard headings — already compliant. Never switch to PDF for primary submission (ATS parsing inferior).
- **Skills created using skill-creator**: Any new Claude skills built for this feature must use the `/create-specialist` workflow and follow existing skill patterns.
- **Apify**: LinkedIn people research via Apify requires API key (Phase 2). MVP uses manual hints + public web search. Cost: ~$1.20/1,000 results.

---

## Open Questions

1. **Outreach format**: Should LinkedIn DM and cold email have Jack's tone-of-voice guidelines baked in? Or is a research-informed prompt sufficient for now?
2. **Strategy brief review gate**: Should this block programmatically (command waits for `/approve`) or be conversational (Jack types "looks good")?
3. **CV base template**: Is `cv-data.json.bak` (pre-Feedzai) the right source for `cv-data.base.json`, or does Jack want to do a clean pass first?
4. **ATS score threshold**: Is 70% keyword match the right minimum? FEAT-015 research set 60% — raise to 70% given competitive PM market?
5. **Interview prep trigger**: Auto-generate at application stage or only on-demand when interview is confirmed?

---

## Relationships & Dependencies

| Dependency | Direction | Notes |
|---|---|---|
| FEAT-015 | Predecessor | Feedzai application = proof of concept. Process docs + cv-data.json.bak reused. |
| `data/professional-profile.json` | Source | Master KB for STAR story matching. 16 stories with keywords + relevance_tags already structured. |
| `cv-generator/generate-cv.js` | Engine | Node.js DOCX generator. Needs `--output` parameter added. |
| `cv-generator/cv-structure.md` | Spec | Formatting reference. No changes needed. |
| `.claude/skills/docx/` | Related | DOCX skill exists for editing. CV generator skill is separate (generation not editing). |
| FEAT-008 (Audience Deep Dive) | Context | Target audience profiles may inform role-type filtering. Low priority dependency. |

---

## References

- See `working/research-notes.md` for: ATS best practices, Apify tool details, PM keyword data, tool comparisons
- See `working/architecture.md` for: technical decisions, data model detail, command design, skill design
- FEAT-015 PRD: `docs/features/FEAT-015_job-application-assistant/planning/prd.md`
- FEAT-015 architecture: `docs/features/FEAT-015_job-application-assistant/planning/architecture.md`
- FEAT-015 tailoring process: `docs/features/FEAT-015_job-application-assistant/working/cv-tailoring-process.md`
- FEAT-015 validation checklist: `docs/features/FEAT-015_job-application-assistant/working/validation-checklist.md`
