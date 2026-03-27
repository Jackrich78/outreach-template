# Candidacy Brief: Flyboard AI — AI Deployment Strategist
*Created: 2026-03-27 | Generated during: /apply*

> **What this document is:** The fully-formed argument for why Jack is the right hire for this
> specific role. Re-read before recruiter screens and HM interviews.
> When an interview stage is confirmed, run `/prep 2026-03-27-flyboard-ai-deployment-strategist --stage phone-screen`.

---

## 1. The Candidacy Argument

**Candidacy argument:**
> Jack is the right hire for AI Deployment Strategist at Flyboard because he has independently built and operated the exact service Flyboard delivers — production ElevenLabs voice agents for enterprise healthcare clients, including multilingual Dutch deployment with production debugging of tool-calling failures — and can own a client deployment lifecycle from requirements to live monitoring without founder hand-holding from day one.

---

## 2. Positioning Narrative (Recruiter Screen Version)

**Para 1 — Who I am and what I've built:**
I co-founded SherpasDurden, a 3-person specialist consultancy deploying AI systems for regulated industries — healthcare and insurance. In practice, that means I've been doing the work Flyboard does: designing voice agents from scratch, deploying them on ElevenLabs, shipping them into production for enterprise clients, and then owning everything that breaks. The most memorable one was a Dutch occupational health provider — we automated their 45-minute intake calls, hit 60% cost reduction, and had to debug a multilingual tool-calling failure in the Dutch voice agent before we could fully sign off on production. That's the work I know cold.

**Para 2 — Why Flyboard specifically:**
What draws me to Flyboard is the managed service model. Consulting means serving five clients shallowly; Flyboard means going deep on the deployment craft with a dedicated platform and proprietary tooling. The founding team — BCG, Stanford, HV Capital, serial Barcelona founders — has the ambition to build this at scale, and the EU-first data positioning is exactly where enterprise procurement is heading in 2026. I'd rather build something lasting than operate independently across scattered engagements.

**Para 3 — What I bring that's hard to replace:**
Very few candidates will have shipped production voice agents in regulated industries and also debugged multilingual tool-calling failures in Dutch. Most applicants for a role like this will have AI enthusiasm and some automation experience — I have the case studies. I've also built the evaluation layer: systematic quality monitoring frameworks that track retrieval performance, generation faithfulness, and safety across live production traffic. That combination — deploying, debugging, and measuring production AI agents for demanding enterprise clients — is the gap I bridge.

---

## 3. Recommended Stories

### Mandatory Inclusions (FAANG Dimension Coverage)

| Story ID | Title | Dimension | Why Include | Notes |
|----------|-------|-----------|-------------|-------|
| story-017 | Aireo Launch — Testing Gate Failure and Rapid Recovery | Failure & Recovery | Every senior interview asks for a failure story. Only one in the bank — always include. | Lead with: "I escalated, client overruled, I shipped, bugs appeared, I assembled triage team same day." Own the failure — don't deflect. |
| story-018 | French Client Checkout — Holding Platform Integrity | Conflict / Disagree & Commit | Demonstrates holding a position under client pressure with evidence. Shows Jack won't implement bad solutions just to close conflict. | Framing for startup: "I didn't just block the request — I came back with three designs that solved their actual problem without creating tech debt." |

> **Story Bank Gap:** Only one Failure/Recovery and one Conflict story in the bank. If this reaches a multi-round panel, prepare backup stories for both dimensions.

### Role-Specific Selections

| Story ID | Title | Dimension | Why Lead With This | Key Metric |
|----------|-------|-----------|-------------------|------------|
| story-002 | EVI Intake Voice Agent — 60% Cost Reduction | Ownership + Customer Impact | HEADLINE story — exact product Flyboard builds. ElevenLabs, healthcare, multilingual Dutch, production debugging. | 60% cost reduction, ~150 hrs/month reclaimed |
| story-022 | Voice Agent Language Failure — Dutch Tool Calling | Technical Judgment + Failure & Recovery | Practitioner signal. Shows production debugging depth that theory-only candidates cannot demonstrate. | Diagnosed and fixed language-dependent tool-calling failure; "section complete" pattern became standard |
| story-001 | EVI Knowledge Base — 3x Case Processing Speed | Technical Judgment + Customer Impact | RAG + AI agent deployed in same healthcare context — shows breadth across Flyboard's full agent portfolio (voice + text + knowledge) | 2-3x faster case advice, 100% throughput improvement |
| story-016 | AI Evaluation Framework — Production RAG | Technical Judgment + Ownership | Performance monitoring + quality improvement mandate in JD — systematic live agent observability | 85-90% per-category performance sustained in production |
| story-003 | Vertical Farming Quote Automation — 60% Time Savings | Technical Judgment + Ambiguity | "Break down operational workflows and rebuild with AI" framing. Shows the design decision-making: LLM vs rules-based per component. | 60% processing time reduction, eliminated pricing errors |

### FAANG Dimension Coverage Check

- [x] Ownership — story-002 (voice agent lifecycle end-to-end), story-016 (eval framework)
- [x] Technical Judgment — story-022 (Dutch tool-calling), story-016 (eval framework), story-003 (design decisions)
- [x] Ambiguity — story-003 (workflow design), story-022 (novel failure mode)
- [x] Customer Impact — story-002 (60% cost reduction), story-001 (3x throughput)
- [x] Failure & Recovery — story-017 (Aireo launch)
- [x] Conflict / Disagree & Commit — story-018 (French client)
- [ ] Influence Without Authority — not covered by primary selection (story-021 available as backup)
- [x] Scale & Systems — story-001 + story-002 (designed for 20,000 cases/month)

> **Uncovered dimension:** Influence Without Authority. If asked explicitly, use story-021 (Aireo payments engineer). Not a likely question at a small startup interview but prepare briefly.

---

## 4. Gap-Handling Scripts

### Gap: "Why leave SherpasDurden to work for a startup doing the same thing?"

**Bridge script:**
> "Consulting means I'm doing this work five clients at a time, starting from scratch on every engagement. I don't have a dedicated platform, I don't get to build repeatable tooling, and I can't go deep on any one industry or use case. What I'm looking for is to do this work at a company that's built to scale it — with proprietary infrastructure, a focused product, and a founding team with the ambition to make it the standard for enterprise AI agent deployment in Europe. Flyboard is that company."

**Trigger questions:**
- "You already do this at SherpasDurden — why come in-house?"
- "What's the difference between what you do now and what this role does?"

---

### Gap: "Are you overqualified? Will you stay?"

**Bridge script:**
> "I've run a monetisation platform at scale and led 35 people at Ocado — I know what that kind of work feels like. What I found is that I'm more energised by the hands-on deployment craft than by managing people and roadmapping at a remove. SherpasDurden gave me 18 months of that — building things with my hands, debugging production failures, seeing clients actually use what I built. That's what I want more of. This role, at this company, at this stage, is the right bet."

**Trigger questions:**
- "You've been a GPM managing large teams — isn't this a step back?"
- "What's your 2-year plan if you join?"

---

## 5. Company-Specific Technical Depth

### Topic 1: EU-First Data Handling in Enterprise AI Agent Deployment

**What it is:** Flyboard explicitly positions on EU-first data handling and GDPR compliance. For enterprise mid-market clients in Europe, this is becoming a procurement requirement, not a nice-to-have. It affects where data is processed, what model providers can be used, and how conversation transcripts are stored.

**Jack's angle:** Built production RAG + voice agent systems for a Dutch healthcare client with GDPR compliance built in — PII detection, guardrails, data residency considerations. This isn't abstract for Jack; it was a client requirement that shaped architectural decisions.

**Talking points:**
- "We designed the EVI system around GDPR from the start — PII detection in the pre-processing layer, not as an afterthought. That's the difference between a compliant system and one that passes a checkbox review."
- "Healthcare clients in the Netherlands won't sign off on a voice agent deployment without knowing exactly where conversation data goes. I've had that conversation."
- "EU AI Act compliance is going to layer on top of GDPR requirements — I built a compliance research pipeline that helped a client map their AI deployments to the Act before it came into force."

---

### Topic 2: Multilingual Voice Agent Production Reliability

**What it is:** Flyboard serves Europe + Latin America — multilingual deployments are core to the product, not an edge case. Tool-calling reliability across languages is a known hard problem in production voice AI.

**Jack's angle:** story-022. This is the rarest credential in this talent pool. Jack has personally debugged Dutch tool-calling failures and has an established pattern for solving language-dependent reliability issues ("section complete" trigger phrase in English during Dutch conversations).

**Talking points:**
- "The failure mode with multilingual voice agents that most people don't hit until production is language-dependent tool calling — the model can't reliably distinguish between a user's conversational Dutch and a stage transition signal. We solved it by hardcoding a semantically unique English trigger phrase at transition points."
- "I now test every multilingual deployment in the target language from day one. The English-validated edges don't transfer."
- "If Flyboard is deploying in Spanish and Portuguese for LATAM clients, the tool-calling reliability question will come up. I know what to look for."

---

### Topic 3: Managed Service Model vs. Platform vs. Consulting

**What it is:** Flyboard's positioning is "build AND operate" — not a self-serve platform, not pure consulting. This is the highest-value but most operationally complex model in the AI agent market.

**Jack's angle:** Jack has been operating this model at SherpasDurden. He understands the tradeoffs firsthand: each deployment is bespoke, quality monitoring is ongoing, and account expansion requires proactively identifying new use cases, not waiting to be asked.

**Talking points:**
- "The hardest part of the managed service model is the ongoing performance monitoring. You can't just ship and move on — you have to own the quality of what's running in production. I built evaluation frameworks specifically for this: golden dataset testing, live traffic monitoring, alert thresholds per question category."
- "Account expansion is easiest when you're already in the client's workflow. Every deployment I've done has surfaced at least one adjacent use case in the first 60 days — usually because we're the first people who've actually mapped their operational workflows in detail."

---

## 6. Questions to Ask

### Tier 1: Recruiter Screen (likely the CEO or a co-founder directly)
- "Can you walk me through the current deployment team structure — how many people are running client deployments today, and what would my scope look like relative to that?"
- "What does your current client base look like — are you primarily Europe, or already active in LATAM, and how does that affect the deployment work?"
- "What's the expected interview process and timeline from here?"

### Tier 2: Hiring Manager (founder interview)
- "What's the biggest bottleneck in your current deployment process — the thing that slows down time from contract signature to production launch?"
- "Your JD mentions EU-first data handling — how does that translate to the specific infrastructure decisions you've made around where voice data is processed and stored?"
- "What does a deployment look like end-to-end today: how long from first client meeting to live production, and where does most of the rework happen?"
- "What's the product and engineering roadmap for the agent platform itself — how much does a Deployment Strategist influence what gets built versus just deploying what's given?"

### Tier 3: Late Stage / Offer Stage
- "What's the equity structure — % stake or options, vesting schedule, cliff, and last known valuation or implied company value?"
- "What would make this hire a success at 3 months versus 12 months — and how would you know the difference?"
- "Are you in the process of raising a seed round, and what does the timeline look like?"

---

## 7. Red Flags to Probe

| Concern | Question | Good Answer | Red Flag Answer |
|---------|----------|-------------|-----------------|
| Compensation below floor | "Can you share the salary range you're working with?" | Specific range at or above €70K, or clear equity structure that compensates | "We're flexible" with no specifics — means they haven't budgeted and will lowball |
| Equity structure is meaningless | "What's the equity structure — options, % stake, cliff and vest?" | Specific %, standard 4-year/1-year, defensible implied valuation | "We'll figure out the details" or sub-0.1% for a senior hire |
| Role is actually junior/execution-only | "How much strategic input does this role have into deployment methodology and product direction?" | Explicit description of influencing how they build the product based on field observations | "You'd mainly be following the playbook we've built" — signals limited upside |
| Churn concern (will Jack stay?) | "What made previous hires in delivery roles successful versus those who moved on?" | They've thought about retention and have specific answers | No previous hires, or evasive answer about what went wrong |
| Company trajectory unclear | "Are you currently raising, and what milestone does this hire help you reach?" | Clear answer: hiring into a growth phase with defined targets | "We're still figuring out the model" — signals pre-PMF at a stage where that's a risk |

---

*When an interview stage is confirmed: run `/prep 2026-03-27-flyboard-ai-deployment-strategist --stage phone-screen`*
