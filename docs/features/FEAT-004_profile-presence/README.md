# FEAT-004: Profile Presence & Platform Optimisation

**Status:** Complete
**Created:** 2026-04-01
**Implemented:** 2026-04-03
**Feature:** LinkedIn profile + job board platform optimisation

## Summary

Positioning source of truth, `/profile` command, and profile-generator skill. Produces paste-ready platform copy for LinkedIn, Toptal, and Malt from a single positioning framework.

**Note:** `content/positioning.md` persists beyond this feature's lifecycle. It is the living authority for Jack's professional identity and is referenced by CLAUDE.md, brand-voice-v3.md, and about-me-v2.1.md.

## Key Artefacts

| File | Purpose |
|------|---------|
| `content/positioning.md` | Living source of truth — professional identity, proof points, headline, skills |
| `.claude/skills/profile-generator/SKILL.md` | 6-stage profile generation skill (~400 lines) |
| `.claude/commands/profile.md` | `/profile` command entry point |
| `prd.md` | Product requirements — status: Ready |
| `plan.md` | Implementation blueprint |
| `linkedin-copy-v2.md` | Approved LinkedIn copy (apply manually) — skills updated to match audit |
| `linkedin-profile-update-checklist.md` | Section-by-section update guide |
| `skills-audit-final.md` | Definitive 30-skill list with rationale (single source of truth for skills) |
| `research-linkedin-positioning-*.md` | LinkedIn algorithm + positioning research |
| `research-skills-audit-*.md` | LinkedIn skills research |

## Files Modified During Implementation

| File | Change |
|------|--------|
| `content/positioning.md` | Created — living professional identity |
| `.claude/skills/profile-generator/SKILL.md` | Created — 6-stage profile generation skill |
| `.claude/commands/profile.md` | Created — thin command entry point |
| `linkedin-copy-v2.md` | Skills section updated to match `skills-audit-final.md` |
| `content/brand-voice-v3.md` | Replaced inline headline/positioning with pointer to positioning.md |
| `content/about-me-v2.1.md` | Added disambiguation notes + pointer to positioning.md |
| `prd.md` | Status → Ready, positioning framework → pointer, AC-002 rewritten, positioning.md added to references |
| `CLAUDE.md` | Added `/profile` command, positioning.md + SKILL.md to key references, context loading row |

## What Jack Applies Manually

See `linkedin-profile-update-checklist.md`. Priority order:
1. Headline (2 min, immediate search impact)
2. Skills (5 min, keyword discoverability)
3. About section (20 min — from `linkedin-copy-v2.md`)
4. Featured section (add GitHub link, remove SME promo)
5. Experience rewrites (SherpasDurden first)
