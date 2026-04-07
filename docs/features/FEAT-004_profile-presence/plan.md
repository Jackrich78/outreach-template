---
updated: 2026-04-03T00:00:00Z
---

# Implementation Plan: FEAT-004 Profile Presence & Platform Optimisation

## Technical Approach

### Overview

Three components built in sequence: a **positioning source of truth** (`content/positioning.md`), a **profile-generator skill** (`.claude/skills/profile-generator/SKILL.md`), and a **profile command** (`.claude/commands/profile.md`). The command is the trigger; the skill contains all orchestration logic, following the `/panel` → `recruitment-panel` pattern already established in this project.

The skill is **conversational**, not batch. It runs a 5-stage flow: (0) load source data; (1) check positioning freshness; (2) ask 2-3 clarifying questions before generating — what this run is for, any new work since last update, which proof points to emphasise; (3) generate platform-specific copy in the main thread drawing from positioning.md and professional-profile.json and applying voice rules; (4) review gate — show the draft About section, ask Jack to read it aloud and confirm every number is defensible. Final output is a dated, paste-ready markdown file.

Platform best practices (LinkedIn algorithm weights, Toptal profile requirements, Malt format) are **baked into the SKILL.md as static guidance** sourced from the research already done in this feature. No sub-agent runs on the happy path. **Research staleness is detected via glob-timestamp pattern**: the skill globs for `research-*` files in the feature folder, reads the most recent timestamp from the filename convention (`research-[topic]-YYYY-MM-DDTHH-MM-SSZ.md`), and compares to today. If >6 months old or `--refresh` is passed, it prompts the user and offers to spawn a researcher sub-agent. No metadata field needed — the filesystem is the registry.

`content/positioning.md` is the architectural anchor — Jack's living professional identity document, located alongside other brand assets (`brand-voice-v3.md`, `voice-lexicon-v3.md`, archetypes, audiences). It holds the core narrative, approved headline, verified proof points, and availability framing. The positioning section will be stripped from `prd.md` (which becomes requirements-only) so there's no duplication. The skill reads positioning.md on every run; it's maintained indefinitely, not archived with the feature.

### Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Positioning source of truth | `content/positioning.md` (new) | Lives with other brand assets (voice, lexicon, archetypes). Separate live operational artefact from feature PRD. PRD gets archived; positioning.md persists. Strip positioning section from prd.md. |
| Research strategy | Static in SKILL.md, glob-timestamp staleness detection, `--refresh` flag | Research baked into SKILL.md. Staleness detected by globbing `research-*` file timestamps (filesystem is the registry). If >6 months or `--refresh`: prompt user, offer researcher sub-agent. No metadata fields needed. |
| Skill interaction model | Conversational — questions + review gate | Catches emphasis mismatches and stale claims before they go live. 2-3 questions before generating, review gate after. |
| Scope per run | Full profile by default, `--section` for targeted updates | Full run = complete update package. `--section headline` or `--section experience` scopes to one section — skips full question flow, asks only "what's changed?" then generates that section. Valid sections are platform-specific. |
| Toptal scope | Content only (has account) | Jack has a Toptal account. Skip setup; generate profile copy and case study content. |
| New platforms (Malt) | Content + setup guide | No account yet. Include: what sections Malt requires, rate positioning, availability framing. |
| Output location | `docs/features/FEAT-004_profile-presence/[platform]-copy-[date].md` | Versioned, traceable, keeps all artefacts together. |

---

## Content Directory Interaction

`content/` has three layers. `positioning.md` introduces the first; the other two already exist:

| Layer | File(s) | Purpose | Relationship to positioning.md |
|-------|---------|---------|-------------------------------|
| Identity & positioning | `positioning.md` (new) | Who Jack is professionally — narrative, headline, proof points, availability | **Source of truth.** All other files defer to it for professional identity claims. |
| Voice & style | `brand-voice-v3.md`, `voice-lexicon-v3.md` | How Jack communicates — tone, rules, vocabulary | Keep as-is. Update `brand-voice-v3.md` to remove its inline headline and positioning statement, replacing with a pointer to `positioning.md`. |
| Content strategy | `content-pillars-v3.md`, `archetypes-v3.md`, `audiences-v3.md` | What Jack posts about — themes, formats, audience targeting | No changes needed. These serve LinkedIn content creation, not profile presence. |

`about-me-v2.1.md` — personal backstory (motivations, personality, non-work context). Add a note that professional identity is now in `positioning.md`.

**Phase 1 includes:** updating `brand-voice-v3.md` and `about-me-v2.1.md` to point at `positioning.md` as the authority for professional identity.

---

## File Changes

### New Files

- `content/positioning.md` — Jack's living professional identity document. Core narrative, approved headline, two-track availability, verified proof points, skills top-10, platform adaptation notes. Populated from FEAT-004 session findings. Lives alongside other brand assets in `content/`.
- `.claude/skills/profile-generator/SKILL.md` — Full skill orchestration: 5-stage conversational flow, platform-specific static guidance (LinkedIn/Toptal/Malt), output format spec, voice guardrails, quality checklist.
- `.claude/commands/profile.md` — Thin command entry point. Parses platform arg, `--section` flag, and `--refresh` flag; loads the skill with context.

### Modified Files

- `docs/features/FEAT-004_profile-presence/prd.md` — Update status (Exploring → Ready), add reference to positioning.md, strip the Positioning Framework section (moves to positioning.md), update ACs to be command-output-testable.
- `docs/features/FEAT-004_profile-presence/README.md` — Update status, link to plan.md, list output artefacts.
- `CLAUDE.md` (project) — Add `/profile` to Commands section; add `content/positioning.md` to Key References table.

### Deleted Files

None.

---

## Skill Flow (5 Stages)

```
/profile [platform] [--section <name>] [--refresh]
    │
    ▼
Stage 0: Load source data
    - content/positioning.md (narrative + proof points)
    - data/professional-profile.json (story bank)
    - content/brand-voice-v3.md (voice rules)
    - content/voice-lexicon-v3.md (openers/transitions)
    - Glob for research-* files → check most recent timestamp
    - If >6 months old or --refresh flag → prompt user, offer researcher sub-agent
    │
    ▼
Stage 1: Freshness check
    - Glob content/positioning.md modification date and research-* timestamps
    - If positioning.md not updated in >90 days: surface warning "positioning.md may be stale — has anything changed?"
    - Continue regardless; Jack decides
    │
    ▼
    ┌─────────────────────────────────────────────┐
    │ If --section flag:                          │
    │   Skip Stage 2 (full questions)             │
    │   Ask only: "What's changed for [section]?" │
    │   Jump to Stage 3, scoped to that section   │
    └─────────────────────────────────────────────┘
    │
    ▼
Stage 2: Clarifying questions (full run only)
    - Q1: "What's this run for? (regular refresh / new opportunity type / specific company context)"
    - Q2: "Any new work, clients, or proof points since last update?"
    - Q3: "Any specific emphasis for this platform? (production AI / GTM / platform scale / other)"
    - Answers shape the generation in Stage 3
    │
    ▼
Stage 3: Generate draft (full run or scoped to --section)
    - Headline (platform-appropriate variant from positioning.md)
    - About section (voice-compliant, proof points drawn from professional-profile.json)
    - Experience rewrites (top 3 roles, ownership language, metrics verified against cv-data.base.json)
    - Skills list (from positioning.md skills section)
    - Featured section curation recommendation
    - For Toptal: case study pack (3-5 stories from professional-profile.json)
    - For Malt: + setup guide (sections, rate, availability framing)

    Valid --section values per platform:
    - LinkedIn: headline, about, skills, featured, experience
    - Toptal: summary, cases, rate
    - Malt: description, skills, portfolio, rate
    │
    ▼
Stage 4: Review gate
    - Show generated About section
    - "Read this aloud. Does it sound like you?"
    - "Check every number — are all of these defensible in a conversation?"
    - "Anything to adjust before I write the final file?"
    - Incorporate feedback; regenerate if needed
    │
    ▼
Stage 5: Output
    - Write: docs/features/FEAT-004_profile-presence/[platform]-copy-[YYYY-MM-DD].md
    - Sections clearly labelled for paste
    - Note at top: what to apply, in what order, estimated time
```

---

## Implementation Steps

### Phase 1: Foundation

1. [ ] Create `content/positioning.md` — populate fully from FEAT-004 session: narrative, headline, two-track availability, verified proof points, skills top-10, platform notes
2. [ ] Update `content/brand-voice-v3.md` — remove inline headline and positioning statement, replace with pointer to `content/positioning.md`
3. [ ] Update `content/about-me-v2.1.md` — add note that professional identity is now in `content/positioning.md`
4. [ ] Update `prd.md` — strip positioning section (moved to positioning.md), fix AC-FEAT-004-002 (testable on output), update status to Ready, add reference to positioning.md
5. [ ] Update `README.md` — status, links, output artefacts list

### Phase 2: Core Skill

6. [ ] Create `.claude/skills/profile-generator/SKILL.md` with:
   - When to invoke
   - Stage 0-5 orchestration logic (as above), including `--section` branching
   - Platform sections: LinkedIn (character limits, section order, algorithm signals from research), Toptal (case study format, expertise summary, rate guidance), Malt (marketplace listing format, European market framing)
   - Valid `--section` values per platform
   - Static best practices (sourced from research-linkedin-positioning + research-skills-audit)
   - Voice guardrails: no em dashes >2, no hype, own the work ("I built"), specific brand voice rules
   - Refresh trigger: glob research-* timestamps; if most recent >6 months or --refresh flag passed, prompt user
   - Quality checklist (self-verify before presenting output)
7. [ ] Create `.claude/commands/profile.md` — arg parsing (`platform`, `--section`, `--refresh`) + skill invocation

### Phase 3: Integration

8. [ ] Update `CLAUDE.md` — add `/profile` command, add `content/positioning.md` to Key References
9. [ ] Validate: run `/profile linkedin`, verify output passes ACs
10. [ ] Validate: run `/profile linkedin --section headline`, verify scoped output
11. [ ] Verify: all proof points in output trace back to source files

---

## Tasks (WBS)

- [ ] 1. Foundation (Est: 20k tokens)
  - [ ] 1.1 Create content/positioning.md (Est: 8k tokens, Depends: none)
  - [ ] 1.2 Update content/brand-voice-v3.md — pointer to positioning.md (Est: 2k tokens, Depends: 1.1)
  - [ ] 1.3 Update content/about-me-v2.1.md — pointer to positioning.md (Est: 1k tokens, Depends: 1.1)
  - [ ] 1.4 Update prd.md — strip positioning section, fix ACs (Est: 5k tokens, Depends: 1.1)
  - [ ] 1.5 Update README.md (Est: 2k tokens, Depends: 1.4)

- [ ] 2. Core Skill (Est: 22k tokens)
  - [ ] 2.1 Write profile-generator SKILL.md with 5-stage flow + --section branching + platform guidance (Est: 17k tokens, Depends: 1.1)
  - [ ] 2.2 Write profile.md command (Est: 5k tokens, Depends: 2.1)

- [ ] 3. Integration (Est: 12k tokens)
  - [ ] 3.1 Update CLAUDE.md references (Est: 3k tokens, Depends: 2.2)
  - [ ] 3.2 Validation run: full + section-scoped + AC check (Est: 9k tokens, Depends: 3.1)

---

## Test Strategy

Docs/skills project — no executable code. All validation is manual or through skill self-checks.

### Output Quality Validation (per AC)

**AC-FEAT-004-001: Positioning Framework Exists**
- [ ] `content/positioning.md` exists with sections: identity, narrative, headline, two-track availability, proof points, skills top-10, platform notes
- [ ] All proof points traceable to `professional-profile.json` or `cv-data.base.json`

**AC-FEAT-004-002: Headline Quality (revised — tests command output, not LinkedIn algorithm)**
- [ ] `/profile linkedin` output contains headline with ≥2 of: "Senior AI Product Manager", "Regulated", "Agentic", "Production AI"
- [ ] Headline ≤220 characters
- [ ] No "Product Leader" (ambiguous management signal), no "Open to FTE & Advisory" in headline

**AC-FEAT-004-003: About Section Quality**
- [ ] First 210 characters do NOT open with "Group PM at Ocado" (credential-led) or "SherpasDurden is an" (sales copy)
- [ ] Ocado Group PM credential (teams, people) appears within first 400 characters
- [ ] Voice test: read aloud — sounds like the same person who wrote "My AI had amnesia. Every session started from zero."

**AC-FEAT-004-004: `/profile` Command Produces Full Output**
- [ ] Running `/profile linkedin` produces: headline, About, experience bullets (top 3 roles), skills list, featured section recommendation
- [ ] Running `/profile toptal` produces: headline, expertise summary, 3-5 case studies, rate guidance
- [ ] All proof points in output traceable to source files

**AC-FEAT-004-005: Skills Correct**
- [ ] Output skills list top 10 matches `skills-audit-final.md` ordering
- [ ] "User Experience Testing" and "HubSpot" absent from top 10

**AC-FEAT-004-006: Section-scoped runs work**
- [ ] `/profile linkedin --section headline` generates only headline output, not full profile
- [ ] `/profile linkedin --section experience` generates only experience bullets
- [ ] Section run asks "what's changed?" instead of the full 3-question flow
- [ ] Invalid section name (e.g., `--section foo`) surfaces an error listing valid sections for that platform

**AC-FEAT-004-007: Review Gate Works**
- [ ] After generating About section (or any section with metrics), skill surfaces the draft and asks Jack to read aloud
- [ ] Skill asks Jack to confirm numbers before finalising

### Voice Test (manual — every platform output)

1. Read the generated About section aloud
2. Does it sound like the person who wrote "My AI had amnesia"?
3. Is there a clear point of view in the first sentence?
4. Every metric — can you defend each number in a 5-minute screening call?

---

## Dependencies

### External
None — pure content generation.

### Internal
- `data/professional-profile.json` — story bank, proof points (READ-ONLY)
- `data/cv-data.base.json` — verified metrics and experience bullets (READ-ONLY)
- `content/brand-voice-v3.md` — voice rules (READ-ONLY)
- `content/voice-lexicon-v3.md` — openers, transitions, closures (READ-ONLY)
- Researcher sub-agent — invoked only on `--refresh` or when most recent research-* file timestamp >6 months old

---

## Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| positioning.md drifts from actual experience | High | High | Skill checks file modification age; CLAUDE.md instructs update when taking on new significant work |
| Generated copy violates voice rules | Medium | High | Stage 4 review gate + explicit voice checklist in SKILL.md |
| Static platform guidance in skill goes stale | Medium | Medium | Glob-timestamp staleness detection on research-* files + `--refresh` flag; skill flags if most recent >6 months |
| Proof point claims not traceable to source | Low | High | Skill cross-references each metric against source files before review gate |

---

## Research References

- [research-linkedin-positioning-2026-04-01T12-00-00Z.md](./research-linkedin-positioning-2026-04-01T12-00-00Z.md) — LinkedIn algorithm, headline strategy, About structure, Toptal/Malt comparison
- [research-skills-audit-2026-04-01T14-00-00Z.md](./research-skills-audit-2026-04-01T14-00-00Z.md) — LinkedIn skills strategy, semantic clustering, endorsement patterns
- [linkedin-copy-v2.md](./linkedin-copy-v2.md) — Approved LinkedIn copy from FEAT-004 session
- [skills-audit-final.md](./skills-audit-final.md) — Definitive 30-skill list
- [linkedin-profile-update-checklist.md](./linkedin-profile-update-checklist.md) — Full section audit

### Phase A Interview Answers
- Scope: Full profile by default; `--section` flag for targeted single-section updates
- Research: Static in skill; glob-timestamp staleness detection + `--refresh` flag for fresh sub-agent
- Conversational: Full run = 3 questions + review gate. Section run = "what's changed?" + scoped generation + review gate.
- Toptal: Has account — content only, no setup guide
- New platforms (Malt): Content + setup guide

---

**Ready for Implementation:** [x] Yes
