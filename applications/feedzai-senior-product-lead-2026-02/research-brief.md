# Feedzai - Senior Product Lead (Agentic AI) - Research Brief
*Compiled: 2026-02-08*

---

## 1. COMPANY DEEP DIVE

### The Basics
- **Founded:** 2011 in Coimbra, Portugal by ex-ESA rocket scientists
- **Valuation:** $2B+ (Oct 2025, after $75M Series raise)
- **Investors:** Lince Capital, Iberis Capital, Explorer Investments, Oxy Capital, Buenavista Equity Partners
- **HQ:** Coimbra, Portugal / San Mateo, CA
- **Scale:** 1B consumers protected, $8T payments/year, 90B events/year, 70B events processed annually
- **Impact:** $2B in losses prevented, 20M+ analyst hours saved
- **Employees:** ~500+ (engineering-heavy)

### Co-Founders & Leadership
| Name | Role | Background |
|------|------|------------|
| **Nuno Sebastiao** | CEO & Co-Founder | European Space Agency heritage |
| **Pedro Bizarro** | Chief Science Officer & Co-Founder | Research lead, interests in high-perf systems, ML, responsible AI, data viz |
| **Paulo Marques** | Co-Founder | Technical co-founder |
| **Ana Sousa** | Chief People Officer (Mar 2025) | Ex-Autodoc, ex-Farfetch (scaled 250 to 6,000 globally) |
| **Julie O'Brien** | CMO (Mar 2025) | 25+ years B2B tech - Cisco, Box, Nutanix, Dazz/Wiz |
| **David Larson** | CFO | Ex-Thomson Reuters |

**Note:** No public CTO title found. Pedro Bizarro as Chief Science Officer likely covers the technical vision. Important to ask about Head of Product / VP Product in the interview - this is your reporting line.

### Recent Milestones (2025-2026)
1. **$75M raise at $2B valuation** (Oct 2025) - growth-stage, not early
2. **ECB Digital Euro contract** - first-ranked tenderer for central fraud detection, worth up to EUR 237M with PwC partnership
3. **Mastercard partnership** (Feb 2025) - Consumer Fraud Risk (CFR) deployment
4. **ScamAlert GenAI agent launch** (Mar 2025) - first public GenAI agent product
5. **TRUST Framework launch** (Mar 2025) - responsible GenAI framework
6. **Feedzai IQ launch** (Jun 2025) - federated network intelligence
7. **Leadership hires** (Mar 2025) - CPO and CMO from top-tier tech companies

### What This Tells You
- Company is in **growth/expansion mode**, not startup mode
- The ECB deal signals they are becoming **critical infrastructure** for European finance
- They are investing heavily in **GenAI/agentic capabilities** (ScamAlert is just the start)
- Recent leadership hires signal **scaling ambitions** - they need product leaders who can operate at scale
- The $2B valuation means this is a **pre-IPO company** - equity could be meaningful

---

## 2. PRODUCT PORTFOLIO (The RiskOps Platform)

### Platform Architecture
Feedzai positions as the "world's first RiskOps platform" - managing the entire risk lifecycle across three domains:

```
                    FEEDZAI RISKOPS PLATFORM
    ┌──────────────┬──────────────┬──────────────┐
    │   IDENTITY   │    FRAUD     │     AML      │
    ├──────────────┼──────────────┼──────────────┤
    │ Behavioral   │ Real-time    │ Risk         │
    │ biometrics   │ omnichannel  │ profiling    │
    │ Device intel │ risk scoring │ Watchlist    │
    │ Malware det  │ Scam prev   │ screening    │
    │ Account      │ Transaction  │ Transaction  │
    │ monitoring   │ fraud det    │ monitoring   │
    │ New account  │ Acquirer     │ KYC/CDD      │
    │ fraud prev   │ risk mgmt   │ SAR filing   │
    └──────────────┴──────────────┴──────────────┘
```

### Core Products
| Product | What It Does | Your Relevance |
|---------|-------------|----------------|
| **Pulse Risk Engine** | Real-time ML scoring across all channels, millisecond decisions, combines rules + ML | This is the core engine - agentic AI would sit on top of this |
| **Case Manager** | Analyst investigation tool - contextualizes alerts, breaks silos | **BIGGEST agentic opportunity** - automate analyst workflows |
| **Genome** | Visual link analysis for criminal network discovery | Agent-augmented pattern discovery |
| **Feedzai IQ** | Federated network intelligence (TrustScore + TrustSignals) | Network effects at scale - 4x fraud detection, 50% fewer alerts |
| **Feedzai Orchestration** | Automated account opening workflows | Agent-driven onboarding risk assessment |
| **ScamAlert** | GenAI consumer-facing scam detection agent | **First GenAI agent product** - the template for what you'd build |
| **Fairband** | Bias detection and fairness engine | Responsible AI differentiator |

### Key Technical Details
- **Processing:** 90B events/year, real-time millisecond scoring
- **AI approach:** Pre-trained ML on massive datasets + real-time adaptive scoring
- **Segment-of-One Profiles:** Individual behavior baselines (transactional + biometric + behavioral)
- **Whitebox Explanations:** Explainable AI for every decision
- **Federated Learning:** Privacy-preserving cross-institution intelligence (Feedzai IQ)
- **Rapid deployment:** Models and rules deployed in days not weeks

### ScamAlert (The GenAI Agent Blueprint)
Launched March 2025 - this is critical context for your role:
- **What:** Consumer-facing GenAI agent that detects scams
- **How:** Multimodal model analyzing text, images, transaction data in real time
- **Integration:** Self-service (customer uploads screenshots) + Risk engine enrichment
- **Significance:** This is Feedzai's FIRST public GenAI agent. They want more. That's YOUR role.
- **CEO quote:** "The best fraud prevention starts before money leaves your account"

---

## 3. THE ROLE: WHAT THEY ACTUALLY WANT

### Reading Between the Lines
From Andy's message + recruiter call:
- **"Senior Product Lead"** managing ~15 PMs = **Group PM / Director level**
- **"AI subject matter expertise"** = they want someone who's built with AI, not just talked about it
- **"Agentic AI as a core proposition"** = this is a strategic bet, not an incremental feature
- **"Experience and gravitas"** = senior stakeholder management, not just PM craft
- **"Develop agentic AI"** = build the vision AND execute, not just one or the other
- **"Remote, Europe-preferred"** = distributed team, likely reporting to someone in Portugal or US

### Likely Responsibilities
1. **Define the agentic AI product vision** for the RiskOps platform
2. **Lead ~15 PMs** who own different product areas - give them an agent architecture framework
3. **Drive adoption of agentic AI** across Case Manager, Pulse, AML workflows
4. **Partner with Pedro Bizarro's research team** on GenAI/agent capabilities
5. **Work with enterprise clients** (banks, PSPs) to validate agent use cases
6. **Own the roadmap** for ScamAlert and future GenAI agents
7. **Navigate regulation** (EU AI Act, GDPR, AML directives) for autonomous decisions
8. **Build the business case** for autonomous vs. human-in-the-loop decision making

### Key Skills They're Looking For
**Must-have:**
- Production AI/ML product experience (not just PoCs)
- Agentic AI architecture understanding (agents, tools, orchestration, guardrails)
- Senior leadership / managing PMs
- Enterprise B2B SaaS experience
- Data-driven decision making

**Strong differentiators:**
- Financial services / fraud domain knowledge
- Responsible AI / explainability experience
- Experience with real-time systems at scale
- Regulatory awareness (EU AI Act, AML)
- Platform product thinking (multi-tenant, APIs, extensibility)

**Nice-to-have:**
- Fintech or RegTech background
- Experience with federated learning / privacy-preserving AI
- Cross-cultural distributed team experience

---

## 4. AGENTIC AI IN FRAUD: INDUSTRY CONTEXT

### The Shift: From Detection to Resolution
Traditional ML fraud systems: **Flag** suspicious activity for human review
Agentic AI fraud systems: **Investigate, decide, and act** autonomously

| Capability | Traditional ML | Agentic AI |
|-----------|---------------|------------|
| Alert triage | Human sorts alerts | Agent pre-triages, prioritizes |
| Investigation | Human queries systems | Agent gathers evidence, builds dossier |
| Decision | Human approves/rejects | Agent decides within guardrails |
| SAR filing | Human drafts report | Agent drafts, human reviews |
| Pattern detection | Model flags anomalies | Agent actively hunts threats |
| Adaptation | Periodic retraining | Continuous learning from feedback |

### Key Metrics to Know
- **False Positive Rate (FPR):** Industry avg 90-95% of alerts are false positives
- **Detection Rate:** % of actual fraud caught
- **MTTR (Mean Time to Resolve):** Hours per case → minutes with agents
- **Touchless Rate:** % of alerts resolved without human intervention
- **Analyst Efficiency:** Cases per analyst per day
- **Loss Prevention Rate:** $ fraud prevented vs $ total fraud attempted

### The Three-Phase Agentic Roadmap (Use This in Interview)
**Phase 1 - Copilot:** Agent assists analyst (answers questions, surfaces data)
**Phase 2 - Investigator:** Agent pre-investigates every alert (builds evidence dossier)
**Phase 3 - Autonomous:** Agent auto-closes low-risk FPs, auto-freezes obvious fraud, humans handle gray area

### Industry Adoption
- 70% of banks already deploying or piloting agentic AI (The Financial Brand)
- 82% of midsize companies planning agentic AI implementation in 2026
- One global bank: 60% fewer false alarms, 22% more confirmed fraud detected
- Investigations that took hours now finishing in minutes

### The Double-Edged Sword
Criminals are ALSO using agentic AI:
- Autonomous fraud operations with minimal human intervention
- AI agents coordinating: fake ID generation + deepfake video + human-like interaction
- Agentic AI scams predicted to surge in 2026 (Sumsub, Experian)
- This creates an **arms race** narrative - Feedzai needs to stay ahead

### Regulatory Context
- **EU AI Act (2024-2026):** Financial risk scoring classified as "high-risk AI" - requires explainability, human oversight, bias monitoring
- **6AMLD:** Sixth Anti-Money Laundering Directive - expanded criminal liability
- **GDPR:** Data processing requirements for AI decisions
- **Model Risk Management:** SR 11-7 (US) / SS1/23 (UK) - model governance for AI

---

## 5. FEEDZAI'S TRUST FRAMEWORK (Know This Cold)

Launched March 2025 at HumanX conference:

| Pillar | Meaning | Your Angle |
|--------|---------|------------|
| **T - Transparent** | Clear explanations of AI decisions, data traceability, AI disclosure | "I've built agents with reasoning chains and audit trails" |
| **R - Robust** | Consistent performance, built-in adaptability, real-time monitoring | "I've implemented agent observability dashboards" |
| **U - Unbiased** | Fair decisions, inclusive design, bias detection | "I understand Fairband and why fairness is a product feature" |
| **S - Secure** | Data protection, adversarial resilience | "I've used STRIDE threat modeling for agent security" |
| **T - Tested** | Continuous testing, validation, improvement | "I've built evaluation frameworks for agent reliability" |

---

## 6. COMPETITIVE LANDSCAPE

| Company | Approach | vs Feedzai |
|---------|----------|-----------|
| **NICE Actimize** | Legacy incumbent, adding AI layers | Feedzai is AI-native, they're AI-bolted-on |
| **SAS** | Strong analytics, banking relationships | Forecasting agentic AI to transform banking by 2026 |
| **FICO** | Credit scoring heritage, fraud add-on | Narrow focus vs Feedzai's full lifecycle |
| **ComplyAdvantage** | AML-focused, real-time data | Narrower scope, less platform play |
| **Sardine** | Modern fraud platform for fintechs | Smaller, newer, fintech-focused |
| **Unit21** | No-code fraud ops platform | More ops-focused, less AI-native |
| **Nasdaq Verafin** | AML-focused, bank consortium | Strong AML, less real-time fraud |

**Feedzai's differentiation:**
1. AI-native (built on ML from day one, not bolted on)
2. Full lifecycle (identity + fraud + AML in one platform)
3. Scale ($8T payments, 90B events)
4. Network effects (Feedzai IQ federated intelligence)
5. Responsible AI (TRUST framework, Fairband bias detection)
6. ECB digital euro contract (regulatory credibility)

---

## 7. YOUR EXPERIENCE MAPPED TO ROLE

### Direct Hits
| Their Need | Your Experience |
|-----------|----------------|
| AI product expertise | SherpasDurden: Building production AI agent systems for clients |
| Managing PMs | Ocado: Led team of 5 PMs (Group PM - Monetisation) |
| Platform thinking | Ocado: OSP platform serving multiple international retailers |
| Data-driven product | Ocado: Monetisation - £100M revenue stream, data-driven optimization |
| Change management | Ocado: Led organizational transitions, new missions, OKR implementation |
| Enterprise B2B | Ocado: Working with multinational grocery chains |
| Real-time systems | Ocado: E-commerce at scale, same-day propositions |
| UX/Customer empathy | Ocado: Founded customer research working group, UX research background |

### Gaps to Bridge
| Their Need | Your Bridge |
|-----------|------------|
| Fraud domain knowledge | Frame as "I'm a fast domain learner - went from UX to platform to ad-tech to AI agency in progressive moves" |
| Financial services | Frame through risk lens: "Risk management in ad-tech (brand safety, fraud) shares DNA with financial fraud" |
| Regulatory (AML, EU AI Act) | Show EU AI Act knowledge from agency work + GDPR from Barcelona/EU experience |
| 15 PM team (vs 5) | Scale argument: "I managed 5 PMs plus 25 engineers plus international stakeholders - the leadership principles scale" |

### Your Killer Differentiator
**You have actually built agentic AI systems.** Most product leaders at this level have only read about them. You can speak to:
- Agent architecture decisions (orchestration, tool use, memory)
- Production failure modes (loops, hallucinations, context window limits)
- Evaluation frameworks (how to measure if an agent is working)
- The gap between demo and production

---

## 8. INTERVIEW PREPARATION

### Questions They'll Ask + Your Answers

**"Tell me about your experience with agentic AI."**
> "At SherpasDurden, I architect production agentic AI systems for B2B clients. I've dealt with the real complexity - orchestration patterns, failure modes, context management, and the gap between a demo agent and a production one. For example, [specific multi-agent workflow] that autonomously handles [task], reducing [metric] by [X]%."

**"How would you apply agentic AI to fraud operations?"**
> "The opportunity is moving from Detection to Resolution. Phase 1: Copilot agents in Case Manager that answer analyst questions and surface relevant data. Phase 2: Investigation agents that pre-investigate every alert, building an evidence dossier so analysts only verify. Phase 3: Autonomous closure of clear false positives and clear fraud, with humans handling the gray zone. I'd measure success through touchless rate, MTTR reduction, and analyst satisfaction - not just accuracy."

**"How do you handle AI reliability in a regulated environment?"**
> "I'd apply Feedzai's own TRUST framework. Every agent decision needs a reasoning chain (Transparent), must perform consistently under adversarial conditions (Robust), passes Fairband bias checks (Unbiased), is resilient to data poisoning (Secure), and is continuously evaluated against ground truth (Tested). I'd implement 'deterministic sandwiches' - the LLM reasons, but the action is constrained by deterministic code."

**"How would you manage 15 PMs through this transformation?"**
> "I'd create a shared Agent Architecture Framework - standardized patterns for agent memory, tool use, guardrails, and evaluation. This prevents 15 PMs reinventing the wheel. At Ocado, I did something similar when I implemented OKRs and a design system across multiple teams - giving people a shared language and toolkit while preserving autonomy."

### Questions YOU Should Ask
1. "Is the product team structured by product area (Pulse, Case Manager) or by capability (AI Platform)? Where does this role sit?"
2. "What's been the internal reaction to ScamAlert? How are you measuring its success?"
3. "Where does Pedro Bizarro's Research team end and Product begin? How do you manage that boundary?"
4. "What are the biggest challenges you're facing in moving from ML models to agentic systems?"
5. "How does the ECB digital euro contract affect your product priorities?"
6. "What does success look like for this role in the first 6 months?"

---

## 9. CV KEYWORD TARGETS (15-25)

### Must Include
1. Agentic AI / AI agents
2. Product strategy & vision
3. Product leadership / team management
4. Real-time systems / decision engines
5. Machine learning / ML products
6. Data-driven product development
7. Platform architecture / platform products
8. Enterprise B2B SaaS
9. Cross-functional leadership
10. Stakeholder management
11. Responsible AI / AI governance
12. Risk management
13. Change management
14. OKRs / strategic alignment
15. Customer research / user experience

### Should Include
16. Fraud detection / prevention
17. Compliance / regulatory awareness
18. Multi-agent orchestration
19. AI observability / monitoring
20. Federated intelligence
21. Human-in-the-loop systems
22. Revenue optimization
23. Go-to-market strategy
24. International / distributed teams
25. Product-market fit

---

## 10. REGULATORY DEEP DIVE (Interview Ammunition)

### EU AI Act - Specific Articles That Matter
- **Annex III, Section 5:** AI in credit scoring and fraud detection = **high-risk** classification
- **Article 13:** Transparency appropriate to system's purpose - multi-step agent reasoning chains harder to explain than single-model scores
- **Article 14:** Meaningful human oversight required - ability to override, intervene, stop. **Fully autonomous fraud decisions face legal challenges.**
- **Fines:** Up to EUR 35M or 7% global turnover for prohibited practices; EUR 15M or 3% for high-risk non-compliance

### GDPR - Article 22 (Know This)
- Right not to be subject to fully automated decision-making with **legal effects**
- Fraud blocks on accounts/transactions ARE "legal effects"
- Requires: ability to obtain human intervention, express point of view, contest the decision
- **Your angle:** "This is why human-in-the-loop isn't a limitation - it's a legal requirement and a design feature"

### Model Risk Management for Agents (Beyond Traditional MRM)
Traditional SR 11-7 validates model accuracy. For agents, you also need:
- **Agent behavior validation:** Not just accuracy, but decision pathway correctness
- **Prompt injection resistance:** If agents use LLMs, adversarial prompts become model risk
- **Composability risk:** Multiple agents interacting can produce emergent behaviors
- **Behavioral drift monitoring:** Not just model drift, but agent strategy drift
- **Kill switches:** Immediate disable if anomalous behavior detected
- **A/B testing / shadow mode:** Run agents parallel with humans before going live

### Key Interview Phrases (Use Naturally)
- "RiskOps treats risk management as a continuous operational capability, not a compliance checkbox."
- "The shift from ML to agentic AI is the difference between a smoke detector and a firefighter. The detector tells you there's a problem. The agent investigates, contains, and resolves."
- "Touchless rate is the North Star metric for agentic fraud ops. Every percentage point directly impacts unit economics."
- "Human-in-the-loop isn't a limitation - it's a design feature. The EU AI Act makes meaningful human oversight a legal requirement, and that's actually a competitive moat for well-designed systems."
- "Model risk management for agents is fundamentally different. You're validating behavioral correctness of an autonomous system, not just model accuracy."

---

## 11. SOURCES

- [Feedzai RiskOps Platform](https://www.feedzai.com/riskops/)
- [Feedzai AI Solutions](https://www.feedzai.com/solutions/ai/)
- [Feedzai IQ](https://www.feedzai.com/solutions/feedzai-iq/)
- [ScamAlert GenAI Agent Launch](https://www.feedzai.com/pressrelease/feedzai-launches-scamalert-genai-fraud-agent/)
- [TRUST Framework Launch](https://www.globenewswire.com/news-release/2025/03/10/3040177/0/en/Feedzai-Launches-TRUST-Framework-for-Responsible-GenAI-at-HumanX.html)
- [Feedzai $75M at $2B Valuation](https://siliconangle.com/2025/10/02/feedzai-raises-75m-2b-valuation-secures-key-role-digital-euro-fraud-prevention/)
- [Leadership Strengthening](https://www.feedzai.com/pressrelease/feedzai-strengthens-leadership-ai-fraud-prevention/)
- [Mastercard Partnership](https://www.mastercard.com/global/en/news-and-trends/press/2025/february/mastercard-and-feedzai-join-forces-to-protect-more-consumers-and-businesses-from-scams.html)
- [Feedzai Leadership](https://www.feedzai.com/leadership/)
- [Glassdoor Reviews](https://www.glassdoor.com/Reviews/Feedzai-Reviews-E744720.htm)
- [Glassdoor Interviews](https://www.glassdoor.com/Interview/Feedzai-Interview-Questions-E744720.htm)
- [MERJE Financial Crime Recruitment](https://www.merje.com/disciplines/financial-crime-and-fraud)
- [Agentic AI in Banking - The Financial Brand](https://thefinancialbrand.com/news/artificial-intelligence-banking/bankings-agentic-ai-revolution-how-70-of-institutions-are-already-transforming-operations-192250)
- [Agentic AI Fraud Detection Playbook](https://www.fluxforce.ai/blog/agentic-ai-for-fraud-detection-in-real-time)
- [Nasdaq Verafin on Agentic AI for Financial Crime](https://verafin.com/2025/02/agentic-ai-ushers-in-a-new-age-of-automation-for-financial-crime-management/)
- [Experian 2026 Fraud Forecast](https://www.experianplc.com/newsroom/press-releases/2026/experian-s-new-fraud-forecast-warns-agentic-ai--deepfake-job-can)
- [SAS Forecasts Agentic AI to Transform Banking](https://cfotech.co.uk/story/sas-forecasts-agentic-ai-to-transform-banking-by-2026)
- [Feedzai Careers](https://careers.feedzai.com/)
