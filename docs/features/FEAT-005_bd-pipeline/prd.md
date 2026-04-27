# Open Claw — BD Pipeline PRD

> Product Requirements Document for the business development pipeline in the Open Claw project.
> Load this into Open Claw as the foundational spec.
> Generated 2026-04-09 from jacks-outreach planning session.

---

## 1. Problem Statement

Jack Rich runs SherpasDurden, a 3-person AI consultancy. He needs a steady pipeline of fractional/contract work (1-2 days/week per engagement) alongside his permanent job search. Currently, he has no systematic way to:

- Discover companies that might need his services
- Research and qualify them against his offer
- Draft personalized outreach at scale without it feeling templated
- Track the relationship lifecycle across multiple offers over time
- Run a daily BD rhythm that takes 30-60 minutes, not 3 hours

The pipeline must support two modes:
1. **Targeted scraping** — systematic discovery against defined ICP segments
2. **Ad-hoc research** — "I found this company, tell me everything and draft an approach"

---

## 2. Solution Overview

A semi-automated BD pipeline running in Claude Code (Open Claw project) that:

- Takes input from scraping sources, manual URLs, or scheduled discovery
- Researches and enriches companies via Crawl4AI + WebSearch
- Stores leads in a queryable SQLite database
- Scores and qualifies against ICP criteria
- Drafts personalized outreach anchored to specific signals
- Presents a daily queue of 5 outreach messages for Jack's review
- Tracks the full relationship lifecycle including re-outreach with different offers

### What Open Claw Does NOT Do
- Send emails or messages automatically (always manual send)
- Replace jacks-outreach for job applications (separate pipeline, separate posture)
- Store identity/voice/positioning assets (reads from jacks-outreach)

---

## 3. Dependency: jacks-outreach (Identity Vault)

Open Claw reads the following from jacks-outreach via absolute file paths. These are **read-only references** — never duplicated, never modified by Open Claw.

| Asset | Path | Used For |
|-------|------|----------|
| Professional profile | `~/dev/jacks-outreach/data/professional-profile.json` | Proof points for outreach personalization |
| Brand voice | `~/dev/jacks-outreach/content/brand-voice-v3.md` | Voice rules for drafting |
| Voice lexicon | `~/dev/jacks-outreach/content/voice-lexicon-v3.md` | Openers, transitions, closures |
| Positioning | `~/dev/jacks-outreach/content/positioning.md` | Headline, proof points |
| Fractional offer | `~/dev/jacks-outreach/content/fractional-offer-v3.md` | Offer statements, ICP, pricing, DM principles |

**Handoff rule:** Identity and positioning changes happen in jacks-outreach. BD operations happen in Open Claw. One-way dependency. If Jack updates his offer or positioning, Open Claw sees it immediately via the file path — no sync step.

---

## 4. Data Architecture

### 4.1 SQLite Database

Primary data store: `bd/leads.db`

SQLite chosen over JSON because:
- Queryable: "all qualified leads in recruitment segment not yet contacted"
- Reportable: conversion rates, pipeline velocity, segment performance
- Scales to 1,000+ leads without performance issues
- Claude reads/writes via sqlite3 CLI (no dependencies)
- Supports re-outreach: same company, different offer, months apart

Trade-off: not git-diffable. Mitigated by auto-generated `bd/pipeline.md` for human-readable status.

#### Schema

```sql
-- Companies
CREATE TABLE companies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,          -- e.g., "acme-recruitment-uk"
    name TEXT NOT NULL,
    domain TEXT,
    linkedin_url TEXT,
    country TEXT,
    city TEXT,
    vertical TEXT,                      -- e.g., "recruitment", "insurance-broker", "startup"
    sub_vertical TEXT,                  -- e.g., "tech-recruitment", "commercial-insurance"
    stage TEXT,                         -- e.g., "established", "series-a", "bootstrapped"
    headcount_estimate INTEGER,
    description TEXT,
    source TEXT,                        -- e.g., "catalonia-hub", "manual", "linkedin-search"
    source_url TEXT,
    status TEXT DEFAULT 'discovered',   -- discovered|enriched|qualified|active|nurture|converted|disqualified
    fit_score INTEGER,                  -- 0-100
    fit_rationale TEXT,
    recommended_offer TEXT,             -- e.g., "diagnostic", "first-system", "fractional"
    recommended_entry TEXT,             -- e.g., "free-analysis", "diagnostic", "direct"
    notes TEXT,
    discovered_at TEXT NOT NULL,        -- ISO 8601
    enriched_at TEXT,
    qualified_at TEXT,
    updated_at TEXT NOT NULL
);

-- Contacts (multiple per company)
CREATE TABLE contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_id INTEGER NOT NULL REFERENCES companies(id),
    name TEXT NOT NULL,
    title TEXT,
    linkedin_url TEXT,
    email TEXT,
    email_confidence TEXT,              -- "verified"|"guessed"|"unknown"
    is_buyer INTEGER DEFAULT 0,         -- 1 if this is the likely decision-maker
    connection_degree INTEGER,          -- 1, 2, 3, or NULL
    mutual_connections TEXT,            -- comma-separated names
    warmth TEXT DEFAULT 'cold',         -- cold|warm|hot
    notes TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

-- Signals (evidence that a company needs Jack's services)
CREATE TABLE signals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_id INTEGER NOT NULL REFERENCES companies(id),
    signal_type TEXT NOT NULL,          -- "hiring", "funding", "public-mention", "ai-pilot", "trigger-event"
    description TEXT NOT NULL,
    source_url TEXT,
    strength TEXT DEFAULT 'moderate',   -- weak|moderate|strong
    observed_at TEXT NOT NULL,
    created_at TEXT NOT NULL
);

-- Outreach sequences (multiple per company, one per offer)
CREATE TABLE outreach_sequences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_id INTEGER NOT NULL REFERENCES companies(id),
    contact_id INTEGER REFERENCES contacts(id),
    offer_slug TEXT NOT NULL,           -- "diagnostic", "first-system", "free-analysis", "fractional"
    channel TEXT NOT NULL,              -- "email", "linkedin-dm", "warm-intro"
    status TEXT DEFAULT 'draft',        -- draft|approved|sent|replied|meeting-booked|converted|declined|ghosted
    message_draft TEXT,
    message_final TEXT,                 -- after Jack's edits
    follow_up_1_draft TEXT,
    follow_up_1_sent_at TEXT,
    follow_up_2_draft TEXT,
    follow_up_2_sent_at TEXT,
    drafted_at TEXT NOT NULL,
    approved_at TEXT,
    sent_at TEXT,
    replied_at TEXT,
    outcome TEXT,                       -- free text: what happened
    notes TEXT
);

-- Enrichment cache (raw crawl data, avoid re-scraping)
CREATE TABLE enrichment_cache (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_id INTEGER NOT NULL REFERENCES companies(id),
    source TEXT NOT NULL,               -- "website", "linkedin", "crunchbase", "crawl4ai"
    raw_data TEXT,                      -- JSON blob
    scraped_at TEXT NOT NULL
);

-- Daily sprint log
CREATE TABLE sprint_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sprint_date TEXT NOT NULL,          -- YYYY-MM-DD
    leads_reviewed INTEGER DEFAULT 0,
    leads_enriched INTEGER DEFAULT 0,
    leads_qualified INTEGER DEFAULT 0,
    outreach_drafted INTEGER DEFAULT 0,
    outreach_sent INTEGER DEFAULT 0,
    follow_ups_sent INTEGER DEFAULT 0,
    notes TEXT,
    created_at TEXT NOT NULL
);
```

### 4.2 File Structure

```
open-claw/
  bd/
    leads.db                            ← SQLite database (source of truth)
    pipeline.md                         ← Auto-generated human-readable view
    reports/
      weekly-[date].md                  ← Weekly pipeline report
    templates/
      outreach-free-analysis.md         ← Lead magnet offer
      outreach-diagnostic.md            ← GBP 2,500 entry
      outreach-first-system.md          ← GBP 7,500-12K project
      outreach-fractional.md            ← Ongoing retainer
      outreach-subcontracting.md        ← Pitch to consultancies
      follow-up-7day.md                 ← Generic follow-up scaffold
    scrape-sources/
      catalonia-hub.md                  ← Crawl4AI config for startup hub
      linkedin-search-configs.md        ← Search query templates per segment
      manual-finds.md                   ← Running list of URLs Jack pastes
  .claude/
    skills/
      bd-enrich/SKILL.md               ← Research a single company
      bd-qualify/SKILL.md              ← Score against ICP
      bd-draft/SKILL.md                ← Draft outreach message
      bd-report/SKILL.md               ← Generate pipeline reports
    commands/
      bd-sprint.md                      ← Daily 30-60 min sprint
      bd-add.md                         ← Ad-hoc: "research this company"
      bd-scrape.md                      ← Run a discovery scrape against a source
      bd-query.md                       ← Query the database for reports/lists
  CLAUDE.md                             ← Project context, references to jacks-outreach
```

---

## 5. Pipeline Stages

### 5.1 Discovery

**Trigger:** Three entry points.

| Entry | How | Example |
|-------|-----|---------|
| Manual add | `/bd-add https://company.com` | Jack finds a company, pastes URL |
| Batch scrape | `/bd-scrape catalonia-hub --sector ai` | Crawl4AI scrapes a source |
| Scheduled | Cron or manual daily trigger | Overnight scrape of configured sources |

**What happens:**
1. Crawl4AI (via MCP) or WebSearch fetches basic company info
2. Claude extracts: name, domain, country, vertical, headcount estimate, description
3. Creates a row in `companies` table with `status: discovered`
4. Logs any obvious signals (hiring, funding mentions)

**Output:** New entries in `companies` table ready for enrichment review.

### 5.2 Enrichment

**Trigger:** Jack approves enrichment during daily sprint, or `/bd-enrich [slug]`.

**What happens:**
1. Crawl4AI scrapes: company website (about, team, careers), LinkedIn company page
2. WebSearch: recent news, funding announcements, podcast mentions
3. Claude extracts and populates:
   - Detailed description, funding info, team composition
   - Contacts (buyer persona + title + LinkedIn URL)
   - Signals (hiring patterns, public mentions, AI activity, trigger events)
4. Raw crawl data cached in `enrichment_cache`
5. Status updates to `enriched`

**What's NOT in MVP enrichment:** Email finding (Apollo/Hunter), LinkedIn connection degree checking. These are v2 enrichment additions.

### 5.3 Qualification

**Trigger:** Automatic after enrichment, or `/bd-qualify [slug]`.

**What happens:**
1. Claude scores 0-100 against ICP criteria:
   - Volume-repetitive workflows detected (+20)
   - Sensitive/structured data in business (+15)
   - Headcount 15-80 (+15, scale down outside range)
   - Budget signal: operational team size suggests GBP 50K+ bottleneck spend (+15)
   - No internal AI capability visible (+10)
   - Signal quality: each strong signal +8 (max 3 = +24)
   - Anti-pattern detected (-20 each, 2+ = auto-disqualify)
2. Recommends offer (free-analysis, diagnostic, first-system, fractional)
3. Recommends entry wedge and channel
4. Status updates to `qualified` (score >= 60) or `disqualified` (score < 40) or `nurture` (40-59)

**Jack's gate:** Claude presents the score and rationale. Jack confirms, overrides, or adds notes. This calibrates the rubric over time.

### 5.4 Outreach Draft

**Trigger:** Daily sprint Phase C, or `/bd-draft [slug]`.

**What happens:**
1. Claude reads the company's enrichment data and signals
2. Selects the strongest signal as the outreach anchor
3. Loads the appropriate template from `bd/templates/`
4. Loads voice rules from jacks-outreach
5. Drafts a personalized message (max 150 words)
6. Includes: channel recommendation, mutual connection note (if any), suggested send time
7. Creates an `outreach_sequences` row with `status: draft`

**Review gate (hard stop):** Jack reads, edits inline, approves or rejects. No outreach sends without explicit approval.

### 5.5 Send (Always Manual)

Jack copies the approved message and sends via:
- LinkedIn DM (paste into LinkedIn)
- Email (paste into email client)
- Warm intro request (forward to mutual connection)

After sending, Jack runs `/bd-sent [sequence-id]` to update status and timestamp.

### 5.6 Follow-Up

**Trigger:** 7 days after send with no reply.

Claude drafts a follow-up (shorter, different angle, references original). Jack approves. Max 2 follow-ups per sequence. No third cold follow-up.

### 5.7 Outcome Tracking

| Outcome | What happens |
|---------|-------------|
| Reply received | Jack updates status, logs the reply substance |
| Meeting booked | Status → `meeting-booked`, Jack adds notes |
| Converted | Status → `converted`, company status → `converted` |
| Declined | Status → `declined`, reason logged |
| Ghosted (14 days, 2 follow-ups) | Status → `ghosted`, company → `nurture` |

---

## 6. User Workflows (Slash Commands)

### `/bd-sprint` — Daily BD rhythm (30-60 min)

The primary command. Runs five phases sequentially:

```
Phase A: New Leads Review (10-15 min)
  → Shows discovered leads since last sprint
  → Jack: y/n to enrich each
  → Batch enrichment kicks off for approved leads

Phase B: Qualify Queue (5-10 min)
  → Shows newly enriched leads with scores
  → Jack: confirm/override/add notes

Phase C: Outreach Drafts (10-15 min) [REVIEW GATE]
  → Top 5 qualified leads with drafted messages
  → Jack: approve/edit/reject each
  → Approved messages ready to send

Phase D: Follow-Up Flags (5 min)
  → Sequences at 7+ days with no reply
  → Follow-up drafts for approval

Phase E: Log & Report (2-3 min)
  → Update sprint_log
  → Regenerate pipeline.md
  → Show daily summary stats
```

### `/bd-add [url]` — Ad-hoc company research

For when Jack finds a company outside the regular scrape cycle:
1. Crawl4AI scrapes the URL
2. Claude creates company record + enrichment in one pass
3. Scores and qualifies
4. If qualified, drafts outreach immediately
5. Presents the full profile + draft for review

This is the "I found this Barcelona startup" workflow.

### `/bd-scrape [source] [--filters]` — Discovery scrape

Runs Crawl4AI against a configured source:
- `catalonia-hub --sector ai --headcount 15-80`
- `linkedin-search --query "recruitment agency UK 20-50 employees"`
- `manual-list` (processes URLs from `manual-finds.md`)

Creates discovered records in bulk. Review happens in next sprint.

### `/bd-query [question]` — Database queries

Natural language queries against the SQLite database:
- "How many leads per segment?"
- "Show all qualified recruitment agencies I haven't contacted"
- "What's my response rate on diagnostic offers?"
- "Which companies should I re-outreach with the free analysis offer?"

Claude translates to SQL, runs the query, formats the result.

### `/bd-report [weekly|monthly]` — Pipeline reports

Generates a report covering:
- Leads discovered, enriched, qualified, contacted this period
- Response rates by segment and offer type
- Pipeline velocity (days from discovery to first contact)
- Conversion funnel
- Segment performance comparison
- Recommended adjustments

Saves to `bd/reports/weekly-[date].md`.

---

## 7. The Free Analysis Lead Magnet

### What It Is

A lightweight version of the GBP 2,500 Diagnostic, offered free to warm cold outreach:

- Jack reviews one specific workflow the company describes
- Produces a 1-page analysis: current state, automation opportunity, estimated impact, recommended approach
- Delivered as a PDF or brief Loom video (5-10 min)
- No commitment, no follow-up obligation

### Why It Works

- Removes the "why should I pay someone I haven't met" barrier
- Demonstrates Jack's thinking quality on THEIR specific problem
- Creates reciprocity: they got value, now a paid Diagnostic feels natural
- Produces a portfolio of mini-case-studies Jack can reference (anonymized)

### How It Fits the Pipeline

The outreach template for free analysis is different from the diagnostic pitch:

> "I mapped your [workflow] and here's what I'd automate first — no charge, takes me 2 hours, you get a one-page analysis. If it's useful, we can talk about what a full diagnostic looks like."

This becomes the default entry for cold outreach. The diagnostic offer is for warm leads or referrals where trust already exists.

### Template: `bd/templates/outreach-free-analysis.md`

```
Subject: Quick analysis — [workflow] at [Company]

Hi [Name],

I noticed [specific signal]. I run SherpasDurden — we build operational AI and automation
systems for service businesses.

I'd like to do a quick analysis of your [specific workflow] — no charge, takes me a
couple of hours. You'd get a one-page breakdown: what I'd automate, estimated impact,
and how I'd approach it.

No pitch, no follow-up obligation. If it's useful, great. If not, you've lost nothing.

Worth a look?

Jack Rich
```

---

## 8. Crawl4AI Integration

### Setup Requirements

1. Crawl4AI running locally (Docker or Python, port 11235)
2. Registered as MCP server in Open Claw project:
   ```
   claude mcp add --transport sse c4ai-sse http://localhost:11235/mcp/sse
   ```
3. Four MCP tools available: `scrape`, `crawl`, `crawl_site`, `crawl_sitemap`

### Scraping Patterns

| Source | Method | Frequency |
|--------|--------|-----------|
| Company website | `scrape` single URL | On enrichment |
| Catalonia Startup Hub | `crawl_site` with filters | Weekly |
| LinkedIn company page | `scrape` (may need proxy/stealth) | On enrichment |
| Job boards | `scrape` search results | Weekly |

### MVP Without Crawl4AI

The pipeline works without Crawl4AI running. Claude uses WebSearch for enrichment instead. Slower and less structured, but functional. Crawl4AI is an enhancement, not a dependency.

---

## 9. MVP Scope

### Must Have (Week 1-2)

- [ ] SQLite database with schema created
- [ ] `/bd-add [url]` — ad-hoc research + qualify + draft
- [ ] `/bd-sprint` — daily rhythm (even if discovery is manual)
- [ ] `/bd-query` — basic database queries
- [ ] 3 outreach templates (free-analysis, diagnostic, subcontracting)
- [ ] `CLAUDE.md` with references to jacks-outreach assets
- [ ] `pipeline.md` auto-generation

### Should Have (Week 3-4)

- [ ] `/bd-scrape` with Crawl4AI integration
- [ ] Catalonia Startup Hub scrape config
- [ ] Follow-up scheduling and drafting
- [ ] `/bd-report weekly`
- [ ] Sprint log tracking

### Nice to Have (Month 2+)

- [ ] Email enrichment (Apollo.io free tier integration)
- [ ] LinkedIn connection degree checking
- [ ] Scheduled overnight scraping (cron)
- [ ] Segment-specific scoring rubric tuning
- [ ] Re-outreach workflow for different offers to existing leads

---

## 10. Success Metrics

### Leading (track weekly)
- Leads discovered per week (target: 20-30)
- Leads qualified per week (target: 8-12)
- Outreach messages sent per week (target: 15-25)
- Time per daily sprint (target: 30-45 min)

### Lagging (track monthly)
- Response rate by segment (target: 5-15%)
- Meetings booked per month (target: 3-5)
- Diagnostic sold per quarter (target: 2-3)
- Revenue from BD pipeline per quarter (target: GBP 5-15K)

### Calibration
- After 50 outreach messages: review segment performance, adjust ICP scoring
- After 100 outreach messages: review offer conversion, adjust templates
- After first Diagnostic delivery: review pricing and scope

---

## 11. What This Does NOT Cover

- **Job applications** — stay in jacks-outreach with /apply pipeline
- **Content marketing** — separate project/workflow, feeds brand but not this pipeline directly
- **Automated sending** — never. Manual send is a permanent architectural decision.
- **CRM features** — this is not a CRM. It's a lead research and outreach drafting tool. The "CRM" is the SQLite database + pipeline.md view.
- **Client delivery** — once a lead converts, the engagement itself is managed outside this pipeline

---

## 12. Offer Reference

Full offer details in `~/dev/jacks-outreach/content/fractional-offer-v3.md`. Summary:

| Offer | Price | Duration | Entry Point |
|-------|-------|----------|-------------|
| Free Analysis | Free | 2 hours Jack's time | Cold outreach lead magnet |
| Operations Diagnostic | GBP 2,500 | 5 days | Warm leads, referrals |
| First Working System | GBP 7,500-12,000 | 6 weeks | Post-diagnostic |
| Systems Tuning + 2nd Build | GBP 2,500-3,200/mo | 8-12 weeks | Post-first-system |
| Fractional AI Ops Lead | GBP 2,800-3,500/mo | Rolling quarterly | Established trust |

The free analysis is the default cold outreach offer. The diagnostic is for warm leads.

---

## 13. Open Claw CLAUDE.md Skeleton

```markdown
# Open Claw — Business Development Assistant

## Mission
Semi-automated BD pipeline for SherpasDurden fractional/contract work.
Find companies → research → qualify → draft outreach → Jack reviews and sends.

## Identity Assets (Read-Only — from jacks-outreach)
- Professional profile: ~/dev/jacks-outreach/data/professional-profile.json
- Brand voice: ~/dev/jacks-outreach/content/brand-voice-v3.md
- Voice lexicon: ~/dev/jacks-outreach/content/voice-lexicon-v3.md
- Positioning: ~/dev/jacks-outreach/content/positioning.md
- Fractional offer: ~/dev/jacks-outreach/content/fractional-offer-v2.md

NEVER modify these files. Read them when drafting outreach or qualifying leads.

## Key Conventions
1. SQLite database at bd/leads.db is source of truth for all lead data
2. All outreach requires Jack's explicit approval before sending
3. Voice rules from jacks-outreach apply to all drafted messages
4. Max 150 words per outreach message
5. Max 2 follow-ups per sequence. No third cold follow-up.
6. pipeline.md is auto-generated — regenerate after every sprint

## Commands
- /bd-sprint — daily 30-60 min BD rhythm
- /bd-add [url] — ad-hoc company research
- /bd-scrape [source] — discovery scrape
- /bd-query [question] — database queries
- /bd-report [weekly|monthly] — pipeline reports

## Database
SQLite at bd/leads.db. Schema in docs/schema.sql.
Tables: companies, contacts, signals, outreach_sequences, enrichment_cache, sprint_log.
```

---

*This PRD synthesizes research from 7 specialist sub-agents across 2 rounds, incorporating Jack's feedback on positioning, ICP segments, architecture preferences, and daily workflow needs. Load into Open Claw project to begin building.*
