# Sniper Outreach Pipeline — PRD

> Product Requirements Document for targeted proactive outreach to startups.
> Builds in Open Claw (JNA assistant project). Identity assets read from jacks-outreach.
> Generated 2026-04-27 from discovery session.

---

## 1. Problem Statement

Jack Rich needs to proactively reach out to specific startups where he wants to work as a fractional or full-time product leader. This is fundamentally different from responding to job postings (`/apply`) — it means identifying companies he genuinely wants to work with before they've posted a role, finding the right person, and reaching out directly.

Warm network is exhausted. No systematic way currently to:
- Identify and research sniper-target companies
- Find the right contact (founder, CPO, CTO depending on size)
- Craft a genuine, personalised LinkedIn DM that doesn't read as sales copy
- Track outreach, follow-ups, and pipeline across targets

---

## 2. How This Differs from the BD Pipeline

The existing BD pipeline (FEAT-005) is for selling SherpasDurden services to operational buyers. This feature is different in every dimension:

| Dimension | BD Pipeline | Sniper Pipeline |
|-----------|-------------|-----------------|
| Offer | Operational AI services (GBP 2,500 diagnostic) | Product leadership — join the team |
| Buyer | Ops Director, COO, CEO of service business | Founder, CPO, CTO of startup |
| Message tone | B2B sales, outcome-focused | Peer-to-peer, genuine interest |
| Fit criteria | Repeatable workflows, compliance need | AI-building culture, right stage, interesting problem |
| Input method | Scraping + manual | Manual curation only (Jack provides URLs) |
| Channel | Email primary | LinkedIn DM primary |

Both pipelines share the same CRM database in Open Claw. A `target_mode` field differentiates records.

---

## 3. Solution Overview

A sniper outreach pipeline inside Open Claw that:
1. Accepts company URLs or names from Jack
2. Researches each target (what they're building, team, stage, funding, recent news)
3. Scores fit against Jack's employment-target criteria
4. Identifies the right person to contact
5. Drafts a personalised LinkedIn DM (<150 words) in Jack's voice
6. Jack reviews, edits, and sends manually
7. Status tracked in CRM db

**What it does NOT do:**
- Send messages automatically — always manual
- Replace `/apply` for formal job applications (separate posture, separate pipeline)
- Handle service/consulting sales (that's the BD pipeline)

---

## 4. Target Company Profile

### Ideal Fit

A company qualifies when MOST of these are true:

- **Building AI products** (not just using AI tools) — software, systems, agents
- **Stage:** Series A/B funded, or bootstrapped with clear traction. Team 10-100 people.
- **Culture signals:** Fast-moving, technical leadership, no politics, small team ethos
- **Product gap visible:** No Head of Product, or product clearly under-resourced vs. engineering
- **Domain:** Open — not sector-constrained. AI-native beats sector-specific.
- **Geography:** Remote-friendly, or Spain/UK based

### Anti-Patterns (Do Not Target)

- Companies with a Head of Product or CPO already in post (no gap to fill)
- Large companies (100+ people) — different pace, different process
- Non-technical founders with no AI ambition
- Companies building AI as a thin wrapper (ChatGPT reskins)
- Agencies, consultancies, professional services firms

---

## 5. User Workflow

### Primary: `/sniper-add [url or company name]`

Single-company workflow. Most common entry point.

```
1. Input:       Jack provides URL or company name
2. Research:    Scrape website + WebSearch
                → What they're building, product description
                → Team composition and size estimate
                → Funding stage and amount (if public)
                → Recent news, launches, job postings
                → Product gap signals (no PM job posted, engineering-heavy team)
3. Contact:     Identify the right person to message
                → <30 people: founder (CEO/CTO/CPO)
                → 30-100 people: Head of Product or CPO
                → No product role: CTO or CEO directly
                → Find LinkedIn profile URL
4. Score:       0-100 fit against employment-target criteria (see Section 6)
5. Draft:       LinkedIn DM <150 words (see Section 7)
6. Present:     Full company profile + contact card + DM draft for Jack's review
7. Review:      Jack approves / edits / rejects
8. Send:        Jack copies to LinkedIn manually
9. Log:         /sniper-sent [id] updates CRM status + timestamp
```

### Secondary: `/sniper-batch [file]`

Bulk input. Jack provides a list of URLs or company names (one per line, or a markdown list). System processes each through the same flow as `/sniper-add`, presents a prioritised queue ranked by fit score for Jack's review.

### Tertiary: `/sniper-sprint`

Daily 20-30 minute rhythm:
- Phase A: Newly researched targets ready for DM review
- Phase B: Follow-up flags (7+ days, no reply)
- Phase C: Status update (log sent/replied/meeting-booked)

---

## 6. Fit Scoring (Employment Target Rubric)

Score 0-100. Used to prioritise the review queue, not to auto-disqualify.

| Signal | Points |
|--------|--------|
| Building AI products (not just using them) | +20 |
| Product gap visible (no PM in post, engineering-heavy) | +20 |
| Stage: Series A/B or bootstrapped with traction | +15 |
| Team size 10-80 (sweet spot) | +10 |
| Technical founder(s) who ship | +10 |
| Remote-friendly or Spain/UK based | +10 |
| Interesting problem domain (Jack's personal read) | +10 |
| Recent hiring activity (growth signal) | +5 |
| **Anti-pattern detected** | -20 each |

Threshold:
- 70+: Draft DM immediately
- 50-69: Surface for Jack's manual judgement
- <50: Flag as low-fit, skip unless Jack overrides

---

## 7. LinkedIn DM Architecture

**Constraint:** Max 150 words. Must not read as a sales pitch or template.

**Structure:**
1. **Observation** (1 sentence): Something specific about what they're building. Proves Jack did the work.
2. **Credential anchor** (1-2 sentences): One proof point — Ocado scale or AI in production — whichever is more relevant to what they're doing.
3. **The ask** (1 sentence): Direct. "I'd like to explore working together."
4. **CTA** (1 sentence): Low friction. "Happy to chat for 20 minutes if timing is right."

**Voice constraints (from `brand-voice-v3.md`):**
- No hype language, no AI buzzwords
- No "I help companies..." opener (reads as sales)
- No em dashes (zero — Jack's cover letter preference applies here too)
- Lead with what they're building, not what Jack offers
- Direct but warm. Peer energy, not pitch energy.

**Three DM variants by contact type:**
- `founder-technical`: Lead with the build. Reference engineering depth or technical decision.
- `founder-nontechnical`: Lead with the product outcome or user problem they're solving.
- `cpо-head-of-product`: Peer-to-peer. "I've been watching what you're shipping."

---

## 8. Identity Assets (Read from jacks-outreach)

Open Claw reads these as read-only references. Never duplicated, never modified by Open Claw.

| Asset | Path | Used For |
|-------|------|----------|
| Fractional offer | `~/dev/jacks-outreach/content/fractional-offer-v3.md` | Positioning, proof points for DM personalisation |
| Brand voice | `~/dev/jacks-outreach/content/brand-voice-v3.md` | Voice rules for drafting |
| Voice lexicon | `~/dev/jacks-outreach/content/voice-lexicon-v3.md` | Openers, transitions, closures |
| Professional profile | `~/dev/jacks-outreach/data/professional-profile.json` | STAR stories for proof point selection |
| Positioning | `~/dev/jacks-outreach/content/positioning.md` | Headline, proof points with evidence verbs |

---

## 9. CRM Schema Additions (Open Claw)

Extends the existing `companies` and `outreach_sequences` tables from FEAT-005.

```sql
-- Add to companies table
ALTER TABLE companies ADD COLUMN target_mode TEXT DEFAULT 'service-client';
-- Values: 'service-client' | 'employment-target'

ALTER TABLE companies ADD COLUMN employment_type TEXT;
-- Values: 'fractional' | 'full-time' | 'either' | NULL

ALTER TABLE companies ADD COLUMN product_gap_signal TEXT;
-- Free text: what signals suggest they need product leadership

-- No changes needed to contacts or outreach_sequences tables
-- offer_slug in outreach_sequences: use 'fractional-pm' or 'full-time-pm'
-- channel: 'linkedin-dm' (primary for this pipeline)
```

---

## 10. MVP Scope (Week 1-2 in Open Claw)

### Must Have

- [ ] `/sniper-add [url]` — single company: research → qualify → DM draft → review
- [ ] Fit scoring rubric (employment-target version, see Section 6)
- [ ] DM template framework (3 variants: founder-technical, founder-nontechnical, cpo-peer)
- [ ] CRM schema additions (target_mode, employment_type fields)
- [ ] Identity asset file paths configured in Open Claw CLAUDE.md
- [ ] `/sniper-sent [id]` — update status after manual send

### Out of MVP

- `/sniper-batch` — bulk processing (Phase 2)
- `/sniper-sprint` — daily rhythm (Phase 2)
- Follow-up scheduling (Phase 2)
- Email channel (future — LinkedIn DM first)
- Automated scraping/discovery (future — Jack curates targets manually for now)

---

## 11. Success Metrics

### Leading (weekly)
- Companies researched per week: 10-20
- DMs drafted and approved: 5-10
- DMs sent per week: 5-10

### Lagging (monthly)
- Response rate: target 15-25% (personalised DM, sniper targeting)
- Meetings booked per month: 2-4
- Fractional engagements started per quarter: 1-2

### Calibration signal
- After 30 DMs: review response rate by company type. Adjust fit scoring weights.
- After first meeting booked: review what the DM said. Replicate the pattern.

---

## 12. Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| LinkedIn DM first | Yes | Direct, contextual (they can see Jack's profile), lower friction than cold email |
| Manual send always | Yes | Quality control, no automations that could send the wrong message |
| Manual curation | Jack provides URLs | No scraping for now — sniper implies precision, not volume |
| Same CRM db | Yes | One pipeline view. target_mode separates service leads from employment targets |
| No service menu | Correct | This pipeline pitches Jack as a person, not a service. No diagnostic offer, no pricing. |

---

*Generated from 2026-04-27 discovery session. Port to Open Claw (JNA assistant) to begin building. Identity assets remain in jacks-outreach as read-only references.*
