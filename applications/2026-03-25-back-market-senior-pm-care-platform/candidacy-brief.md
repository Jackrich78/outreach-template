# Candidacy Brief: Back Market — Senior Product Manager, Care Platform
*Created: 2026-03-25 | Generated during: /apply*

> **What this document is:** The fully-formed argument for why Jack is the right hire for this role. Re-read before recruiter screens and HM interviews.
> **Foundation:** When a stage is confirmed, run `/prep 2026-03-25-back-market-senior-pm-care-platform --stage phone-screen` to generate the day-before brief.

---

## 1. The Candidacy Argument

**Candidacy argument:**
> Jack is the right hire for Care Platform PM at Back Market because he has owned the internal platform governance model at enterprise scale (Ocado design system, franchise architecture, OKR alignment across 4 teams) AND deployed the specific AI components Care Platform is integrating — production voice intake agents and knowledge base infrastructure in a care operations context — at a company where the sustainability mission is genuine and shared, not acquired.

---

## 2. Positioning Narrative (Recruiter Screen Version)

**Para 1 — Who I am and what I've built:**
I'm co-founder of SherpasDurden, a 3-person specialist consultancy in regulated industries (healthcare, insurance), where I've spent the last 18 months building and deploying production AI systems: voice intake agents, knowledge bases, multi-agent orchestration pipelines. Before that, I spent 7 years at Ocado Technology in Barcelona, ending as Group Product Manager where I ran 4 product teams and owned the internal platform infrastructure for a £100M/year eCommerce system. So I've got two things in parallel: deep enterprise platform experience and recent hands-on AI production work.

**Para 2 — Why this role, not just any platform PM role:**
What specifically draws me to Back Market is the Care Platform mandate. You're doing something genuinely hard: taking a centralized support function and rebuilding it as a platform that business units own autonomously. That's not just a technology migration, it's an organizational transformation. I've watched Back Market launch the repair platform via Evy, double the B2B offering, and expand into new product categories — all of which puts pressure on the care infrastructure to serve increasingly diverse use cases simultaneously. That's a compelling platform product problem.

**Para 3 — What I bring that's hard to replace:**
What I bring that's difficult to find is the combination: I've owned that governance model — how you drive adoption of shared infrastructure across teams who didn't choose your platform — from the Ocado design system and franchise architecture work, and I've personally deployed the AI stack you're trying to integrate into Care Platform, including voice agents and knowledge bases in an operational support environment. Most platform PMs understand the governance side. Most AI PMs understand the tooling side. I've built both at production scale, in a care context. That's the gap I bridge.

---

## 3. Recommended Stories

### Mandatory Inclusions

| Story ID | Title | Dimension | Why Include | Framing Note |
|----------|-------|-----------|-------------|--------------|
| story-017 | Aireo Launch — Testing Gate Failure and Rapid Recovery | Failure & Recovery | Every senior interview asks for this. Only one failure story in the bank — always include. | Lead with the recovery speed and process change. Retrospective shows self-awareness. |
| story-018 | French Client Checkout — Holding Platform Integrity Under Client Pressure | Conflict / Disagree & Commit | Directly maps to what Care Platform PM will face as business units demand custom treatment. | This is the most relevant conflict story for this role. Show the platform governance through the story, not just the conflict. |

### Role-Specific Selections

| Story ID | Title | Dimension | Why Lead With This | Key Metric |
|----------|-------|-----------|-------------------|------------|
| story-007 | Design System — Multi-Domain UX Enhancement | Influence Without Authority + Technical Judgment | Primary platform analogue: shared internal platform, 70% adoption across teams, governance model built to last without enforcement. This is the closest structural match to what Care Platform needs to achieve. | 70% adoption, 80% bug reduction, 60% build time cut |
| story-001 | EVI Knowledge Base — 3x Case Processing Speed | Technical Judgment + Customer Impact | AI in care/support context: built the knowledge base and agent layer that gives care advisors instant access to guidance. Directly demonstrates the AI Care Platform wants to integrate. | 3x throughput, doubled caseload without headcount |
| story-002 | EVI Voice Agent — 60% Cost Reduction | Ownership + Customer Impact | Production voice agent for care/intake operations. Latency budget, escalation triggers, tool-calling reliability — shows PM with production AI judgment, not just product sense. | 60% cost reduction, 150 hours/month reclaimed, 20K case/month scale design |
| story-006 | OKR Framework — Organizational Transformation | Ambiguity + Influence Without Authority | Stakeholder alignment across 4 product teams with no org mandate — directly maps to "co-shape roadmap across multiple business units" in the JD. Zero attrition through structural change. | 4 teams, full adoption in 2 quarters, 5+ quarters sustained |
| story-015 | Multi-Agent Systems — GDPR Compliance Research | Technical Judgment + Scale & Systems | Technical depth signal for Engineering leadership: agentic architecture, context management, orchestration patterns. AI Workflow Starter repo (github.com/Jackrich78/project-starter) is external validation. | 1 week to 1 hour, applied across 3-4 client projects |

### FAANG Dimension Coverage Check

- [x] Ownership — story-002 (voice agent), story-018 (platform integrity)
- [x] Technical Judgment — story-001 (RAG architecture), story-015 (multi-agent), story-018 (platform architecture defense)
- [x] Ambiguity — story-006 (org transformation with no mandate), story-007 (design system with no authority)
- [x] Customer Impact — story-001 (3x throughput), story-002 (60% cost reduction)
- [x] Failure & Recovery — story-017 (Aireo launch)
- [x] Conflict / Disagree & Commit — story-018 (French client checkout)
- [x] Influence Without Authority — story-007 (design system), story-006 (OKR adoption)
- [x] Scale & Systems — story-015 (multi-agent framework), story-005 (£100M platform if needed)

> All eight FAANG dimensions covered.

---

## 4. Gap-Handling Scripts

### Gap: No care/support platform title in work history

**Bridge script:**
> "I haven't sat on the product side of a Zendesk or Freshdesk roadmap — that's the honest version. What I have done is built the AI components that care platforms are integrating right now: a voice intake agent that automated the first 45 minutes of every support case, and a knowledge base that gave case advisors instant, citation-backed answers to their most common queries. I built those for a healthcare care operations team. So my entry point to this problem is from the implementation side — I understand what works in production and what fails in the field. The platform governance model — deciding what gets standardised versus what stays configurable, how you drive adoption across teams who didn't choose your platform — I know that from 4 years at Ocado owning shared infrastructure. The domain specifics of aftersales I'll learn fast; the hard parts I already have."

**Trigger questions:**
- "Have you worked with customer support teams before?"
- "Do you have experience with care operations or aftersales workflows?"
- "What's your background with CRM or support platform products?"

### Gap: Aftersales domain unfamiliar

**Bridge script:**
> "Aftersales operations isn't a domain I've lived inside — returns, warranties, repair workflows. But the Care Platform mandate is about tooling infrastructure, not domain expertise. My job is to understand the internal teams well enough to build the platform they'll actually adopt. I've done that exact research cycle in healthcare: my users were case advisors navigating regulatory guidelines under time pressure, and I had to learn their world to build something useful. The methodology transfers. And honestly, coming in without strong preconceptions about how aftersales 'should' work might make it easier to question what's centralized by habit versus what needs to be centralized for real reasons."

**Trigger questions:**
- "How quickly do you think you could get up to speed on our aftersales processes?"
- "Do you have marketplace or returns experience?"

---

## 5. Company-Specific Technical Depth

### Topic 1: Decentralized Care Architecture

**What it is:**
Back Market is transitioning from a centrally-managed support function to a model where business units (consumer, B2B enterprise, repair platform) own their aftersales experiences through shared Care Platform APIs and tooling. The product challenge is designing shared infrastructure that offers enough flexibility for adoption without sacrificing brand and quality consistency.

**Jack's angle:**
This is structurally identical to the Ocado design system problem (story-007) and the franchise architecture challenge (story-014). In both cases, the hard question was: what's standardized in the platform versus what's configurable per client? The answer is a governance model, not a product decision. Jack has built that governance model and maintained it under pressure.

**Prepared talking points:**
- "At Ocado I ran this for 4 years. The lesson: adoption happens when teams feel the platform gives them more autonomy, not less. The moment they feel like they're working around the platform, you've lost them."
- "The governance problem is different from the technical problem. The APIs can be right but adoption can still fail if business units don't trust the roadmap process."
- "The repair platform launch adds a new consumer of Care Platform infrastructure who wasn't there when the original spec was written. That's a live proof case of why the platform needs to be built for extensibility, not just current use cases."

### Topic 2: AI in Care Operations — Dust Platform and Democratized Building

**What it is:**
Back Market has already committed to AI democratization via the Dust platform — the fraud team built a 6-agent orchestration system in one week with no engineering involvement. Care Platform is the next application of the same pattern: giving business units AI capability they can configure and build with, rather than engineering everything centrally.

**Jack's angle:**
SherpasDurden work is directly analogous. The voice agent and knowledge base were built for non-technical healthcare clients who needed to operate and configure them without engineering support. The deployment, latency, and escalation logic questions that come up in production are exactly what Care Platform PM will need to decide. Jack has production intuition about where these systems fail — tool-calling reliability, language-handling edge cases, human-in-the-loop design.

**Prepared talking points:**
- "The Dust fraud team story is telling: they built 6 agents in a week. The equivalent for Care Platform is building the tooling layer that lets care teams do the same without engineering involvement. That's not just an API problem, it's a developer experience problem for internal users."
- "One thing I learned from the EVI voice agent: AI reliability in care contexts needs explicit escalation triggers. The moment tool calling fails silently, you've lost a support case. That's the kind of production constraint a platform PM needs to own in the spec."
- "AI agent adoption in care operations typically fails not because the AI is wrong, but because the change management failed — agents don't trust it, supervisors don't know how to review it. The platform has to support that trust-building, not just the technology."

### Topic 3: Repair Platform Expansion (Care Complexity Multiplier)

**What it is:**
Back Market launched a repair platform via Evy in September 2025 in France, Germany, and Spain — offering on-demand repairs with a subscription option. This adds a materially new aftersales complexity layer: repair scheduling, technician routing, status tracking, and subscription management all need Care Platform support.

**Jack's angle:**
At Ocado, adding new market contexts (international expansion, franchise business model) always created platform demand that wasn't anticipated in the original spec. Jack's experience is that platform teams that wait to be reactive to these expansions fall behind; the ones that proactively model the new use case before it arrives ship faster.

**Prepared talking point:**
- "The repair platform is interesting to me because it changes what 'care' means for a customer: it's no longer reactive (something went wrong) — it's partly proactive (scheduled maintenance, subscription relationship). Has Care Platform started scoping what that means for the tooling?"

---

## 6. Questions to Ask

### Tier 1: Recruiter Screen
- "Is this a new position, or are you replacing someone who was in this role?"
- "Can you walk me through the typical interview process — how many stages, and what format does each take?"
- "Where are the Care Platform team and Engineering counterparts based — primarily Paris or distributed?"

### Tier 2: Hiring Manager / First-Round Panel
- "What does the Care Platform look like today? How much of the shared platform already exists versus what's being built from scratch?"
- "You launched the repair platform via Evy last September. How does that expansion affect what Care Platform needs to deliver in the next 12 months?"
- "The JD describes a decentralized model — business units owning their own aftersales experiences. What's the biggest internal resistance to that model from teams who are used to centralized support?"
- "What would you want the person in this role to own completely by the end of their first 90 days?"

### Tier 3: Late Stage / Offer Stage
- "Who would this role report to, and how long have they been in that position?"
- "Glassdoor reviews flag compensation as an area of improvement — how does Back Market think about total comp for senior ICs, and is there an equity component?"
- "Is the Barcelona location treated as a full presence in product decisions, or are the key conversations primarily happening in Paris?"

---

## 7. Red Flags to Probe

| Concern | Question to Surface It | Good Answer | Red Flag Answer |
|---------|----------------------|-------------|-----------------|
| Role mandate is unclear or pre-scoped by Paris already | "How much of the Care Platform already exists? What's the PM walking into?" | Concrete: existing APIs/tools listed, clear build mandate | "That's still being defined" or "it depends on the new hire" → no real mandate |
| Decentralization hasn't started and faces real resistance | "What's the biggest internal resistance to the decentralized model?" | Specific, honest engagement: "B2B team wants custom workflows, here's how we handle it" | "Teams are fully supportive" → either untrue or they haven't started the real work |
| Compensation below market | "How does Back Market structure total comp for Senior PMs?" | Clear base + bonus + equity components with ranges | "We pay competitively" without specifics → Glassdoor 3.3/5 compensation rating suggests this is real |
| Barcelona = second-class seat | "Where are product and engineering decisions for Care Platform actually made?" | "Care Platform team is distributed, Barcelona is a full presence" | "Most core discussions are Paris-based, but remote works fine" → Jack would be out of the room |
| Platform role becomes a feature team | "How does the company balance platform investments versus direct customer-facing features?" | Evidence of protected roadmap for platform work | "We balance it case by case" → platform PM risk of being deprioritized whenever consumer features compete |

---

---

## 8. Post-Call Intel (Phone Screen -- 2026-04-01)

### Interview Process (5 steps, confirmed by recruiter)
| Step | Format | Interviewer(s) | Focus |
|------|--------|---------------|-------|
| 1. Recruiter screen | Video call | Recruiter (TA) | DONE -- 2026-04-01 |
| 2. Live case study | With HM + PM | **Ketty** (Hiring Manager) + another PM | Metrics problem, how to prioritise |
| 3. PM role fit | Profile match | TBC | Classical PM competency |
| 4. Stakeholder interview | TBC | **Julie** | Stakeholder management evaluation |
| 5. Values test | TBC | **Jiao Mei** (Head of Internal Care) | Back Market values alignment |

### Key Themes to Prepare For (Next Rounds)
From recruiter's own framing of what they're looking for:

1. **Data-driven decision making** -- monitoring, experimentation, North Star metrics. Jack's evidence: analytics framework at Ocado, checkout optimisation (story-008, £3.50 basket increase), OKR framework (story-006), AI evaluation framework (story-016). Needs to be foregrounded more than in the phone screen.

2. **NOT only AI scope** -- recruiter explicitly said they don't want someone who only works on AI. The AI integration is one part of the Care Platform PM's remit, not the whole job. Rebalance the pitch to lead with platform governance, stakeholder management, and data-driven outcomes.

3. **Stakeholder management in complex environments** -- this is the #1 soft skill signal. Internal customers, multi-team coordination, business unit autonomy. Jack's evidence: design system adoption (story-007), OKR rollout (story-006), French client checkout (story-018).

4. **Customer care personalisation** -- personalising care pages based on user and business needs. Think about this for the case study: how do you approach personalisation for different verticals (consumer vs B2B vs repair)?

5. **Technically fluent but not engineering** -- they want a PM who can have peer-level conversations with the EM and 8 engineers, not a PM who wants to build the AI themselves.

### Salary Intel Update
- **Confirmed band: EUR 80,000 -- 89,000**
- Jack quoted EUR 85-95K -- at the top end of their range
- Negotiation room is tight; equity/bonus structure becomes important

### Team Structure (Confirmed)
- Care area: 5-6 squads
- 1 EM (Jack's primary engineering partner), 8 engineers, 1 shared designer, no QA
- Barcelona office: ~150 people total

### Role Expectations (Confirmed)
- 3 months: understand ways of working
- 6 months: clear impact KPIs
- 12 months: independence, autonomy, respected by stakeholders

### Self-Assessment (for next round prep)
- The 90-second opening leaned too AI-heavy -- needs rebalancing toward platform governance, user needs, driving outcomes
- Voice agent story should lead with user journey understanding, not technology: mapping the intake process, identifying waste, designing escalation paths, creating SOPs
- Data-driven narrative needs strengthening for the case study round

*Next step: If invited to case study, run `/prep 2026-03-25-back-market-senior-pm-care-platform --stage interview-1` to generate HM-round prep.*
