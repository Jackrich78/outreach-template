# Candidacy Brief: GitLab — Principal Product Manager, AI Control Plane and Guardrails
*Created: 2026-03-23 | Generated during: /apply*

> **What this document is:** The fully-formed argument for why Jack is the right hire for this
> specific role. Generated at application time. Re-read before recruiter screens and HM
> interviews. This is an externalised memory of the bet made when the application was sent.
>
> **What it is not:** A drill script. Do not fill STAR answers in full -- that's day-before
> territory. The job here is to surface the right stories and arguments, not perfect the
> delivery.
>
> **Foundation:** When an interview stage is confirmed, run `/prep 2026-03-23-gitlab-principal-pm-ai-control-plane --stage [type]`
> to generate the day-before brief. Update this document, don't rebuild from scratch.

---

## 1. The Candidacy Argument

**Candidacy argument:**
> Jack is the right hire for Principal PM, AI Control Plane at GitLab because his rare combination of building production AI governance systems (evaluation frameworks, GDPR/EU AI Act compliance, audit trails) AND leading enterprise platform products (~35 people, £100M platform, multi-tenant RBAC) directly addresses GitLab's challenge of defining AI governance from scratch at a moment when enterprise customers are blocking AI adoption without it, and he has already shipped the governance thinking this role requires -- just not yet labelled as "control plane."

---

## 2. Positioning Narrative (Recruiter Screen Version)

**Para 1 -- Who I am and what I've built:**
"I'm currently co-founder of SherpasDurden -- a 3-person specialist AI consultancy working in regulated industries: healthcare and insurance. For the last 18 months I've been building production AI systems hands-on: RAG knowledge bases, voice agents, multi-agent orchestration, and critically, the governance and compliance infrastructure around them. That means evaluation frameworks with audit trails, GDPR compliance guardrails, PII detection, and EU AI Act compliance work. Before that, I was Group Product Manager at Ocado Technology for three years, leading 4 product teams -- about 35 people -- owning a platform that generated over 100 million pounds a year in eCommerce revenue."

**Para 2 -- Why this role, not just any AI PM role:**
"What caught my attention about this specific role is the timing. GitLab just named Enterprise Guardrails as a top-level pillar at Transcend in February, the Duo Agent Platform went GA in January, and enterprise customers in regulated industries are asking for governance controls before they'll adopt AI features. This is a greenfield mandate to define what AI governance means at platform scale. I've been on both sides of this problem -- I've built the AI systems that need governance, and I've built the compliance frameworks that govern them. The intersection of platform product and AI compliance is exactly where my experience lands."

**Para 3 -- What I bring that's hard to replace:**
"Most candidates for this role will bring either DevSecOps product experience without hands-on AI depth, or AI experience without enterprise platform governance. I bring both. I've built governance systems for shared platforms at Ocado -- design system governance with hierarchical policies, multi-tenant auth with per-retailer RBAC, OKR frameworks across 35 people. And I've built AI compliance infrastructure -- evaluation pipelines with audit trails, EU AI Act compliance frameworks, GDPR guardrails in production healthcare systems. The gap most AI governance PMs have is they've never actually built and evaluated AI systems themselves. I have. That's the depth I bring."

---

## 3. Recommended Stories

### Mandatory Inclusions (FAANG Dimension Coverage)

| Story ID | Title | Dimension | Why Include | GitLab-Specific Framing |
|----------|-------|-----------|-------------|--------------------------|
| story-017 | Aireo Launch -- Testing Gate Failure | Failure & Recovery | Every senior interview asks for failure. Shows ownership of quality, rapid recovery, process improvement. | Frame: quality gates and code freeze process became standard -- governance thinking applied to delivery. |
| story-018 | French Client Checkout -- Platform Integrity | Conflict / Disagree & Commit | Directly demonstrates holding platform architecture integrity against client-specific customisation pressure. | Frame: "I protected the shared platform from client-specific logic that would have created governance debt for every future client." |

> **STORY BANK GAP -- ACTION REQUIRED:** Only one Failure/Recovery story and one Conflict
> story exist in the bank. For GitLab's structured interview process (5-6 rounds), prepare a
> backup for both dimensions before panel stage.

### Role-Specific Selections (Highest JD Relevance)

| Story ID | Title | Dimension | Why Lead With This | Key Metric / Talking Point |
|----------|-------|-----------|-------------------|---------------------------|
| story-007 | Design System Governance | Technical Judgment + Influence | **THE governance story.** Hierarchical policies, adoption metrics, contribution controls across teams. IS a control plane for UI. | 70% adoption without mandate, 80% bug reduction, 60% build time reduction |
| story-016 | AI Evaluation Framework | Technical Judgment + Ownership | **THE AI compliance story.** Audit trails, regression gates, GDPR guardrails, PII detection in production healthcare RAG. | 85-90% per evaluation category, risk-tiered release gates |
| story-014 | Franchise Platform -- Multi-Tenant RBAC | Technical Judgment | **THE access controls story.** Per-retailer auth, store-switching, platform governance preserving shared infrastructure. | ~200 franchise stores, ICA Sweden, multi-tenant architecture |
| story-015 | Multi-Agent Systems -- EU AI Act | Ownership + Technical Judgment | **THE regulatory knowledge story.** EU AI Act + GDPR compliance framework, 1 week to 1 hour. AI Workflow Starter repo. | 1 week to 1 hour, open-sourced framework |
| story-006 | OKR Framework -- Org Transformation | Ownership + Influence | **THE leadership story.** PM mentoring, 4-team transformation, strategic alignment. Maps to "mentor PMs" requirement. | 4 teams, ~35 people, zero attrition, 3 hired, 4 developed, 1 promoted |

### FAANG Dimension Coverage Check

- [x] Ownership (stories 016, 015, 006)
- [x] Technical Judgment (stories 007, 016, 014, 015)
- [x] Ambiguity (story-015 -- multi-agent architecture evolution)
- [x] Customer Impact (stories 016, 014 -- healthcare clients, franchise retailers)
- [x] Failure & Recovery (story-017)
- [x] Conflict / Disagree & Commit (story-018)
- [x] Influence Without Authority (stories 007, 006 -- design system adoption, OKR adoption)
- [x] Scale & Systems (story-014 -- ~200 stores, multi-tenant platform)

> **UNCOVERED DIMENSIONS:** All eight dimensions covered.

---

## 4. Gap-Handling Scripts

### Gap: No direct governance/admin/control-plane product experience

**Bridge script:**
> "I haven't owned a product labelled 'admin console' or 'control plane' -- but I have built governance systems three times over. At Ocado I designed the governance framework for our shared design system: hierarchical contribution policies, adoption metrics, quality controls -- and drove it to 70% adoption across teams without a mandate. On the same platform, I architected the multi-tenant auth with per-retailer role-based access controls for ~200 franchise stores. And at SherpasDurden I built the AI compliance infrastructure -- evaluation frameworks with audit trails, regression gates, GDPR guardrails. The pattern across all three is the same: giving organisations visibility and control over shared resources. That's what a control plane does."

**Trigger questions:**
- "Tell me about a time you built a governance or admin product."
- "What's your experience with control plane products?"
- "Have you shipped policy management or access control features?"

### Gap: No DevSecOps domain experience

**Bridge script:**
> "I haven't worked at a DevSecOps company -- but I've been the enterprise customer for these tools, and I've built internal equivalents. At Ocado I led the platform team focused on developer productivity and internal system excellence. I also open-sourced an AI Workflow Starter that provides production patterns for agentic orchestration -- that's developer tooling. What I'd bring to GitLab's AI control plane isn't DevSecOps tribal knowledge, it's enterprise platform governance thinking and production AI compliance experience. The domain-specific DevSecOps context I'd learn in the first 90 days; the governance and AI judgment takes years to build."

**Trigger questions:**
- "What do you know about the DevSecOps market?"
- "Have you worked in developer tools before?"
- "How would you get up to speed on GitLab's product?"

### Gap: No NIST AI RMF specific experience

**Bridge script:**
> "My regulatory depth is in EU AI Act and GDPR -- I've built compliance frameworks for both in production healthcare systems. NIST AI RMF overlaps significantly: risk categorisation, governance documentation, audit requirements. The regulatory literacy transfers directly. I'd invest in NIST-specific certification or training in the first quarter to fill any gaps in the US regulatory landscape."

**Trigger questions:**
- "What's your experience with NIST AI RMF?"
- "How familiar are you with US AI regulatory frameworks?"

---

## 5. Company-Specific Technical Depth

### Topic 1: GitLab Duo Agent Platform and Governance Needs

**What it is:**
GitLab Duo Agent Platform went GA in January 2026 (release 18.8). It enables agentic AI across the entire SDLC -- foundational agents, custom agents, automated flows. But enterprise customers in regulated industries need governance controls (who can use which AI features, with what data boundaries, under what policies) before adopting AI features. This is the problem the control plane solves.

**Jack's angle:**
Direct experience deploying AI agents in regulated environments (healthcare) where governance wasn't optional. Built the evaluation and compliance infrastructure that made deployment possible.

**Prepared talking points:**
- "I've deployed AI agents in regulated healthcare where the governance question isn't theoretical -- a wrong answer means wrong advice to a patient. I built evaluation frameworks with audit trails specifically because the client needed compliance evidence before going live."
- "The hierarchy problem -- org-level policies cascading to projects with override capabilities -- is structurally identical to what I built for Ocado's multi-tenant platform: retailer-level settings inheriting from platform defaults with per-store overrides."
- "Enterprise AI adoption is gated on trust, and trust requires visibility. Usage analytics, audit logging, policy controls -- these aren't features, they're prerequisites. I've seen this firsthand with healthcare clients."

### Topic 2: EU AI Act Compliance as Product Opportunity

**What it is:**
EU AI Act entered into force August 2024 with phased deadlines through 2027. GitLab serves EU customers who need AI governance features for compliance. GitLab Dedicated targets regulated industries with data sovereignty. The control plane PM needs to translate regulatory requirements into product capabilities.

**Jack's angle:**
Deep EU AI Act knowledge from production compliance work (story-015). Has built frameworks that translate regulatory requirements into actionable technical controls.

**Prepared talking points:**
- "I compressed EU AI Act compliance research from one week to one hour using multi-agent orchestration -- but more importantly, I know how the regulation maps to product features: risk categorisation, documentation requirements, human oversight mandates."
- "GitLab Dedicated for regulated industries signals you already understand the enterprise compliance market. The AI control plane extends that same trust architecture to AI features specifically."
- "The biggest risk I see: enterprise customers will adopt AI features with no governance, then face compliance issues when audited. The control plane needs to be available before full AI adoption, not after."

### Topic 3: GitLab's All-Remote Culture and Async-First Product Management

**What it is:**
GitLab is the largest all-remote company (~2,000 employees). Their handbook-first, async communication culture means the Principal PM needs to operate with high autonomy, document decisions transparently, and influence without being in the same room.

**Jack's angle:**
SherpasDurden operates fully remote across 3 time zones. Ocado Spain team was distributed. The AI Workflow Starter is itself an async-first tool.

**Prepared talking points:**
- "SherpasDurden has been fully remote since day one -- 3 co-founders across different time zones. Every decision is documented, every client interaction is written up. Handbook-first is how I already work."
- "At Ocado I led teams in Barcelona and Hatfield (UK) through a major reorganisation. The design system governance adoption was done through async evangelism -- showing up in feature kickoffs, making progress visible in written updates, not through meetings."
- "GitLab's transparency value aligns with how I build: open-sourcing the AI Workflow Starter, documenting decisions in strategy briefs before building. That's the Principal PM operating model."

---

## 6. Questions to Ask

### Tier 1: Recruiter Screen
- "Why is this role open now? Is it a new function being created, or is someone transitioning out?"
- "What does the interview loop look like for this role -- and is there a take-home assignment?"
- "How many PMs are currently on the AI product teams, and where does this role sit relative to Taylor McCaslin's team?"

### Tier 2: Hiring Manager / First-Round Panel
- "The Transcend event in February named Enterprise Guardrails as a top-level pillar. What's already been built versus what's greenfield? How much of the control plane exists today versus needs to be defined from scratch?"
- "What's the biggest tension right now between shipping AI features fast and enterprise governance readiness? Where are customers pushing back?"
- "How does the AI control plane PM work with the Identity, Fulfillment, and AI Platform teams? Are there existing dependencies or is this PM defining the integration points?"
- "What does success look like for this hire in 6 months? Is it a published strategy and roadmap, or shipped governance capabilities?"

### Tier 3: Late Stage / Offer Stage
- "How long has the VP of Product for AI been in this role, and what's their background?"
- "What's the current headcount plan for the governance function -- is this a single PM or the first hire in a team that will grow?"
- "How does GitLab handle compensation for non-US remote hires in Spain specifically?"

---

## 7. Red Flags to Probe

| Concern | Question to Surface It | Good Answer | Red Flag Answer |
|---------|----------------------|-------------|-----------------|
| Role may be mostly admin/settings product work, not strategic | "What's the balance between building admin capabilities and defining AI governance strategy?" | "Strategy first -- we need someone to define what governance means before building the settings pages" | "We have a backlog of admin features to ship" -- signals execution role, not strategic |
| Scope too broad for one PM | "The JD covers governance, subscription, analytics, audit, compliance. Is this one PM's scope or a team?" | "You'll build the team -- start with strategy, hire PMs as scope grows" | "It's all one PM for now, we'll see" -- signals resource-starved function |
| AI governance may be deprioritised for AI feature velocity | "When AI feature shipping speed conflicts with governance readiness, who decides?" | "The VP of Product for AI owns both -- governance is a strategic priority, not a tax" | "Engineering decides what to ship" -- governance PM will be sidelined |
| Compensation adjustment for Spain may be severe | "How does GitLab's compensation framework apply to Spain-based employees at this level?" | Clear formula, location factor published, equity still meaningful | Vague or evasive -- may indicate significant discount from posted range |
| 99 applicants -- may already have internal candidate | "Is there an internal candidate being considered for this role?" | "No, this is a new function" or honest "Yes, and external candidates are being evaluated equally" | Evasive non-answer -- suggests the role may already be decided |

---

*When an interview stage is confirmed: run `/prep 2026-03-23-gitlab-principal-pm-ai-control-plane --stage [type]` to generate the day-before interview brief. This document is the foundation -- update it, don't rebuild.*
