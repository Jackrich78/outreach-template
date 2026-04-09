# FEAT-005: Business Development Pipeline

**Status:** Planning
**Implementation:** Open Claw project (separate repo)
**PRD:** [prd.md](prd.md)

## Summary

Semi-automated BD pipeline for SherpasDurden fractional/contract work. Discovers, researches, qualifies, and drafts outreach to potential clients for AI and automation services.

## What Lives Here (jacks-outreach)

- PRD and planning documents (this folder)
- Identity assets referenced by Open Claw: positioning, voice, offer docs (in `content/`)
- Fractional offer v2: `content/fractional-offer-v2.md`

## What Lives in Open Claw

- SQLite lead database and pipeline tracking
- Crawl4AI scraping configs and enrichment workflows
- Outreach drafting skills and templates
- `/bd-sprint` daily command and supporting skills
- All BD operational code

## Handoff

Open Claw reads identity assets from this project via absolute file paths. One-way dependency. Updates to positioning or offer docs here propagate automatically.
