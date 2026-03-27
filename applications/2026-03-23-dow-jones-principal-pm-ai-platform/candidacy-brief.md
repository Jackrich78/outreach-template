# Candidacy Brief: Dow Jones — Principal Product Manager, AI Platform
*Created: 2026-03-24 | Generated during: /apply*

> **What this document is:** The fully-formed argument for why Jack is the right hire for this role. Re-read before recruiter screens and HM interviews.
>
> **Foundation:** When an interview stage is confirmed, run `/prep 2026-03-23-dow-jones-principal-pm-ai-platform --stage phone-screen` to generate the day-before brief.

---

## 1. The Candidacy Argument

**Candidacy argument:**
> Jack is the right hire for Principal PM, AI Platform at Dow Jones because he has already built the RAG knowledge base with citation-backed answers and the multi-stage AI evaluation framework (retrieval, generation, safety) that this role needs to own — in a regulated context where accuracy failure has real consequences — and he has operated at the required scale as GPM at Ocado leading £100M/year platform products with 4 teams and ~35 people.

---

## 2. Positioning Narrative (Recruiter Screen Version)

**Para 1 — Who I am and what I've built:**
I'm currently co-founder and Product Director at SherpasDurden — a 3-person specialist consultancy deploying AI systems for clients in regulated industries: healthcare and insurance. Most of my work is building production RAG systems and the evaluation infrastructure that makes them trustworthy. For one client — a Dutch occupational health provider — I architected a knowledge base combining hybrid search with citation-backed answers, and then built the evaluation framework on top of it: golden datasets across four question types, layered evaluation of retrieval quality, generation faithfulness, and safety guardrails. That's the system that has to work when the advice influences medical and legal decisions.

**Para 2 — Why this role, not just any AI PM role:**
What drew me to the Factiva Smart Summary role specifically is that it's not a greenfield experiment — it's a live RAG product built on licensed premium content, where citation accuracy is the core trust promise to enterprise clients. The challenge is exactly the one I've been working on: not can you make an AI product that summarises, but can you make one that's reliably accurate, cites its sources, and doesn't degrade across model and prompt changes. Dow Jones has both the content moat — 8,000 licensed sources — and the enterprise trust relationships. The PM job is building the evaluation and retrieval infrastructure that makes that moat defensible.

**Para 3 — What I bring that's hard to replace:**
Most PM candidates at this level will have either domain experience in media and publishing, or AI product depth, but rarely both — and fewer still will have designed and shipped the actual evaluation pipeline. I've done that for a regulated client, including the golden dataset design, the threshold calibration over time, and the regression gate that catches quality degradation before each prompt change. Combined with enterprise platform ownership at Ocado — £100M/year, 4 product teams, C-suite stakeholder management — that's the combination this role needs. I bridge the gap between hands-on production AI depth and the PM leadership to own roadmap decisions at Factiva's scale.

---

## 3. Recommended Stories

### Mandatory Inclusions (FAANG Dimension Coverage)

| Story ID | Title | Dimension | Why Include | Framing Notes |
|----------|-------|-----------|-------------|---------------|
| story-017 | Aireo Launch — Testing Gate Failure and Rapid Recovery | Failure & Recovery | Every senior interview asks for a failure story. This is the primary one. Shows ownership of a bad decision and systematic recovery. | Lead with the escalation decision, own the choice to proceed anyway, show the structured triage. |
| story-018 | French Client Checkout — Holding Platform Integrity | Conflict / Disagree & Commit | Classic disagreement story — held a platform position with evidence, offered alternatives, reached resolution. | Shows principled product judgment without blocking progress. |

> **STORY BANK GAP:** Only one Failure/Recovery story and one Conflict story in the bank. For a late-stage panel, prepare a backup story for both dimensions before that stage.

### Role-Specific Selections

| Story ID | Title | Dimension | Why Lead With This | Key Metric |
|----------|-------|-----------|-------------------|------------|
| story-016 | AI Evaluation Framework — Production-Ready RAG | Technical Judgment, Ownership | Near-exact match to "build evaluation frameworks combining human expertise and automated metrics." | 85-90% per evaluation category; prevented regressions before each model/prompt change |
| story-001 | EVI Knowledge Base — 3x Case Processing Speed | Technical Judgment, Customer Impact | Directly maps to "information retrieval and citation." Hybrid search + citation-backed answers in a regulated context. | 2-3x faster case advice; doubled throughput without adding headcount |
| story-015 | Multi-Agent Systems — GDPR Compliance Acceleration | Technical Judgment, Ownership | "Own system prompt strategy" — specialist agents with confined prompt contexts, structured handoffs. GitHub signal. | 1 week → 1 hour; open-sourced as AI Workflow Starter |
| story-005 | Programmatic Advertising — £100M Revenue | Ownership, Scale & Systems | Counters any scale concern. 4 PMs, £100M/year platform, C-suite stakeholder management at international grocery chains. | £100M/year platform; 1% annual revenue growth; multinational clients |
| story-006 | OKR Framework — Organizational Transformation | Influence Without Authority, Ownership | Leadership track record: transitioned 4 teams to new mission, zero attrition, sustained OKR adoption. | 4 teams, ~35 people, zero attrition, full adoption in 2 quarters |
| story-022 | Voice Agent Language Failure — Dutch Tool Calling | Failure & Recovery, Technical Judgment | Technical depth on production debugging. Shows how Jack diagnoses LLM failure modes systematically and makes principled trade-offs. | Restored reliable tool calling; identified language-dependent LLM behaviour |

### FAANG Dimension Coverage Check

- [x] Ownership — story-016, story-005, story-006
- [x] Technical Judgment — story-016, story-001, story-015, story-022
- [x] Ambiguity — story-015 (new research area), story-001 (no existing AI product precedent at client)
- [x] Customer Impact — story-001, story-016
- [x] Failure & Recovery — story-017 (primary), story-022 (secondary technical failure)
- [x] Conflict / Disagree & Commit — story-018
- [x] Influence Without Authority — story-006 (design system adoption without mandate)
- [x] Scale & Systems — story-005 (£100M platform)

> **All eight dimensions covered.**

---

## 4. Gap-Handling Scripts

### Gap: No news/media domain experience

**Bridge script:**
> "You're right that I haven't worked in news or publishing before. But the challenge I see in this role — and why I think my background is relevant — isn't really about domain, it's about accuracy-first product design. When the AI advice influences medical or legal decisions for a healthcare provider, you can't publish wrong answers and issue a correction. That trained a very specific product instinct: build citation-backed, build the evaluation before you deploy, build the regression gate so you know when quality degrades. That's the same instinct Factiva needs for enterprise clients where a wrong citation damages a financial analyst's credibility. The domain is different; the trust model is the same."

**Trigger questions:**
- "You haven't worked in media or information services — how would you get up to speed?"
- "Factiva serves financial and legal professionals. Do you have experience in those industries?"

---

### Gap: Years as PM (~7 years strict vs 10+ stated)

**Bridge script:**
> "My product-adjacent career goes back to 2016 — I spent two years as a UX Researcher before moving into product ownership and then full PM roles. If the question is whether I've been in the chair long enough to operate at this level, I'd point to the GPM role at Ocado rather than the year count: I was leading four product teams across ~35 people and owning a £100M/year platform roadmap. That's the operating scope this role requires. The experiences are there — I've led at this level, managed stakeholder complexity at this level, and made product architecture decisions at this level."

**Trigger questions:**
- "The JD asks for 10+ years of PM experience. Your CV shows around 7 years in PM roles specifically — can you speak to that?"
- "This is a very senior IC role. What gives you confidence you're operating at Principal level?"

---

## 5. Company-Specific Technical Depth

### Topic 1: Factiva Smart Summary — RAG Architecture and the Citation Trust Problem

**What it is:**
Factiva Smart Summary uses RAG on 8,000+ licensed premium news sources with Google Gemini to return cited, synthesised summaries for enterprise professionals. The core product promise is not just summarisation — it's that every output is "fully transparent and traceable back to original licensed sources." The full JD makes the output standard more specific: **"structured, critical analysis rather than generic summaries"** — the AI should reason and synthesise, not just retrieve and paste.

**Jack's angle:**
Jack built exactly this architecture (hybrid search, citation-backed answers, evaluation framework) for a regulated healthcare client. The problems are the same: how do you ensure the answer is grounded in retrieved documents and not hallucinated? How do you build the evaluation pipeline that catches faithfulness degradation before it reaches users? The full JD also explicitly names **hallucination rates** as a key metric to track — Jack's story-016 framework tracks exactly this (faithfulness stage + critical error rate, not just aggregate scores).

**Prepared talking points:**
- "I've built the retrieval layer — hybrid semantic + keyword search — and the evaluation layer that validates whether the answer stays within the retrieved evidence. The technical challenge is the same for Factiva: retrieving the right chunks from 8,000 sources and verifying the generation is grounded, not hallucinated."
- "The evaluation framework I built for EVI uses the same dimensions this product needs: retrieval (did we surface the right source material?), generation (does the output faithfully reflect retrieved content?), and safety (graceful refusal for out-of-scope queries). Hallucination rate is a first-class metric in that framework — I'd bring the same structure here."
- "Golden dataset design is a product decision as much as a technical one — you have to decide what question buckets to test, what failure modes to prioritise (including hallucination vs. refusal errors), and how to calibrate thresholds over time. I've done that for a production system."
- "The JD asks for 'structured, critical analysis rather than generic summaries' — that's a prompt architecture challenge as much as a model choice. The system prompt has to enforce analytical reasoning over retrieval-and-repeat, which requires evaluation criteria that can distinguish between the two. I've built both the prompt constraints and the eval to validate them."

---

### Topic 2: System Prompt Strategy for Professional Standards

**What it is:**
The JD calls out "own system prompt strategy" with a specific output standard: **"delivering structured, critical analysis rather than generic summaries."** For a professional news intelligence product, this means the prompt has to enforce analytical reasoning — the model should synthesise and assess, not just retrieve and paraphrase. It also means maintaining citation discipline and managing the boundary between grounded analysis and confident hallucination.

**Jack's angle:**
Story-022 (Dutch voice agent language failure) demonstrates that Jack diagnoses and redesigns system prompts when they fail in production. Story-015 shows multi-agent specialist prompt contexts with confined scopes. The EVI evaluation framework's safety stage (graceful refusal for out-of-scope queries) is directly about prompt-level controls for the refusal boundary.

**Prepared talking points:**
- "System prompt ownership means two things: designing the initial architecture that enforces the quality standard — structured analysis, not summaries — and maintaining it as models change. I've done both, including debugging a prompt that behaved differently across languages in production."
- "The hardest challenge for 'structured, critical analysis' is that it's hard to evaluate. Generic summaries are easy to spot; weak analysis is subtle. That's why the evaluation framework has to include domain expert standards — the golden dataset for Factiva would need question buckets that test analytical depth, not just factual accuracy."
- "For a professional standards product, the refusal boundary matters as much as the output quality. The model should say 'I can't find a grounded answer in the sources' rather than synthesising something confident-sounding. I built that guardrail explicitly and tracked it as a separate evaluation category."

---

### Topic 3: Dow Jones Barcelona — Growth Context

**What it is:**
Barcelona is Dow Jones's global hub for technology, data, and AI — actively expanding with 60+ new roles in AI, product, data science, and engineering. The AI platform PM role is part of a deliberate build-out of AI product leadership (alongside a VP, AI Governance role). CTO Artem Fishman and EVP Ingrid Verschuren (Head of Data & AI) are both championing Barcelona as a premier AI product location.

**Jack's angle:**
Jack is Barcelona-based with 10+ years in the city. He's not a relocation candidate — he's embedded in the same tech community Dow Jones is building in. He understands the local talent market and the advantage of being co-located with the engineering team.

**Prepared talking points:**
- "Barcelona is where I've been based for 10 years — it's home, not a relocation. The tech community here is strong: there are ex-Ocado, Typeform, Glovo, and Factorial people across the city, and Dow Jones's investment in the Barcelona hub is visible in the quality of hiring they're doing."
- "The co-location advantage is real for this role. System prompt strategy and evaluation framework design require tight feedback loops with engineering — being in the same office as the team matters."

---

## 6. Questions to Ask

### Tier 1: Recruiter Screen
- "Can you tell me about the hiring timeline and what the interview process looks like from here?"
- "Why is this role open now — is it a new role or a backfill?"
- "Is this role primarily focused on Factiva Smart Summary, or does it span a broader AI product portfolio?"

### Tier 2: Hiring Manager / First-Round Panel
- "What does a successful first 6 months look like — what would you want this person to have shipped or changed?"
- "Factiva Smart Summary launched in late 2024. What's the current state of the evaluation infrastructure — do you have a golden dataset and regression testing in place, or is that something you'd want this PM to build?"
- "How is the PM team structured relative to the engineering and data science teams — does PM own the roadmap independently, or is it joint ownership with engineering leadership?"
- "What's the biggest quality or trust challenge you're dealing with in the AI platform right now?"

### Tier 3: Late Stage / Offer Stage
- "How long has Stefan Ritter [or whoever is confirmed as the hiring manager] been in this role, and where does he see the team going over the next 2–3 years?"
- "Glassdoor reviews for Barcelona mention periodic restructuring as a challenge — what's the stability of the AI Platform team and product mandate?"
- "What's the decision-making timeline and what are the next steps from here?"

---

## 7. Red Flags to Probe

| Concern | Question to Surface It | Good Answer | Red Flag Answer |
|---------|----------------------|-------------|-----------------|
| Scope ambiguity — is this one product or a vague "AI platform" mandate? | "Is this role focused on a specific product like Factiva Smart Summary, or is it a broader AI platform ownership role?" | "You'll own [product name] specifically — with clear scope and defined success metrics." | "It's still being defined — we want someone to help shape what AI platform means." (Translation: no product, just a title.) |
| Evaluation maturity — do they have a real eval pipeline or is Jack inheriting a void? | "What's the current state of model testing and evaluation for the AI platform — do you have automated regression testing in place?" | "We have basic eval in place but it needs to mature — we want someone to build out the golden dataset and multi-stage evaluation framework." | "We do manual quality checks periodically." (Translation: no infrastructure, and expectations may not match Jack's approach.) |
| Restructuring risk — Dow Jones Barcelona has had reorganisations | "How stable is the AI Platform product mandate relative to broader Dow Jones organisational changes?" | "This is a core strategic bet — the $1B EBITDA target is built on AI product growth in B2B intelligence." | "There's always some reorganisation, but this team is reasonably stable." (Evasion — probe further.) |
| Google Gemini lock-in — is this a single-model product? | "The Smart Summary product is built on Google Gemini — is the model strategy fixed or is there flexibility to evaluate other models?" | "We're model-agnostic at the product layer — Gemini is the current implementation but the evaluation framework should work across models." | "We're committed to Gemini for the foreseeable future." (Not a dealbreaker, but limits evaluation strategy.) |

---

## Application Logistics

- **Application method:** LinkedIn Easy Apply or Dow Jones careers portal
- **JD URL:** https://www.linkedin.com/jobs/view/4344446197
- **Careers portal:** https://dowjones.jobs/barcelona-esp/principal-product-manager-ai-platform/CDCD487A73444007A7E699FA1AEC4303/job/
- **Recruiter contact:** Not identified — standard application
- **Referral context:** None
- **Interview timeline:** ~39 days average at Dow Jones

*When interview confirmed: `/prep 2026-03-23-dow-jones-principal-pm-ai-platform --stage phone-screen`*
