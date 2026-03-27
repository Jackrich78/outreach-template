# Research Brief: Skyscanner — Principal Product Manager, AI Platform
*Compiled: 2026-03-26*

---

## 1. COMPANY DEEP DIVE

### The Basics
- **Founded:** 2003, Edinburgh, Scotland
- **Valuation / Stage:** Acquired by Ctrip (Trip.com Group) in November 2016 for $1.8B; private, no public valuation since
- **Investors:** Trip.com Group (primary owner)
- **HQ:** Edinburgh, Scotland. Offices in London, Barcelona, Budapest, Sofia, Shenzhen
- **Scale:** ~1,360-1,468 employees; ~$298M annual revenue; ~100 million travellers monthly
- **Impact / Product:** Global travel search engine — flights, hotels, car rentals. Free comparison service directing bookings to travel providers. Vision: "world's number one travel ally"

### Leadership
| Name | Role | Background |
|------|------|------------|
| Bryan Batista | CEO (from June 2025) | Previously COO at Skyscanner; replaced John Mangelaars |
| Andrew Phillips | CTO | Driving business-wide AI rollout; all employees expected to be AI-literate |
| Piero Sierra | Chief AI Officer | Announced Skyscanner's OpenAI ChatGPT integration and AI product launches |

### Recent Milestones (last 12-18 months)
1. **Jan 2025:** Skyscanner launch partner for OpenAI ChatGPT Operator — AI agent for flight search/comparison in browser. CEO-level strategic commitment to OpenAI ecosystem.
2. **Apr 2025:** ChatGPT Enterprise rolled out to every Skyscanner employee — AI literacy is organisation-wide mandate, not just engineering.
3. **May 2025:** New CEO Bryan Batista appointed (former COO) — internal promotion signals continuity, operational emphasis.
4. **2025:** Observability overhaul — migrated 300+ microservices to OpenTelemetry, cut telemetry costs 90%. Strong signal on infrastructure maturity and platform investment.
5. **2025:** Supercharging Codex with JetBrains MCP internally — AI coding tools embedded in engineering workflow; the AI Platform team serves engineers who are themselves AI-augmented.
6. **Feb 2025:** Invested in Klook (Series E-III) — travel ecosystem play, not core AI.

### What This Tells You
- Skyscanner has made a clear strategic bet on AI — OpenAI partnership, ChatGPT Operator, enterprise AI rollout. The AI Platform is foundational to this bet landing.
- CTO Andrew Phillips is the AI champion. The Principal PM AI Platform role reports into this mandate. The Product Director - AI role (also open) is likely the direct HM or close peer — both roles are hiring simultaneously.
- Engineering culture: Tribes and Squads, high autonomy, data-centric, experimentation-led. 300+ microservices with OpenTelemetry — mature, distributed systems environment. The PM needs to understand this complexity.
- CEO change (COO → CEO) mid-2025 suggests operational focus over product-led expansion. AI investment is a strategic exception to operational conservatism.

---

## 2. PRODUCT PORTFOLIO

### Core Products
| Product | What It Does | Your Relevance |
|---------|-------------|----------------|
| Flight/Hotel/Car Search | Metasearch aggregating 100M+ monthly users | Scale context; AI Platform serves features at this scale |
| Natural Language Search | AI-powered search — typed or spoken queries in app | Consumer-facing GenAI powered by the platform you'd own |
| ChatGPT Operator Integration | AI agent for flight search within ChatGPT | External AI ecosystem positioning; internal platform must support these integrations |
| ML Platform (internal) | Real-time ML serving for ranking, recommendations, price accuracy | Direct scope — the squad building production ML foundations is the engineering partner |
| AI-Ready Knowledge (in development) | Knowledge graph and retrieval systems for internal + traveller-facing AI | Explicit scope in JD — you'd own this product area |

### Key Technical Details
- 300+ microservices; OpenTelemetry for observability
- Python, JavaScript/Node.js, React (frontend)
- ML Platform squad: real-time ML serving, ranking, recommendations, price accuracy
- OpenAI partnership (ChatGPT Operator, ChatGPT Enterprise)
- JetBrains MCP + Codex for internal AI coding
- Cloud: AWS referenced in Product Director JD (Bedrock mentioned as cloud AI platform)
- Knowledge graph and retrieval systems explicitly in scope for this PM role

---

## 3. THE ROLE: WHAT THEY ACTUALLY WANT

### Reading Between the Lines
This is not a consumer product PM role — it is an internal developer platform PM role. The "traveller-facing" language in the JD is misleading; the direct customer is the ML engineer and data scientist who needs to ship GenAI features reliably.

The explicit DORA/Core4 callout is unusual — this tells you the team is rigorous about developer experience measurement, not just feature shipping. Someone on the hiring side knows these frameworks and will probe for them.

"AI-Ready Knowledge" (knowledge graph + retrieval) is a distinct product area that likely sits alongside the infrastructure work — not just plumbing, but a product that structures Skyscanner's entity data (airports, routes, hotels, destinations) for AI consumption.

Hiring two senior roles simultaneously (Principal PM AI Platform + Product Director AI) signals that AI is a new strategic function being built, not a mature team being replaced. First people in define the shape of the org.

The "influence through expertise rather than hierarchy" language is standard in matrixed orgs — but combined with a Tribes and Squads culture, it specifically means the PM needs to earn credibility with ML engineers who have high autonomy and may have worked at the company longer.

### Likely Responsibilities
1. Own GenAI platform roadmap: infra layer (model serving, LLMOps, prompt tooling) + developer experience (evaluation tooling, CI/CD for model changes)
2. Define developer satisfaction metrics — DORA/Core4 adapted for ML teams; run quarterly developer surveys; track engineering velocity
3. Build AI-Ready Knowledge product — knowledge graph design, ingestion pipelines, retrieval architecture for both internal RAG applications and traveller-facing AI
4. Set AI governance framework — responsible AI policies, privacy guardrails, compliance posture with data governance team
5. Cross-functional alignment — translate platform roadmap into enabling consumer AI features (natural language search, ChatGPT integrations)

### Key Skills They're Looking For
**Must-have:** LLM + RAG + embeddings + inference pipelines depth; developer-facing product ownership; LLMOps / evaluation frameworks; DORA/Core4 familiarity; influence without authority
**Strong differentiators:** Knowledge graph / retrieval architecture; AI governance; consumer-scale AI platform context
**Nice-to-have:** Emerging AI tools exploration; travel domain

---

## 4. INDUSTRY CONTEXT

Travel search is being reshaped by AI — the risk of disintermediation by ChatGPT (which can answer "cheapest flights to Rome next month" directly) is existential for a metasearch engine. Skyscanner's response is to become an AI agent itself (ChatGPT Operator launch) rather than wait to be replaced. This means the AI Platform isn't just internal tooling — it's the capability layer that determines whether Skyscanner can move fast enough to compete.

The DORA/Core4 specificity in the JD signals maturity — this isn't a team starting from scratch on developer experience, it's a team that has tried things and wants a PM who can instrument and improve systematically.

AI governance in travel: GDPR, privacy, user data used for model training, compliance with EU AI Act — all directly relevant given Skyscanner's European HQ and 100M users. This is the regulated environment Jack knows from healthcare and insurance, applied to consumer travel.

---

## 5. YOUR EXPERIENCE MAPPED TO ROLE

### Direct Hits
| Their Need | Your Experience |
|-----------|----------------|
| RAG / LLM / embeddings production depth | story-001: RAG knowledge base with hybrid search, agent retrieval layer, chunking pipeline for Dutch healthcare provider |
| Evaluation frameworks / LLMOps | story-016: Production multi-stage eval pipeline — retrieval, generation, safety layers; golden datasets; BERT score; faithfulness metrics; risk-tiered release gates |
| Multi-agent orchestration | story-015: Multi-agent architecture (Claude Code subagents), orchestration layer, context management; AI Workflow Starter open-sourced |
| Developer-facing platform product | Ocado Platform GPM: "developer productivity and internal system excellence" was the explicit team mission; design system (70% adoption, 60% build time reduction) |
| Influence without authority | story-018, story-007, story-006, story-021 — multiple stories of earning buy-in from senior leaders, engineers, and clients without positional authority |
| AI governance / responsible AI | story-016: GDPR compliance, PII detection, safety guardrails built into production RAG system |

### Gaps to Bridge
| Their Need | Your Bridge |
|-----------|------------|
| DORA / Core4 metrics (explicitly named) | Jack's Ocado Platform GPM mandate included developer productivity measurement — frame as "developer velocity metrics including DORA-aligned indicators: deployment frequency, lead time, MTTR". Add DORA/Core4 explicitly to skills section. |
| Model registry / reproducibility pipeline | story-016 covers version-controlled golden datasets and regression testing before model/prompt changes — reframe as "eval-as-CI/CD" with golden dataset versioning acting as reproducibility anchor |
| Knowledge graph specifically | Jack's RAG retrieval architecture (story-001) covers the substance; add knowledge graph terminology to bridge the vocabulary gap |

### Your Killer Differentiator
Jack built AND evaluated production AI infrastructure in regulated industries — bringing both builder intuition and evaluator rigor to a PM role. Most PM applicants at Skyscanner will have AI product management experience or engineering depth, rarely both. The AI Workflow Starter repo (github.com/Jackrich78/project-starter) is a public external validation signal almost no PM candidate can match — an open-sourced agentic orchestration framework with production patterns for Claude Code subagents.

---

## 6. CV KEYWORD TARGETS (15-25)

### Must Include
1. LLM
2. RAG
3. embeddings
4. prompt engineering
5. evaluation frameworks
6. inference pipelines
7. LLMOps
8. developer experience
9. DORA
10. Core4
11. knowledge graph
12. model registry
13. developer productivity
14. GenAI platform
15. observability

### Should Include
- multi-agent orchestration
- AI governance
- responsible AI
- retrieval systems
- model orchestration
- platform roadmap
- engineering velocity
- production ML
- developer tooling
- semantic search

---

## 7. SALARY INTELLIGENCE

*Full detail in `salary-intel.md`. Summary for quick reference.*

**Market range (Barcelona, EUR):** €92,000 – €137,000 annual
**Recommended range to quote:** €110,000 – €130,000
**If framed in GBP (London):** £115,000 – £135,000

**Key signals:**
- Skyscanner compensation rating 4/5 on Glassdoor — 10% above average for Principal PM level. Pays competitively relative to market.
- Barcelona Principal PM median (Glassdoor, 14 submissions Oct 2025): €104,750; IQR €92,625–€124,375; 90th percentile €137,500.
- Levels.fyi Skyscanner UK: general PM median £82.6K base — insufficient Principal PM data. Equity modest vs US-market companies (4-year vest, 25% cliff).
- JD salary: not disclosed.
- Confidence: **Medium** — 3 consistent sources; thin Skyscanner-specific Barcelona data.

**Negotiation note:** Do not anchor below €100K. Upper quartile (€110K+) is justified by Skyscanner's above-market comp positioning and Principal seniority. Probe for equity/bonus structure at offer stage — Glassdoor indicates bonus component exists.

---

## 8. SOURCES

- [Skyscanner LinkedIn Job Posting](https://www.linkedin.com/jobs/view/4323609868/)
- [Skyscanner Careers — Official Posting](https://www.skyscanner.net/jobs/job/7411197)
- [JobFluent — Full JD Details](https://www.jobfluent.com/es/empleos/principal-product-manager-ai-platform-barcelona-9278a4)
- [Skyscanner OpenAI Collaboration](https://www.partners.skyscanner.net/news-case-studies/openai-collaboration)
- [PhocusWire — Skyscanner Rethinking Travel Search with AI](https://www.phocuswire.com/skyscanner-rethinking-travel-search-sponsored-interview)
- [PhocusWire — Skyscanner CEO Appointment](https://www.phocuswire.com/skyscanner-appoints-bryan-batista-ceo)
- [InfoQ — Skyscanner Observability Overhaul](https://www.infoq.com/news/2025/05/skyscanner-observability/)
- [OpenAI Developers — Skyscanner Codex JetBrains MCP](https://developers.openai.com/blog/skyscanner-codex-jetbrains-mcp)
- [Accel Job Board — Engineering Manager Data & AI Platform](https://jobs.accel.com/companies/skyscanner-2-56c35688-cab7-43ea-baae-35e4c734360e/jobs/64719420-engineering-manager-distributed-systems-data-ai-platform)
- [Built In — Product Director AI Skyscanner](https://builtin.com/job/product-director-ai/4332911)
- [Glassdoor — Skyscanner PM Interview Questions](https://www.glassdoor.com/Interview/Skyscanner-Product-Manager-Interview-Questions-EI_IE437400.0,10_KO11,26.htm)
- [Glassdoor — Skyscanner Principal PM Salaries](https://www.glassdoor.com/Salary/Skyscanner-Principal-Product-Manager-Salaries-E437400_D_KO11,36.htm)
- [Glassdoor — Principal PM Barcelona, Spain 2025](https://www.glassdoor.com/Salaries/barcelona-spain-principal-product-manager-salary-SRCH_IL.0,15_IM1015_KO16,41.htm)
- [Levels.fyi — Skyscanner PM Salaries](https://www.levels.fyi/companies/skyscanner/salaries/product-manager)

**Network note:** Jack's LinkedIn network connections at Skyscanner require manual check — not automated. David Gregory (Principal PM, experimentation focus, Barcelona) is a peer-level reference point.
