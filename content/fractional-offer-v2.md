# Fractional Offer — v2 (Iterated)

> Second pass: shifted from healthcare-first to service-business positioning.
> Incorporates ICP deep-dive, productized service menu, pricing, and architecture direction.
> Generated 2026-04-09. Living document — iterate based on outreach signal.

---

## Positioning Anchor

**Stop saying:** "Regulated industries specialist."
**Start saying:** "Operational AI systems for service businesses where the work is complex, the data is sensitive, and demos aren't enough."

Healthcare and insurance are proof points, not the positioning category. The constraints (sensitive data, compliance, error costs that matter) transfer to every service business with operational consequence.

---

## Offer Statements v2

### A — Ops-led buyers
"I help service businesses automate the operational work that's eating their team's time — quoting, intake, case management, admin workflows — using AI and automation tools that go into production within six weeks. I map the opportunity, build the first system, and make sure it keeps working."

### B — Cost-conscious founder/CEO
"I build automation and AI systems for 20-80 person service businesses: quote processing, client intake, case management, lead pipelines. Fixed-price projects starting at GBP 2,500. Everything ships to production — I don't deliver prototypes."

### C — Buyers burned by AI before
"Most AI projects in service businesses fail between the demo and production. I work the other way: I start with your workflow, identify one high-value process to automate, build it properly, and hand it over running. If the first system doesn't work, you haven't paid for the second."

---

## Service Menu (Productized Ladder)

### Offer 1 — Operations Diagnostic
- **Model:** Fixed, 5 days
- **Price:** GBP 2,500
- **What:** Maps 8-12 operational workflows, scores automation opportunities by effort-to-impact, produces prioritised action plan with "build this first" recommendation. Two live sessions, async between.
- **Deliverables:** Workflow map, opportunity scorecard, build recommendation, 3-month roadmap
- **Buyer:** Ops Director, COO, or founder. Discretionary budget — no committee required.
- **Ladder:** Readout ends with a specific build recommendation → Offer 2. Target conversion 40-60%.

### Offer 2 — First Working System
- **Model:** Fixed project, 6 weeks
- **Price:** GBP 7,500-12,000
- **What:** One system from brief to production. Not a prototype. Scope locked to top Diagnostic opportunity. 30 days support included.
- **Covers:** Email-to-quote automation, client intake processing, knowledge base with AI query layer, voice intake, lead enrichment workflow, meeting intelligence pipeline
- **Deliverables:** Working system in client environment, architecture doc, operator guide, 30-day support
- **Buyer:** Same as Diagnostic. CEO/founder may co-sign.
- **Ladder:** Running system creates demand for robustness + second build → Offer 3.

### Offer 3 — Systems Tuning + Second Build
- **Model:** Monthly retainer, 8-12 weeks
- **Price:** GBP 2,500-3,200/month
- **What:** Keeps first system performing (monitoring, eval framework, edge cases) while running second build in parallel.
- **Deliverables:** Monthly health report, evaluation framework for System 1, second working system
- **Ladder:** Two systems with monitoring cadence → "what does ongoing look like?" → Offer 4.

### Offer 4 — Fractional AI Ops Lead
- **Model:** Rolling quarterly retainer, 8-10 hrs/week
- **Price:** GBP 2,800-3,500/month
- **What:** Embedded strategic support. Prioritises what to build next, reviews vendor decisions, manages external developers, keeps existing systems healthy.
- **Price anchor:** GBP 2,800/mo vs. junior ops hire at GBP 35-40K/yr + NI + management overhead.

### Day Rate (if required)
- GBP 600-750/day. Reduce scope, not rate.

---

## Target Segments (Ranked)

### Primary — Concentrate here for 90 days

#### 1. Insurance Brokers (Not Carriers)
- **Sweet spot:** 20-60 people, independent or mid-market
- **Pain:** FNOL calls (15-25 min structured intake), renewal triage, claims first-notice
- **Voice agent fit:** FNOL is near-identical to the Dutch health questionnaire — same structure, different industry
- **Buyer:** MD/CEO (independent) or Head of Ops/Client Services Director (larger)
- **Where they cluster:** BIBA (conference May, Manchester), Insurance Age, Insurance Post
- **Entry:** AI Readiness Audit (GBP 2,500 Diagnostic)
- **The math:** 4 claims handlers × GBP 30K = GBP 120K/yr. 60% reduction = GBP 72K saving. GBP 25K engagement is obvious.

#### 2. Recruitment Agencies
- **Sweet spot:** 15-60 people, vertical specialists
- **Pain:** Candidate first-screen calls (10-15 per resourcer per day, 60-80% disqualifying in first 5 min)
- **Voice agent fit:** Structured qualifying questions, candidate data (GDPR), clear routing logic
- **Buyer:** MD/Co-founder (15-40 person shop) or Ops Director (40-80)
- **Where they cluster:** APSCo, REC, ASEMPLEO (Spain). LinkedIn: posts about "time-to-shortlist"
- **Entry:** Diagnostic showing cost of manual screening
- **The math:** 5 resourcers × 15 calls/day × 30 min × GBP 20/hr = GBP 187K/yr. Automation of qualifying stage = GBP 75-110K saving.

### Secondary — Build after primary traction

#### 3. Property Management
- **Sweet spot:** 25-60 people, 1,000+ units under management
- **Pain:** Maintenance request triage (200-400 contacts/week for 3,000 units). Structured: address, access, urgency, issue, availability
- **Voice agent fit:** High. Constrained, form-filling, clear branching.
- **Buyer:** Ops Director or MD
- **Where:** ARLA Propertymark, PropTech Connect, Col·legi d'Administradors de Finques (Barcelona)

#### 4. Legal Services (Mid-Market Firms + LPOs)
- **Sweet spot:** 20-80 fee earners (firms) or 30-150 people (LPOs)
- **Pain:** Client intake qualification, matter triage, document assembly from intake
- **Buyer:** Practice Manager / Head of Ops (firms), COO (LPOs)
- **Where:** Law Society, Legal Futures, CLOC
- **Entry:** Diagnostic only — conservative buyers need fixed-scope, low-commitment start

#### 5. Digital Agencies
- **Sweet spot:** 30-70 people, retainer-based
- **Pain:** Client reporting (200+ hours/month), brief processing, proposal generation
- **Buyer:** MD or Head of Ops
- **Caution:** They think ChatGPT already solved this. Must leapfrog the "we already use AI" objection.

#### 6. Compliance Consultancies (via Subcontracting)
- **Sweet spot:** 10-40 people, ex-regulator founders
- **Pain:** AI Act advisory demand from their clients, internal knowledge management
- **GTM:** Subcontracting, not direct sales. Jack as technical AI expert on their engagements.
- **Where:** ICA, FinTech Connect, APD (Spain)

### Tertiary — Opportunistic only

#### 7. Customer Support BPOs (Specialist)
- 30-150 people, regulated-industry clients
- AI directly threatens and assists their model
- Subcontracting route via Sabio Group etc.

---

## Ideal Customer Profile — Precise Definition

A company qualifies when ALL FIVE are true:

1. **Volume-repetitive workflows.** At least one workflow runs 50+ times/week with near-identical structure.
2. **Sensitive or structured data.** PII, regulated data, or commercially sensitive data in the workflow.
3. **Headcount-constrained growth.** Revenue growing, can't hire fast enough. COO doing spreadsheet gymnastics.
4. **Budget signal.** GBP 50-500K/year on operational staffing for the bottleneck role. Jack's GBP 15-40K engagement = plausible fraction of savings.
5. **No internal AI capability, but not AI-phobic.** Heard of ChatGPT, possibly tried it. Not running AI projects internally. Not hired "Head of AI."

**Bonus:** Recent operational trigger (new regulation, lost contract, key hire left, acquisition doubled volume).

---

## Anti-Patterns (Do Not Pursue)

- Creative agencies under 20 people (bespoke work, no repeatable workflows)
- Sole practitioners / micro-firms (owner IS the process, won't change)
- Scale-ups 50-200 who just hired "Head of AI/Digital Transformation"
- Staffing agencies 100+ (enterprise procurement)
- Spanish service businesses under 30 people without an ops function
- Companies recovering from a failed AI pilot (defensive buyer, narrow scope)
- Insurance carriers (procurement makes solo fractional impossible)
- Companies using "AI" as investor positioning with no engineering job ads

---

## Proof Points (Evidence-Verbed)

- **Voice intake agent, Dutch occupational health:** 45-min clinical questionnaire, client-reported 60% cost reduction, production pilot (~150 calls/month). GDPR guardrails, PII detection.
- **Knowledge base + AI agent, same client:** ~2x caseload throughput. Directional, not independently measured.
- **Quote automation, vertical farming:** 60% reduction in processing time. Production use.
- **Platform at Ocado:** 4 teams (~35 people), DORA metrics, deployment frequency ~4-5/week.

---

## Pitch Email Template (Service Businesses)

**Subject:** [Specific workflow] automation — [Company name]

Hi [Name],

I noticed [specific signal — e.g., "you're hiring a third resourcer this quarter" / "your maintenance request volume is up since the portfolio acquisition"].

I run SherpasDurden — we build operational AI systems for service businesses. Recent work: a voice intake agent for a healthcare operator that handles a 45-minute structured call, reduced operational costs by 60%, and went to production in six weeks.

The pattern transfers. [One sentence connecting their specific workflow to your proof point.]

I start with a 5-day operations diagnostic — maps your workflows, scores automation opportunities, tells you exactly where to start. Fixed price, no commitment beyond that.

Worth 20 minutes to see if there's a fit?

Jack Rich

---

## GTM Channels (Updated for Service Businesses)

1. **Warm network activation** — ex-colleagues in ops/product roles. Explicit ask.
2. **Subcontracting** — compliance consultancies, digital transformation firms. "When your bench is full."
3. **Industry associations** — BIBA (insurance brokers, May), APSCo (recruitment), ARLA (property). Speaker slots > attendee.
4. **LinkedIn content** — practitioner observations. 1 post/week.
5. **Toptal / Malt** — complete profiles. Premium positioning.
6. **Cold email** — only after offer validated. Target: specific vertical + recent trigger signal.

---

## Where This Lives (Architecture Direction)

### jacks-outreach (identity vault — read-only for BD)
- `data/professional-profile.json` — proof points
- `content/brand-voice-v3.md` — voice rules
- `content/voice-lexicon-v3.md` — openers/transitions
- `content/positioning.md` — headline, proof points
- `content/fractional-offer-v2.md` — this file

### Open Claw (BD pipeline — builds here)
- `bd/leads/leads.json` — master index (like applications.json)
- `bd/leads/[company-slug]/profile.json` — per-lead enrichment
- `bd/leads/[company-slug]/outreach/` — drafted messages
- `bd/templates/` — outreach templates per offer type
- `.claude/skills/lead-qualifier/` — ICP scoring rubric
- `.claude/skills/outreach-drafter/` — BD outreach drafting
- `.claude/commands/bd-sprint.md` — daily 30-60 min sprint

### Lead Pipeline Stages
`discovered` → `enriched` → `qualified` → `active` → `nurture` → `converted` / `disqualified`

### Per-Outreach Sequence Status
`draft` → `approved` → `sent` → `replied` → `meeting-booked` → `converted` / `declined` / `ghosted`

### Daily BD Sprint (/bd-sprint)
1. **New leads review** (10-15 min) — overnight scrape results, y/n to enrich
2. **Qualify queue** (5-10 min) — Claude scores, Jack confirms/overrides
3. **Outreach drafts** (10-15 min) — [REVIEW GATE] Jack edits and approves
4. **Follow-up flags** (5 min) — 7-day elapsed sequences
5. **Log and sync** (2-3 min) — update leads.json, regenerate pipeline.md

---

## The Imposter Syndrome Reframe

**The false claim you're right not to make:** "Healthcare AI expert" — that's a domain claim.

**The honest claim that's stronger:** "I build AI and automation systems that handle real operational complexity under constraints — sensitive data, compliance requirements, error costs that matter — and the systems work in production."

The healthcare context was the constraint set, not the domain expertise. Those constraints map to:
- Recruitment agencies: candidate PII, GDPR, right to erasure
- Property management: SLA obligations with financial penalties
- Legal services: confidentiality and privilege
- Insurance brokers: FCA obligations, claims data sensitivity
- Compliance consultancies: client regulatory data

The pattern: "AI that fails publicly costs us something real." That's the market you're positioned for.

---

## Voice Agent as Lead Differentiator

The voice agent proof point transfers across segments:

| Segment | Use Case | Structure Match |
|---------|----------|----------------|
| Insurance brokers | FNOL intake (15-25 min) | Near-identical to health questionnaire |
| Recruitment agencies | Candidate first-screen (10-15 min) | Structured qualifying, binary routing |
| Property management | Maintenance triage (5-10 min) | Form-filling with branching logic |
| Legal firms | Client intake (15-20 min) | Matter qualification, urgency routing |
| HR / EAP providers | Employee support intake | Sensitive, structured, escalation paths |

---

## Adjacent Opportunities

- **EU AI Act Compliance Readiness** — GBP 1,200-1,800/day specialist rate. August 2026 enforcement deadline.
- **AI Eval Framework Design** — GBP 8-20K project. For CTOs who built something but can't ship confidently.
- **Workshops: "AI Prototypes to Production"** — half/full day. Sell to accelerators, VCs as curriculum.

---

## Where Service Business Buyers Cluster

### UK
- **Associations:** BIBA (insurance, May Manchester), APSCo (recruitment), REC, ARLA (property), Law Society, CCMA (contact centres)
- **Communities:** Opsy (ops leaders — tier 1), Entrepreneurs' Forum, Legaltech UK Slack
- **Publications:** Insurance Age, Insurance Post, Legal Futures, Raconteur, Bdaily
- **Events:** BIBA Annual Conference, APSCo Connect, PropTech Connect, Legaltech London

### Spain / Barcelona
- **Associations:** ASEMPLEO (staffing), ADECOSE (insurance brokers), Col·legi d'Administradors de Finques (property), APD (data protection)
- **Networks:** Barcelona Tech City, Foment del Treball, PIMEC
- **Events:** South Summit (Madrid, June), 4YFN (Barcelona, Feb)

---

*Source: McKinsey-style consulting team analysis (round 2 — ICP, offer packaging, architecture). Iterate after first 15 outreach emails.*
