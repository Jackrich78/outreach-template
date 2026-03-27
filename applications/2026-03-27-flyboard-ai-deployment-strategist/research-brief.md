# Research Brief: Flyboard AI — AI Deployment Strategist
*Compiled: 2026-03-27*

---

## 1. COMPANY DEEP DIVE

### The Basics
- **Founded:** 2024, Barcelona, Spain
- **Valuation / Stage:** Pre-seed or seed — funding undisclosed; bootstrapped or unannounced raise
- **Investors:** Unknown — no disclosed institutional investors
- **HQ:** Barcelona, Spain
- **Scale:** 4–10 employees (LinkedIn: 11–50 range, but only ~4–6 named team members identified)
- **Impact / Product:** Builds and operates custom AI voice agents (and text-based agents) that automate high-volume, repeatable sales and operational workflows for mid-market and enterprise clients across Europe and Latin America

### Leadership
| Name | Role | Background |
|------|------|------------|
| Eduardo Álvarez de Toledo (Edu) | Co-Founder / CEO | BCG Consultant → Cruise (GM autonomous vehicles, strategy) → Fasty (food delivery startup, founder) → Flyboard AI. Harvard MPA + Stanford GSB MBA + ESADE BBA. Strong strategy + operations + startup execution profile. |
| Maximilian Zoller | Co-Founder | Principal at HV Capital (Berlin VC) → Stanford GSB → Flyboard AI. Finance and VC background; likely handles BD, fundraising, or GTM. |
| Jaime Farres Rocabert | Co-Founder | Founder of 21 Buttons (raised $10M Series A, Kibo + JME VC) → Saivo (data analytics) → Flyboard AI. Serial Barcelona founder with prior exits/scale experience. |
| Diego Renato Canova | Team member | Named in LinkedIn; role unclear. |

### Recent Milestones (last 12–18 months)
1. Named in "20 Spanish Startups to Watch in 2026" (Luis Llorens / VC community recognition)
2. LinkedIn hiring activity — this AI Deployment Strategist role suggests first or early external hire into a delivery/customer-facing function
3. Product positioning shifted to emphasise EU-first data handling + multilingual low-latency models — likely responding to enterprise procurement requirements and GDPR concerns

### What This Tells You
- Three founders with elite credentials (BCG + Stanford + Harvard + VC + serial founder). This is a high-ambition team that knows how to raise, not just build. Funding announcement is probably coming.
- 2024 founding + first strategic hire in 2026 = they've achieved proof-of-concept with founding team alone and now need to scale delivery capacity. The Deployment Strategist role is the delivery scaling play.
- "Founder exposure on high-leverage deployments" in the JD is genuine — this will be a close-quarters working environment with the founders.
- Latin America + Europe focus suggests they may already have a client base on both sides, or are actively building pipeline in both markets simultaneously.

---

## 2. PRODUCT PORTFOLIO

### Core Products
| Product | What It Does | Your Relevance |
|---------|-------------|----------------|
| AI Voice Agents | Automates high-volume inbound/outbound phone workflows (sales, support, intake) — ultra-low latency, multilingual, EU-compliant | Jack built exactly this for a Dutch occupational health provider (story-002): 45-min intake calls automated, 60% cost reduction |
| AI Text Agents | Automates written workflow processing (email, chat, CRM interactions) | Jack built email-based quote automation agent (story-003): 60% processing time reduction |
| Agent Lifecycle Management | Full deployment cycle: requirements → configuration → production → monitoring → expansion | SherpasDurden's operating model maps directly |

### Key Technical Details
- Ultra-low latency design for real-time voice conversations (Jack built with 1-second latency budget: story-002)
- Multilingual models (Jack solved Dutch tool-calling reliability failure in production: story-022)
- EU-first data handling — GDPR-compliant by design (Jack implemented PII detection + GDPR guardrails for regulated-industry RAG: story-016)
- Proprietary AI technology described in JD — specific stack unknown, but voice agent + LLM orchestration foundation assumed

---

## 3. THE ROLE: WHAT THEY ACTUALLY WANT

### Reading Between the Lines
This is a **delivery capacity hire** at a company that has proven the model with founders. The three founders are all MBA/strategy/VC backgrounds — they can sell and design, but none of them are the person who sits with a client at 11pm debugging why the voice agent is misrouting calls to Dutch-speaking intake staff. They need someone who can **own the full deployment cycle independently**, communicate credibly with enterprise stakeholders, and operate with minimal supervision in a 5-person startup.

"Identify new use cases for account expansion" signals this role also carries a **commercial responsibility** — not just implementation. They want someone who makes clients renew and expand, not just someone who successfully delivers the initial scope.

"Provide structured insights to Product and Engineering teams" means **Jack would feed the product roadmap**. The founders will be making product decisions partly based on what this person sees in the field.

### Likely Responsibilities
1. Onboard new enterprise clients: requirements gathering → agent design → prompt engineering → integration → production launch
2. Monitor deployed agents for performance regressions, edge case failures, and quality drift — remediate proactively
3. Expand deployments within accounts: identify new workflows, present expansion business cases to client stakeholders
4. Translate field observations into structured product feedback for founders/engineering
5. Travel or remote coordination across Europe and Latin America as client base grows

### Key Skills They're Looking For
**Must-have:** Production AI agent deployment, prompt engineering and iteration, cross-functional stakeholder communication, systems thinking + workflow analysis, comfortable with ambiguity in small team
**Strong differentiators:** Voice agent expertise, multilingual AI deployment experience, regulated-industry client experience
**Nice-to-have:** Consulting/CSM/operations background in startup environment

---

## 4. INDUSTRY CONTEXT

The AI voice agent deployment market is experiencing accelerating demand in 2026. Key dynamics relevant to Flyboard's positioning:

- **Enterprise demand surging:** 25% of enterprises using generative AI are deploying AI agents by end of 2026 (doubling by 2027). Flyboard is entering a market at inflection.
- **"Last mile" problem:** Most AI platforms (ElevenLabs, Vapi, Voiceflow) sell infrastructure. Flyboard's model — build AND operate, on a managed service basis — captures the deployment gap. This is where the highest enterprise value is, and also where the skill is scarcest.
- **Competitors in the deployment/build-and-operate space:** ElevenLabs (has own FDE/Deployment Strategist team), Retell AI, Bland AI, Leaping AI. Flyboard differentiates on EU-first data handling and managed service model.
- **Talent scarcity:** People who can both architect voice agents AND manage enterprise client relationships are extremely rare. This is why the role exists — it's not replaceable by an engineer who can't communicate or a CSM who can't debug a tool-calling failure.
- **VoiceRun recently raised $5.5M (Jan 2026)** to build a "voice agent factory" — validates the deployment service model and signals investor interest in the space.

---

## 5. YOUR EXPERIENCE MAPPED TO ROLE

### Direct Hits
| Their Need | Your Experience |
|-----------|----------------|
| Production voice agent deployment | Story-002: EVI voice intake agent — designed + deployed on ElevenLabs, 45-min calls automated, 60% cost reduction, healthcare client in production |
| Prompt engineering for real-world reliability | Story-022: Diagnosed Dutch tool-calling failure, redesigned edge detection to restore reliability across all stage transitions |
| EU-compliant AI (GDPR) | Story-016: PII detection + GDPR guardrails built into production RAG agent for Dutch healthcare client |
| Operational workflow analysis + AI rebuild | Story-003: Vertical farming quote automation — mapped intake workflow, chose LLM vs rule-based approach per component |
| Cross-functional stakeholder communication | Story-018 (French client), story-009 (C-suite), story-021 (resistant engineer) — covers the full range |
| Multilingual AI deployment | Story-022: Dutch voice agent, English→Dutch translation failure debugging in production |
| Performance monitoring + quality improvement | Story-016: Multi-stage evaluation framework, topic-slice performance monitoring, 85-90% threshold sustained |
| Use case expansion / account growth mindset | SherpasDurden operating model — identification of adjacent workflows across each client (healthcare: intake → knowledge base → specialist routing) |

### Gaps to Bridge
| Their Need | Your Bridge |
|-----------|------------|
| IC deployment role vs Jack's GPM/Director background | Frame as deliberate: "I've led at scale — now I want to go deep on deployment craft at a company building something I believe in, with full ownership." Avoid having GPM/35-people headlines dominate the opening. Lead with SherpasDurden deployment work. |
| Flyboard-specific proprietary technology | Expected for all candidates — ramp signal. Voice agent + RAG deployment experience transfers immediately. Story-022 shows Jack debugs production failures fast. |

### Your Killer Differentiator
Jack has shipped production voice agents with real enterprise clients in regulated industries, debugged multilingual tool-calling failures in production, and built evaluation frameworks to monitor deployed agents — all independently, as a co-founder of a competing service. Most candidates will have enthusiasm and some automation theory; very few will have shipped the same product Flyboard sells.

**The honest question Flyboard founders will ask themselves:** "Does this person know what we know? Could they build this without us?" The answer for Jack is yes — which is both the strongest signal and the positioning risk (overqualified framing). Counter-positioning: "I want to do this at scale with a dedicated platform and proprietary tooling, not one client at a time as a consultant."

---

## 6. CV KEYWORD TARGETS (15-25)

### Must Include
1. AI voice agents
2. Agent lifecycle
3. Production deployment
4. Prompt engineering
5. Prompt configuration
6. Operational workflows
7. Stakeholder management
8. Performance monitoring
9. Quality improvement
10. Systems thinking
11. First-principles problem-solving
12. Cross-functional coordination
13. Use case expansion
14. Enterprise clients
15. Real-world AI

### Should Include
- Agent configuration
- Workflow automation
- Multilingual AI
- ElevenLabs (direct experience signal)
- EU-compliant AI / GDPR
- Voice agents
- Text-based agents
- Account expansion
- Measurable value creation

---

## 7. SALARY INTELLIGENCE
*(Sourced from salary-intel.md — populated by salary-researcher agent)*

**Market range:** EUR 65,000 – 95,000 (annual base)
**Company signal:** No Glassdoor profile — too new, too small (founded 2024, 4–10 employees). Zero salary submissions on any aggregator.
**Location factor:** Barcelona on-site. Structurally 20% below London; 40–50% below US FDE rates. FDE/Deployment Strategist commands 25–40% premium over Barcelona AI engineer median (~€51K base).
**JD stated:** Not disclosed ("competitive salary + equity options")
**Confidence:** Low — derived from Barcelona AI engineer baseline + FDE premium ratio + ElevenLabs Spain comparable (also undisclosed)

**What to quote:** EUR 70,000 – 85,000
**Rationale:** Upper quarter of what a Barcelona early-stage startup at this funding stage can credibly sustain; stays below scaled-startup ceiling (~€90–95K). Equity is the intended upside lever — push for clarity on % stake or options, 4-year vest, cliff, and last valuation before evaluating any base trade-off.

---

## 8. SOURCES

- [Flyboard AI — Official Website](https://www.flyboard.ai/)
- [Flyboard — LinkedIn Company Page](https://www.linkedin.com/company/getflyboard)
- [Edu Álvarez de Toledo — LinkedIn](https://www.linkedin.com/in/eduardo-alvarez-de-toledo/)
- [Maximilian Zoller — LinkedIn](https://es.linkedin.com/in/maximilian-zoller)
- [Jaime Farres Rocabert — LinkedIn](https://www.linkedin.com/in/jaime-farres-rocabert-96a42742/)
- [20 Spanish Startups to Watch in 2026 — Luis Llorens Substack](https://luisllorens.substack.com/p/20-spanish-startups-to-watch-in-2026)
- [Flyboard Company Profile — PitchBook](https://pitchbook.com/profiles/company/1168912-09)
- [Forward Deployed Engineer Guide 2026 — RocketLane](https://www.rocketlane.com/blogs/forward-deployed-engineer)
- [AI Deployment Strategist Role — Sundeep Teki](https://www.sundeepteki.org/advice/forward-deployed-ai-engineer)
- [VoiceRun $5.5M Raise — TechCrunch](https://techcrunch.com/2026/01/14/voicerun-nabs-5-5m-to-build-voice-agent-factory/)
- [AI Salaries in Europe 2026 — DigitalDefynd](https://digitaldefynd.com/IQ/ai-salaries-in-europe/)
- [ElevenLabs Deployment Strategist Spain — Careers](https://elevenlabs.io/careers/6848ece5-1ce5-4ab4-9dd6-0704cd0f8ecd/deployment-strategist-spain)
- [Forward Deployed Engineer Salary — ZipRecruiter](https://www.ziprecruiter.com/Salaries/Forward-Deployed-Engineer-Salary)

**Jack's LinkedIn network connections at Flyboard AI require manual check — not automated.**
