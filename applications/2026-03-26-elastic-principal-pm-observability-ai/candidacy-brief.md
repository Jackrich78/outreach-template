# Candidacy Brief: Elastic — Principal Product Manager AI-driven, Observability
*Created: 2026-03-26 | Generated during: /apply*

> **What this document is:** The fully-formed argument for why Jack is the right hire for this
> specific role. Re-read before recruiter screens and HM interviews.
>
> **When interview is confirmed:** Run `/prep 2026-03-26-elastic-principal-pm-observability-ai --stage phone-screen`

---

## 1. The Candidacy Argument

**Candidacy argument:**
> Jack is the right hire for this role at Elastic because he has already solved in production the exact problem Elastic is trying to solve in Observability — making AI systems trustworthy and reliable at scale — and he brings the platform PM instincts and GPM-level cross-functional leadership to turn that production knowledge into an AI strategy the Observability team can execute.

---

## 2. Positioning Narrative (Recruiter Screen Version)

**Para 1 — Who I am and what I've built:**
"I'm a Principal AI PM based in Barcelona. Most recently I co-founded SherpasDurden — a 3-person specialist AI consultancy working with clients in regulated industries, healthcare and insurance — where I've spent 18 months designing and shipping production agentic systems: RAG knowledge bases, voice agents, multi-agent pipelines. What I've learned from that work is that AI products live or die on how you build the quality layer. I built the evaluation framework for our production RAG agent — tracking retrieval accuracy, generation faithfulness, and safety guardrails in real time — and that experience taught me more about what makes AI trustworthy at scale than any amount of speccing from a distance."

**Para 2 — Why this role, not just any AI PM role:**
"What drew me to Elastic specifically is that this isn't an AI features role — it's an AI strategy role for a product that SREs actually depend on in production. SREs have a near-zero tolerance for AI that can't explain itself or that fails silently. That's exactly the reliability problem I've been working on, and Elastic's architectural advantage — a unified data store for search, observability, and security — is the right foundation to build AI that actually earns that trust. The new VP PM coming from Dynatrace tells me Elastic is serious about winning the AI observability market, not just participating in it."

**Para 3 — What I bring that's hard to replace:**
"Most candidates for a role like this will have one of two things: deep observability domain expertise, or deep hands-on AI building. I have the latter — and more specifically, I have the evaluation and monitoring layer that most AI PMs have never had to build. That's the piece that turns AI demos into products that production teams can rely on. Before that, I ran 4 product teams at Ocado across a £100M eCommerce platform, so I'm not learning what principal-scope roadmap ownership looks like — I've done it. That combination of production AI depth and enterprise PM scale is where I think I can move fastest in this role."

---

## 3. Recommended Stories

### Mandatory Inclusions (FAANG Dimension Coverage)

| Story ID | Title | Dimension | Why Include | Framing Note |
|----------|-------|-----------|-------------|--------------|
| story-017 | Aireo Launch — Testing Gate Failure | Failure & Recovery | Senior interviews always ask for a failure story. Only one in the bank — always include. | Lead with the escalation I made. Own the decision to proceed. Focus on the process improvements that stuck. |
| story-018 | French Client Checkout — Holding Platform Integrity | Conflict / Disagree & Commit | Shows holding a position under client pressure with evidence. Highly relevant to Elastic's multi-tenant architecture context. | The three alternative designs as pre-prepared — this is the move that resolved it. Good signal for Elastic's cross-org influence culture. |

### Role-Specific Selections

| Story ID | Title | Dimension | Why Lead With This | Key Metric / Talking Point |
|----------|-------|-----------|-------------------|---------------------------|
| story-016 | AI Evaluation Framework — Production RAG | Technical Judgment + Ownership | **#1 story for Elastic.** Directly maps to "making AI reliable for SREs" — built the full observability layer (retrieval, generation, safety). | "85-90% per evaluation category — retrieval, generation, and safety." Risk-tiered release gates, not just averages. |
| story-001 | EVI Knowledge Base — 3x Case Speed | Technical Judgment + Customer Impact | RAG with hybrid search (semantic + keyword) — exact Elastic stack architecture. Builds credibility on vector search + knowledge base depth. | "2-3x faster case advice, 60% improvement in throughput." Cite the agent retrieval layer design. |
| story-015 | Multi-Agent Systems — GDPR Research | Technical Judgment + Ownership | Agentic architecture maps to Elastic Agent Builder strategy. External validation: AI Workflow Starter repo. | "1 week to 1 hour." Mention the architectural evolution (Custom GPTs → N8N → Claude Code subagents). |
| story-006 | OKR Framework — Org Transformation | Influence Without Authority + Ownership | Driving adoption "without a mandate" — exactly the dynamic Elastic PMs face with cross-functional AI feature rollouts. | "Full adoption within 2 quarters, sustaining 5+ quarters, zero attrition." |
| story-007 | Design System — 70% Adoption | Influence Without Authority + Scale | Platform PM evangelism story. 70% adoption without mandate, 80% bug reduction. Relevant to Elastic's cross-team AI feature strategy. | "70% adoption. 80% UI inconsistency bug reduction. 60% build time reduction." |
| story-005 | £100M Revenue Platform | Scale & Systems + Ownership | Enterprise PM scope anchor. Deflects any "SherpasDurden is small" concern. | "£100M/year eCommerce monetisation platform, 4 teams, ~35 people." |

### Backup for Depth Probes
| story-022 | Voice Agent Dutch Tool Calling | Technical Judgment + Failure | Strong for any "tell me about a technical failure you had to debug" question. Shows production debugging depth. | "Root cause: semantic ambiguity in Dutch trigger phrases." The "section complete" workaround pattern. |

### FAANG Dimension Coverage Check

- [x] Ownership — story-016, story-015, story-005
- [x] Technical Judgment — story-016, story-001, story-015, story-022
- [x] Ambiguity — story-015 (architecture evolution), story-006 (new dept mission)
- [x] Customer Impact — story-001, story-016 (regulated healthcare)
- [x] Failure & Recovery — story-017 (Aireo launch)
- [x] Conflict / Disagree & Commit — story-018 (French client checkout)
- [x] Influence Without Authority — story-006, story-007
- [x] Scale & Systems — story-005, story-010 (if needed — 25 engineers international expansion)

**All eight dimensions covered.**

> **Story bank gap (structural):** Only one Failure/Recovery story and one Conflict story in the bank. For a final-round panel at Elastic (4-6 rounds expected), prepare a backup for both dimensions before that stage. story-020 (disagreeing with VP on team structure) can serve as a backup Conflict story.

---

## 4. Gap-Handling Scripts

### Gap: No IT Observability Domain (log analytics, SRE, APM)

**Bridge script:**
> "I'll be honest — my observability work has been on the AI systems layer, not the infrastructure layer. I've built the monitoring and evaluation infrastructure for production AI agents — tracking retrieval performance, generation quality, cost and latency in real time. That's a different level of the stack than log analytics and SRE workflows, but the underlying challenge is the same: how do you build a system where the people depending on it in production can actually trust what it's telling them? I'm confident I can get up to speed on the observability domain quickly — Elastic's own documentation is excellent, and I've learned regulated healthcare and insurance context from scratch in 18 months. What I bring from day one is the AI systems depth and the production judgment about when AI fails and why."

**Trigger questions:**
- "Tell me about your experience with observability tools and SRE workflows."
- "Have you worked with log analytics or APM platforms before?"
- "How would you get up to speed on the observability domain?"

---

### Gap: No Elastic Product Experience

**Bridge script:**
> "I haven't worked directly with Elasticsearch or Kibana in a PM capacity. I've been working primarily with Claude-based infrastructure and Python tooling for the AI layer. That said, I've spent time reading through Elastic's docs and I have a reasonable model of how the Agent Builder, Vector Search, and Inference Service fit together — particularly the idea of using Elasticsearch as a unified data corpus for AI. The architectural approach Elastic is taking — single data store for search, observability, and security, with a RAG layer on top — is conceptually close to what I've been building, just at a different scale. I'd expect to get fluent in the Elastic stack through customer conversations and engineering collaboration in the first few weeks."

**Trigger questions:**
- "Have you used Elastic's products before?"
- "How familiar are you with Elasticsearch and the ELK stack?"

---

## 5. Company-Specific Technical Depth

### Topic 1: Elastic Agent Builder and the AI Strategy Context

**What it is:**
Elastic's Agent Builder is a context engineering platform (currently in technical preview) for building AI agents on private data. It allows developers to create AI agents via conversational interface using their own Elasticsearch data. It's one of the key AI product building blocks — alongside Elastic Inference Service and the AI Assistant — that this PM role would need to define the strategy for.

**Jack's angle:**
Jack has built the equivalent architecture in production (Claude Code subagents with specialist roles, orchestration layer, context management). The pattern is conceptually identical — a composable agentic framework on top of proprietary data. He can speak credibly about the design decisions that make these systems reliable: context scoping, tool-calling reliability, escalation triggers, evaluation gates.

**Prepared talking points:**
- "What I've learned from building agentic pipelines is that the hardest problem isn't the AI itself — it's the reliability of the edges. Tool-calling failures and context drift are where production systems break down. I'd expect Elastic Agent Builder to hit similar challenges as customers push it beyond controlled demos into production observability workflows."
- "The most interesting question for the Agent Builder strategy is: how does Elastic define what 'production-ready' looks like for customer-built agents? In my EVI work, we had to build the evaluation layer ourselves. If Elastic bakes that into the platform, it's a genuine competitive moat."
- "The unified data store is Elastic's real advantage here — running AI over the same corpus that already has search, security, and observability data is architecturally cleaner than what Datadog or Dynatrace can offer."

---

### Topic 2: Trust and Reliability as the Core AI Observability Product Problem

**What it is:**
SREs and DevOps teams have near-zero tolerance for AI that fails silently, explains itself poorly, or confidently gives wrong root cause analysis. The killer use case for AI in observability — automated RCA across logs, metrics, and traces simultaneously — only works if SREs trust it enough to act on it without double-checking every answer. Building that trust is both a technical (faithfulness, retrieval quality, citation) and a product (UX, confidence scoring, graceful refusal) problem.

**Jack's angle:**
This is the core challenge story-016 addresses directly. Jack designed the faithfulness thresholds, the risk-tiered release gates, the safety dimension — all specifically to solve the "AI says something with confidence but is wrong" problem in a regulated healthcare context. The stakes in healthcare are if anything higher than in SRE, but the architectural solution is the same: multi-stage evaluation, not just end-to-end accuracy.

**Prepared talking points:**
- "In the EVI work, I learned that the thing that kills AI adoption in high-stakes environments isn't capability — it's one visible failure. If the AI confidently gives a wrong case recommendation, the whole team stops trusting it. You need to design for graceful uncertainty before you design for capability."
- "For Elastic's AI Assistant in observability, I'd want to understand: what's the current strategy for how the assistant communicates uncertainty? Citation-backed answers (showing which log entries or runbook sections support the recommendation) are probably more important than accuracy percentage at this stage."
- "The competitive angle against Datadog is that Elastic can run AI over a unified corpus — security, logs, metrics, APM — in a single query. Datadog can't do that natively. The product question is: how do you surface that capability to SREs in a way that feels like genuine insight, not just search with a chat interface?"

---

### Topic 3: Glassdoor Culture Signals and Interview Navigation

**What it is:**
Elastic's Glassdoor reviews from 2024-2025 flag culture shifts — increased micromanagement, changes to leadership AMA format, surveillance concerns. This is mixed: some of these signals may reflect standard growing-pain responses post-IPO, but they're worth probing. 77% recommend rate and 4.1/5 WLB are still strong. The new VP PM from Dynatrace (joined Sept 2025) signals leadership change energy at the product level.

**Jack's angle:**
Not a story to use — this is context for reading the room and asking the right questions. The interview for this role will likely involve Tanya Bragin (VP Product Observability) and possibly Guido Deinhammer (VP PM, new). Both are senior and likely well-prepared.

**Prepared talking points:**
- Know: Elastic values "curiosity, humility, and collaborative approach" explicitly in their interview guide.
- Know: The interview process includes a ~60 min mock presentation (product strategy or case study) — this is the high-stakes stage. Prepare a specific AI feature definition for an observability product.
- Probe: "How has the PM team's operating model evolved in the last year?" — this gives intel on the culture shift without directly asking about Glassdoor.

---

## 6. Questions to Ask

### Tier 1: Recruiter Screen
- "Can you walk me through the typical interview format and timeline? I saw Elastic usually runs about 32 days — is that accurate for this role?"
- "Is this a net-new headcount, or is the role replacing someone? I'm trying to understand the urgency and what gaps the team is feeling most acutely."
- "What's the remote / Barcelona split for the Observability PM team? Is there an expectation of on-site frequency?"

### Tier 2: Hiring Manager (Tanya Bragin or equivalent)
- "What does the AI strategy for Observability look like today, and where are the biggest unresolved questions that this hire needs to make progress on in the first 6 months?"
- "How does Elastic think about the boundary between the AI features the core product team owns vs what customers build themselves with Agent Builder? That architectural decision feels like the most consequential choice in the AI strategy right now."
- "The Gartner Leader position in Observability is a significant credential — how does the PM team use that signal to prioritise what to build vs what customers expect from a market leader?"
- "What does cross-functional alignment look like between Product and the Elastic AI research team when there's a disagreement about what's technically feasible in the roadmap timeline?"

### Tier 3: Late Stage / Offer Stage
- "How long has Tanya been in the VP Product Observability role, and how does the Observability product org relate to the centralised AI/ML teams at Elastic?"
- "The Glassdoor culture reviews from 2024-2025 mention some changes in how leadership interacts with the team — I'd love to understand what's changed and where things stand now."
- "What's the comp structure for this role — base, equity, and whether the equity is meaningful at the current ESTC price?"

---

## 7. Red Flags to Probe

| Concern | Question to Surface It | Good Answer | Red Flag Answer |
|---------|----------------------|-------------|-----------------|
| Role is "AI feature PM" not "AI strategy PM" | "How much of this role is owning the AI strategy across Observability vs contributing to a pre-existing strategy set by leadership?" | Clear ownership — "you'd be setting the AI strategy" or "co-owning it with Tanya." | "You'd be helping us execute on our AI roadmap." → this is a delivery role, not a strategy role. |
| Observability domain is a hard requirement despite OR language | "The JD says AI/ML or Observability focus — how is the hiring committee thinking about that tradeoff for this hire?" | "We're prioritising AI depth because that's the hard skill to hire for." | "We want someone who knows our observability stack inside out." → Jack's AI track is less relevant here. |
| Culture shift from Glassdoor is structural | "What's changed in how leadership engages with the product team in the last 18 months?" | Honest, self-aware answer about scaling challenges and how they've addressed them. | Defensive or dismissive — "I don't recognise those reviews." → surface-level culture engagement. |
| Salary significantly below principal level | "Can you give me a sense of the compensation range for this role?" | Clear range shared; principal-level comp at a public company should be competitive. | "We don't share ranges until late in the process." → time investment risk without comp alignment. |

---

*When recruiter/HM contact is confirmed: run `/prep 2026-03-26-elastic-principal-pm-observability-ai --stage phone-screen`*
