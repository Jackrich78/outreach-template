# Candidacy Brief: Skyscanner — Principal Product Manager, AI Platform
*Created: 2026-03-26 | Generated during: /apply*

> **What this document is:** The fully-formed argument for why Jack is the right hire for this specific role. Re-read before recruiter screens and HM interviews.
>
> **Foundation:** When an interview stage is confirmed, run `/prep 2026-03-26-skyscanner-principal-pm-ai-platform --stage phone-screen` to generate the day-before brief.

---

## 1. The Candidacy Argument

**Candidacy argument:**
> Jack is the right hire for Principal PM, AI Platform at Skyscanner because he has spent 18 months building and evaluating exactly the infrastructure this role is responsible for — production RAG systems, LLMOps evaluation pipelines, and multi-agent orchestration — and his prior Ocado Platform GPM mandate (developer productivity, internal platform, 35 people, DORA-aligned measurement) is structurally identical to what Skyscanner needs at the ML engineering layer.

---

## 2. Positioning Narrative (Recruiter Screen Version)

**Para 1 — Who I am and what I've built:**
I'm currently Product and Ops Director at SherpasDurden — a 3-person specialist AI consultancy operating in regulated healthcare and insurance. I've spent the last 18 months building and deploying production AI systems: a RAG knowledge base for a Dutch occupational health provider, a multi-dimensional evaluation pipeline covering retrieval, generation, and safety layers, and a multi-agent orchestration framework that I eventually open-sourced. The systems aren't pilots — they're in production, they handle regulated data, and they've had to survive real failure modes. I've been building the things I now want to own at scale.

**Para 2 — Why Skyscanner, not just any AI PM role:**
This role is specifically about developer experience — making it easier for ML engineers to ship GenAI features reliably. That's exactly what I worked on at Ocado as a Platform GPM: I led the team that owned developer productivity and internal system excellence for 35 people across 4 product teams. I introduced OKR frameworks, shipped a shared design system that hit 70% adoption without a mandate, and measured progress through deployment cadence and cycle time metrics — which maps directly to the DORA framing in your JD. The difference at Skyscanner is the layer: instead of front-end engineering tooling, it's ML infrastructure. The PM challenge is identical.

**Para 3 — What I bring that's hard to replace:**
Most candidates you'll see will have PM experience or AI engineering depth — not both with production evidence. I've architected the evaluation pipelines that make AI systems trustworthy, not just functional. I've debugged LLM failure modes in a live voice agent. I've open-sourced a multi-agent framework that other builders are using. At Skyscanner's scale — 100 million travellers, 300+ microservices, a company-wide OpenAI bet — those aren't credentials, they're the prerequisite for this role. I'm the PM who can hold a technical conversation with your ML engineers and then translate it into a platform roadmap that the CPO can fund.

---

## 3. Recommended Stories

### Mandatory Inclusions (FAANG Dimension Coverage)

| Story ID | Title | Dimension | Why Include | Framing Note |
|----------|-------|-----------|-------------|--------------|
| story-017 | Aireo Launch — Testing Gate Failure and Rapid Recovery | Failure & Recovery | Only failure story in the bank — always include; every senior interview asks for this explicitly | Lead with "I escalated the risk formally before launch" — shows proactive ownership not just firefighting |
| story-018 | French Client Checkout — Holding Platform Integrity Under Client Pressure | Conflict / Disagree & Commit | Direct platform architecture protection story; maps perfectly to Skyscanner's multi-tenant ML platform context | Lead with "I protected the platform architecture from client-specific technical debt" — direct parallel to AI Platform role |

> **STORY BANK GAP:** Only one Failure/Recovery story and one Conflict story in the bank. If this role reaches a panel interview stage, prepare a backup story for both dimensions before that stage.

### Role-Specific Selections

| Story ID | Title | Dimension | Why Lead With This | Key Metric |
|----------|-------|-----------|-------------------|------------|
| story-016 | AI Evaluation Framework — Production-Ready RAG System | Technical Judgment, Ownership | Direct: this IS the LLMOps evaluation pipeline work the JD describes. Retrieval/generation/safety layers, golden datasets, risk-tiered release gates — exact language from the role | 85-90% performance per evaluation category in production; prevented PII leakage, GDPR compliance automated |
| story-015 | Multi-Agent Systems — GDPR Compliance Research | Scale & Systems, Ownership | Developer tooling angle: Jack built and open-sourced a reusable agentic orchestration framework. The AI Workflow Starter repo is the external credential that proves he builds for other builders | 1 week → 1 hour research cycles; open-sourced at github.com/Jackrich78/project-starter |
| story-007 | Design System — Multi-Domain UX Enhancement | Influence Without Authority | Developer-facing internal platform product with 70% adoption driven without a mandate — structurally identical to getting ML engineers to adopt new platform tooling | 70% team adoption, 80% UI bug reduction, 60% build time reduction — all without an org-wide mandate |
| story-006 | OKR Framework — Organizational Transformation & Team Building | Ambiguity, Ownership | Ocado Platform GPM mandate was developer productivity + internal system excellence — direct analogue to this role. Use this to bridge the DORA/Core4 gap | 4 teams, ~35 people, zero attrition, full adoption 2 quarters, 5+ quarters sustained |

**Backup story:**
- story-022 (Dutch Tool Calling — LLM Failure Modes): strong technical judgment story about diagnosing language-dependent reliability failure in production. Use if asked for a "debugging a production AI problem" story.
- story-001 (EVI Knowledge Base): backup for RAG/retrieval architecture depth if story-016 doesn't surface naturally.

### FAANG Dimension Coverage Check

- [x] Ownership — story-016 (architected the pipeline), story-006 (platform mandate)
- [x] Technical Judgment — story-016 (eval architecture choices), story-022 (backup)
- [x] Ambiguity — story-006 (new department, no playbook)
- [x] Customer Impact — story-016 (healthcare compliance), story-015 (research acceleration)
- [x] Failure & Recovery — story-017 (mandatory)
- [x] Conflict / Disagree & Commit — story-018 (mandatory)
- [x] Influence Without Authority — story-007 (design system adoption)
- [x] Scale & Systems — story-015 (multi-agent framework architecture)

> **All eight dimensions covered.**

---

## 4. Gap-Handling Scripts

### Gap 1: DORA / Core4 metrics not named in prior history

**Bridge script:**
> "I ran the developer productivity mandate at Ocado for 17 months and measurement was the whole point of the role. We tracked deployment cadence, cycle time, and how quickly teams recovered from incidents — what I now know as DORA's four metrics, though we didn't use that vocabulary at the time. The substance is identical; the environment just named things differently. I've since mapped the DORA framework explicitly to that work. Core4 I know from the Google DORA research — it extends into reliability metrics and team culture indicators. If this role needs someone who can instrument developer experience from scratch, that's exactly what I did at Ocado — I'd just use the DORA taxonomy directly this time."

**Trigger questions:**
- "Tell me about your experience measuring and improving developer productivity."
- "We're specifically looking for familiarity with DORA metrics. Have you used these frameworks?"

---

### Gap 2: Model registry / formal reproducibility pipeline

**Bridge script:**
> "My evaluation framework served as the reproducibility layer. We versioned golden datasets — every model or prompt change was tested against the same baseline before it reached production. Nothing changed in production without going through that gate. We didn't call it a model registry, but the function was equivalent: structured reproducibility, change control, and regression prevention. If the role involves formal model versioning tooling — MLflow, DVC, or similar — I'd treat that as a vocabulary gap I close quickly, not a capability gap. The underlying engineering discipline is the same."

**Trigger questions:**
- "How have you handled model versioning and reproducibility in your AI systems?"
- "What's your experience with MLOps tooling for managing model lifecycles?"

---

### Gap 3: Knowledge graph (vs retrieval systems generally)

**Bridge script:**
> "My retrieval work has been semantic RAG — hybrid search, embedding similarity, chunking design. Structured entity graphs are a layer above that, and travel entities are a genuinely interesting case because the structure is well-defined: airports have IATA codes, routes have directional constraints, destinations have hierarchical relationships. I'd approach knowledge graph design from the retrieval side — start with what questions the AI needs to answer reliably, then design the entity schema and graph structure around those query patterns. The chunking and ingestion pipeline thinking transfers directly; the graph traversal logic is the new layer."

**Trigger questions:**
- "Tell me about your experience with knowledge graphs."
- "The AI-Ready Knowledge area involves building graph-based retrieval systems. What's your background there?"

---

## 5. Company-Specific Technical Depth

### Topic 1: Skyscanner's Observability Overhaul — The Platform Context

**What it is:**
Skyscanner migrated 300+ microservices to OpenTelemetry in 2025, cutting telemetry costs by 90%. This is the engineering infrastructure context in which the AI Platform operates — a highly distributed, cost-sensitive, engineering-led environment that already has strong opinions about observability.

**Jack's angle:**
Jack's AI evaluation pipeline work (story-016) directly connects to observability — the eval framework tracks production performance, costs, and quality metrics as a live observability layer for the AI system. At Skyscanner's scale, the AI Platform observability question isn't "should we instrument this?" — it's "how do we make AI observability as rigorous as service observability?"

**Prepared talking points:**
- "Your OpenTelemetry migration tells me the engineering culture here takes infrastructure observability seriously — that's exactly the mindset I'd bring to the AI Platform. Good evals aren't a one-time check; they're the telemetry layer for AI systems in production."
- "At the scale of 300+ microservices, the AI Platform needs to be observable at the same standard as the rest of the stack — not a special case."
- "I'd want to understand how the ML Platform squad integrates with the broader observability stack today, and where the gaps are for AI-specific signals like faithfulness drift and retrieval hit rate."

---

### Topic 2: AI-Ready Knowledge — The Knowledge Graph Product Area

**What it is:**
The JD explicitly calls out "building and scaling Skyscanner's knowledge graph, retrieval systems, and evaluation frameworks." This is a distinct product area within the AI Platform — likely structuring Skyscanner's travel entity data (airports, routes, destinations, airlines, hotels) into a form that AI systems can query reliably for both internal use and traveller-facing features like natural language search.

**Jack's angle:**
Jack's RAG architecture work (story-001) provides the retrieval foundation — hybrid semantic + keyword search, agent retrieval routing. The travel entity graph is the structured layer that makes semantic search over travel data precise rather than probabilistic. The design question is how to reconcile structured entity data (airport codes, route constraints) with the flexibility of LLM-powered queries.

**Prepared talking points:**
- "The knowledge graph question in travel is interesting because the entities are highly structured — IATA codes, route networks, fare classes — but the queries are increasingly unstructured. The architecture challenge is making structured entity retrieval feel natural to a large language model."
- "I'd want to understand what the current state of the knowledge layer is — is this greenfield, or are you building on top of an existing entity database?"
- "The evaluation framework question for a knowledge graph is different from pure generative AI — precision and recall on entity retrieval are measurable precisely, which is actually an advantage when you're trying to build reliable AI systems."

---

### Topic 3: OpenAI Partnership — External AI Ecosystem Integration

**What it is:**
Skyscanner was the launch partner for OpenAI's ChatGPT Operator in January 2025, and rolled out ChatGPT Enterprise to all employees. This signals a strategic posture: Skyscanner is an active participant in the external AI ecosystem, not just a builder of internal AI. The AI Platform needs to be ready for external integrations — agents running in third-party platforms need access to the same retrieval and knowledge layers.

**Jack's angle:**
Jack's multi-agent framework work (story-015) is relevant here — the architecture of agent orchestration across system boundaries, tool-calling reliability (story-022), and designing APIs that external AI tools can consume reliably.

**Prepared talking points:**
- "The ChatGPT Operator launch partner relationship is interesting — it means the AI Platform's knowledge and retrieval APIs need to be production-grade not just for internal teams but for external agent integrations."
- "Tool-calling reliability across language boundaries and external orchestrators is a genuinely hard problem — I've debugged that specific failure mode in production."
- "I'd want to understand how the internal platform roadmap prioritises internal developer experience vs. enabling external AI partnerships — those are different design constraints."

---

## 6. Questions to Ask

### Tier 1: Recruiter Screen
- "Is this a new role or a backfill? I want to understand what gap Skyscanner is trying to close with this hire."
- "Who would I be reporting to — is the Product Director AI role filled, or is this Principal PM position reporting into an existing leader?"
- "What does the interview process look like from here — stages, formats, approximate timeline?"

### Tier 2: Hiring Manager / First Round
- "What does the AI Platform look like today — what's already built and what's the most urgent gap the PM needs to address in the first 90 days?"
- "The JD specifically calls out DORA and Core4. Are those metrics already being tracked, or is establishing that instrumentation part of what this hire needs to deliver?"
- "How does the PM interact with the ML Platform engineering squad — does product own the roadmap, or is it driven jointly with the engineering EM?"
- "What's the biggest friction point for ML engineers trying to ship GenAI features today? What does 'frictionless' actually mean in practice here?"

### Tier 3: Late Stage / Offer
- "Who would I report to, and how long have they been in that role? I want to understand the leadership stability around this hire."
- "Compensation range — the JD doesn't state a figure. What's the band for this level?"
- "Is there an equity component, and if so, what does vesting look like?"

---

## 7. Red Flags to Probe

| Concern | Question to Surface It | Good Answer | Red Flag Answer |
|---------|----------------------|-------------|-----------------|
| Role is underfunded / PM with no team | "What's the resourcing model for the AI Platform PM — is there an engineering squad already assigned, or does this PM need to build the case for headcount?" | Clear squad exists; PM is joining an established team or a planned team with leadership buy-in | "You'd be our first PM on this, defining the team from scratch" — flag for stage and funding clarity |
| No clear product strategy yet | "Is the AI Platform roadmap already defined, or is defining it the first deliverable?" | Roadmap exists with 12-month horizon; PM shapes and extends it | "We need you to come in and tell us what to build" without any strategic anchor — signals undirected mandate |
| Engineering culture resistance to PM on platform | "How does the ML Platform engineering team typically engage with product management? Do they have a history of PM partnership or is this new?" | Engineers have worked with PMs before; receptive to product-led platform thinking | "The engineers are very autonomous; the PM's role is more of a coordinator" — signals PM without real authority |
| Salary below market for Principal PM Barcelona | "What's the compensation range for this role?" (ask directly at offer stage) | €100K–€140K base + bonus — consistent with Barcelona Principal PM market rate | <€90K or vague "competitive" without specific figure — probe further or decline |
| 200+ applicants = screening on keywords, not depth | Ask recruiter: "What are the top 3 things that made a strong candidate stand out so far?" | Specific technical + platform PM capabilities named | Generic "experience in AI PM" — signals unclear evaluation criteria |

---

## Logistics

- **Application method:** LinkedIn → Skyscanner careers page (skyscanner.net/jobs/job/7411197)
- **Referral context:** None. Direct application.
- **Recruiter contact:** Not identified — direct application
- **JD URL:** https://www.linkedin.com/jobs/view/4323609868/
- **Applicant count:** 200+ (posted ~2026-03-12)
- **Avg hiring timeline:** ~32 days (Glassdoor estimate)
- **Interview difficulty:** 2.82/5 (moderate — Glassdoor)

*When a recruiter or HM reaches out: run `/prep 2026-03-26-skyscanner-principal-pm-ai-platform --stage phone-screen`*
