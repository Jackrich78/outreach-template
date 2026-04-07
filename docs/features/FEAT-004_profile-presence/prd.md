# Product Requirements Document: Profile Presence & Platform Optimisation

**Feature ID:** FEAT-004
**Status:** Ready
**Created:** 2026-04-01
**Last Updated:** 2026-04-01

---

## Problem Statement

Jack's LinkedIn profile is optimised for attracting consulting clients (SME leaders seeking AI guidance) rather than for being discovered by recruiters at AI-native companies or premium advisory clients. The current headline — "Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt" — explicitly filters out Big Tech and AI-native startup sourcers. The About section is a 100% SherpasDurden sales pitch with no mention of Ocado, leaving the strongest credibility signal (4 teams, £100M platform, Group PM) invisible to recruiters who don't scroll to Experience. The result: Jack is discoverable to the wrong audience and invisible to the right one. This costs him inbound for both senior FTE roles and premium advisory/contract work.

---

## Goals & Success Criteria

### Primary Goals
1. Generate inbound from recruiters at AI-native companies and scale-ups (Senior/Staff AI PM FTE roles)
2. Generate inbound from enterprise and funded-startup buyers seeking premium AI PM advisory (contract/fractional, 10-30 hrs/week)
3. Establish a durable positioning framework that scales across LinkedIn, Toptal, and Malt without message fragmentation

### Success Metrics
- Increase in recruiter InMail volume from target companies (AI-native, Series B+, Big Tech) within 60 days
- At least 1 inbound contact per week from a company Jack would actually speak to
- Profile appears in searches for "Senior AI Product Manager" and "AI PM" in LinkedIn Recruiter
- Toptal profile onboarded and receiving project matches within 30 days of launch (Phase 2)

---

## Positioning Framework

**Moved to `content/positioning.md`** — the living source of truth for professional identity, headline variants, About section architecture, proof points (with metric precision sourcing), skills top 10, and platform adaptation notes.

All platform copy adapts `content/positioning.md`; none contradicts it.

---

## User Stories

### Story 1: Recruiter Discovery (FTE)
**As a** recruiter at an AI-native company searching LinkedIn for Senior AI PMs
**I want** to find Jack's profile in my Boolean search results
**So that** I can evaluate him as a candidate for a Staff/Senior AI PM role

**Acceptance Criteria:**
- [ ] Headline contains "Senior AI Product" or "AI Product Leader" (exact or semantic match for recruiter searches)
- [ ] Ocado and scale proof visible above the fold (first 200 chars of About)
- [ ] Availability for FTE stated in About section
- [ ] Profile completeness score ≥ 90% (LinkedIn algorithm requirement)

### Story 2: Advisory Client Discovery (Contract)
**As a** VP Product or CTO at a Series B+ company seeking fractional AI PM advisory
**I want** to understand Jack's expertise and availability from his LinkedIn profile
**So that** I can reach out with a relevant project inquiry

**Acceptance Criteria:**
- [ ] SherpasDurden + regulated AI expertise visible in About
- [ ] Featured section includes AI Workflow Starter (builder signal)
- [ ] "Available for strategic advisory" signal present in About
- [ ] Recommendations from Ocado colleagues visible (social proof of scale work)

### Story 3: Profile Update Command
**As** Jack updating his professional profiles
**I want** to run `/profile [platform]` to generate platform-specific copy from my positioning framework
**So that** I get consistent, on-brand copy without starting from scratch for each platform

**Acceptance Criteria:**
- [ ] `/profile linkedin` outputs: headline, About, experience bullets for top 3 roles
- [ ] `/profile toptal` outputs: Toptal-formatted headline, expertise summary, project framing
- [ ] All outputs reference the same proof points (Ocado scale, SherpasDurden AI, GitHub project)
- [ ] Copy adheres to Jack's brand voice (10 rules in CLAUDE.md)

### Story 4: Toptal Profile Launch (Phase 2)
**As** Jack seeking premium contract work
**I want** a Toptal profile that positions me as a top-tier AI PM advisor
**So that** I receive project matches from enterprise/funded-startup clients

**Acceptance Criteria:**
- [ ] Headline: "Senior Product Manager | AI & Regulated Systems | Remote Strategic Advisory"
- [ ] 3-5 case study summaries written from Ocado and SherpasDurden projects
- [ ] Rate positioned at £120-180/hr (premium, not commodity)
- [ ] Profile completeness per Toptal requirements

### Story 5: Skills Audit
**As** Jack maintaining LinkedIn search visibility
**I want** my top skills to reflect AI PM expertise, not legacy skills
**So that** LinkedIn's skills-based search ranking includes me in AI PM results

**Acceptance Criteria:**
- [ ] Top 5 featured skills include: "AI Product Management", "Product Strategy", "Regulated Industries" or equivalent
- [ ] Remove or de-prioritise: "Mobile Platforms", "Agile Methodologies" (legacy signals)
- [ ] Target 10+ endorsements on top 3 skills within 90 days

---

## Scope & Non-Goals

### In Scope (v1 — LinkedIn Overhaul)
- Source-of-truth positioning document (`data/positioning.md`)
- Headline rewrite (options + rationale for Jack to choose)
- About section rewrite (full 5-paragraph)
- Experience bullet optimisation (top 3 roles: SherpasDurden, Panda/Correla, Ocado GPM-Monetisation)
- Skills audit — top 10 skills recommended list
- Featured section curation recommendation
- `/profile` command skeleton (LinkedIn output)

### In Scope (v2 — Toptal)
- Toptal profile copy (headline, expertise summary, 3-5 case studies)
- Rate and availability positioning
- `/profile toptal` command output

### Out of Scope
- Malt profile (v3, after Toptal rating established)
- LinkedIn automation or API integration (platform doesn't permit)
- LinkedIn content strategy / posting cadence (separate feature)
- Portfolio website (future)
- Other job boards (Reed, Indeed, Wellfound) — evaluate after LinkedIn + Toptal
- Changing the SherpasDurden banner image

---

## Constraints & Assumptions

### Technical Constraints
- LinkedIn has no official API for profile editing — all copy must be manually applied
- `/profile` command generates copy only; Jack applies it manually
- Character limits: Headline ≤220 chars, About ≤2600 chars, experience entries ≤2000 chars

### Business Constraints
- SherpasDurden banner stays (brand decision, not changing)
- No false credentialing — titles and dates must be accurate
- About section must not read as "looking for a job" — strategic availability framing only
- Dual-track positioning (FTE + advisory) must coexist credibly

### Assumptions
- Jack has LinkedIn Premium or Recruiter visibility (enables "Open to Work: Recruiters Only")
- The AI Workflow Starter GitHub repo remains public and active
- Toptal vetting process will pass given Jack's Ocado background (strong precedent with similar profiles)
- Malt is lower priority and can wait 6-12 months post-Toptal

---

## Open Questions

1. **Headline final wording** — DECIDED in principle ("Senior AI Product Leader | scale proof | availability"), exact wording to be confirmed by Jack after seeing options
2. **"Recruiters Only" Open to Work** — OPEN: Does Jack currently have LinkedIn Premium? Required to enable private OtW signal.
3. **Toptal vetting timeline** — OPEN: Toptal typically takes 2-6 weeks to vet applicants. Should this run in parallel with LinkedIn updates or sequentially?
4. **Experience bullet depth** — OPEN: Should all Ocado roles get optimised bullets or just the top 2 (GPM-Monetisation + GPM-Platform)?
5. **Featured section** — OPEN: AI Workflow Starter post is there. Should we add the GitHub repo link directly as a Featured Link? And should older SherpasDurden promo posts be removed?

---

## Acceptance Criteria

### AC-FEAT-004-001: Positioning Framework Exists
**Given** Jack needs to create platform copy
**When** he references the positioning framework
**Then** `data/positioning.md` contains: identity statement, two-track availability, headline variants, About architecture, key proof points

### AC-FEAT-004-002: `/profile` Headline Output Valid
**Given** Jack runs `/profile linkedin` or `/profile linkedin --section headline`
**When** the command generates headline copy
**Then** the output contains "AI Product" (semantic match for recruiter searches) AND is ≤220 characters

### AC-FEAT-004-003: About Section Revised
**Given** Jack applies the new About section
**When** any visitor views his profile
**Then** Ocado Group PM credentials (teams, revenue) are visible in the first 200 characters

### AC-FEAT-004-004: `/profile` Command Exists
**Given** Jack runs `/profile linkedin`
**When** the command executes
**Then** it outputs: a headline (≤220 chars), full About section (≤2600 chars), and bullet points for top 3 experience roles — all grounded in `data/professional-profile.json` and `data/positioning.md`

### AC-FEAT-004-005: Skills Updated
**Given** Jack audits his LinkedIn skills
**When** he applies the recommended changes
**Then** top 5 skills feature AI PM-relevant terms, not legacy mobile/agile skills

### AC-FEAT-004-006: Toptal Profile Live (Phase 2)
**Given** Jack completes Toptal vetting
**When** his profile goes live
**Then** headline, summary, and case studies align with the positioning framework (same proof points, different format)

---

## Related Context

### Existing Features
- FEAT-000: Job Application Pipeline — shares `data/professional-profile.json` (32 STAR stories) as source material
- FEAT-003: Recruitment Panel — panel agents can critique profile copy

### References
- `content/positioning.md` — living source of truth for professional identity, proof points, headline variants
- `docs/features/FEAT-004_profile-presence/current-LI-dump.md` — current profile (before state)
- `docs/features/FEAT-004_profile-presence/example-competitor-LI-profile-dump.md` — reference profile (Ferenc Fazekas, similar background, works well)
- `docs/features/FEAT-004_profile-presence/research-linkedin-positioning-2026-04-01T12-00-00Z.md` — research findings
- `data/professional-profile.json` — 32 STAR stories (source material for copy)
- `data/cv-data.base.json` — base CV data (source material for copy)

---

**Next Steps:**
1. Panel critique of positioning strategy (in progress)
2. Jack confirms headline preference from options
3. Jack confirms Featured section changes (remove promo posts?)
4. Proceed to `/blueprint FEAT-004`
