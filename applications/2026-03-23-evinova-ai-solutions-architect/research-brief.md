# Research Brief: Evinova (AstraZeneca) — Associate Principal AI Solutions Architect
*Compiled: 2026-03-23*

---

## 1. COMPANY DEEP DIVE

### The Basics
- **Founded:** November 2023 (launched as separate entity within AstraZeneca Group)
- **Valuation / Stage:** Wholly-owned AstraZeneca subsidiary. AstraZeneca: ~$230B market cap, ~$45B annual revenue.
- **Investors:** Long-term backing from AstraZeneca; strategic partnerships with Parexel, Fortrea, Accenture, AWS.
- **HQ:** Barcelona is a global hub. Also Gaithersburg, MD (US) and Mississauga, Canada.
- **Scale:** Growing team, heavily hiring in Barcelona across engineering, data science, product, and operations.
- **Impact / Product:** Health-tech business using AI/GenAI to transform clinical trial design and delivery — targeting 20% boost in trial success, 3-year reduction in development time, 50% cost savings.

### Leadership
| Name | Role | Background |
|------|------|------------|
| Limited public info | CTO (unnamed in sources) | Featured at The Conference Forum discussing scaling tech adoption in large pharma |

### Recent Milestones (last 12-18 months)
1. **Feb 2026:** Strategic collaborations announced with Astellas Pharma, AstraZeneca (internal), and Bristol Myers Squibb — all opted in to share operational data with Evinova's AI-native platform
2. **2025-2026:** Platform delivering 5-7% savings per study, translating to "hundreds of millions of dollars" for top-10 pharma across their portfolio
3. **Ongoing:** Barcelona office expansion with 20+ open roles across engineering, ML/AI, product management, and business operations
4. **2023:** Launched as distinct entity from AstraZeneca with CRO partnerships (Parexel, Fortrea) and tech partnerships (Accenture, AWS)

### What This Tells You
- Evinova is in aggressive growth mode — the Barcelona office is a strategic hiring hub, not a satellite
- The Feb 2026 multi-pharma collaborations signal commercial traction beyond internal AstraZeneca use
- "AI-native platform" with "multi-agent AI capabilities" in their press releases — this team is building cutting-edge AI, not just talking about it
- The AI Solutions Architect role is likely client-facing across these pharma partnerships (Astellas, BMS, etc.)

---

## 2. PRODUCT PORTFOLIO

### Core Products
| Product | What It Does | Your Relevance |
|---------|-------------|----------------|
| Study Design & Planning Module | AI/ML-assisted clinical study design with automated cost estimates and operational viability analysis using real-time country/site data | Connects to Jack's experience designing AI-assisted decision systems |
| Unified Trial Solution | Direct data collection (digitally enabled endpoints, connected medical devices), virtual visits, telehealth, remote monitoring, sample tracking | Enterprise-grade multi-tenant platform — connects to Ocado platform experience |
| AI-Native Platform | Multi-agent AI supporting clinical development from protocol design through study execution | Multi-agent orchestration is Jack's core AI expertise |
| Opt-in Data Sharing Mechanism | Cross-pharma data benchmarking and smarter recommendations | Platform thinking — shared infrastructure serving multiple clients |

### Key Technical Details
- **Cloud:** AWS-native (Bedrock, SageMaker, EC2, S3, RDS, Lambda)
- **Backend:** TypeScript, Java, Python; GraphQL and RESTful APIs; FastAPI for Python APIs
- **ML/AI:** Python (NumPy, Pandas, Scikit-learn, SciPy, Optuna, TensorFlow/PyTorch); ML governance frameworks
- **Frontend:** React
- **CI/CD:** GitHub Actions
- **Architecture:** Microservices, multi-model partner approach, flexible AI architecture
- **AI tools:** Claude Code and Cursor explicitly referenced in this role's JD

---

## 3. THE ROLE: WHAT THEY ACTUALLY WANT

### Reading Between the Lines
This role sits at the intersection of Data Science and Business Strategy. The "Associate Principal" title suggests senior IC track (not management). The JD emphasizes client-facing work with top-10 pharma — this is a pre-sales/solutions engineering hybrid, not a pure backend engineering role.

Key signals:
- "Analyze business processes to identify AI opportunities" — consultative approach, not just building to spec
- "Rapid analyses on client data to validate ROI" — fast prototyping, business case construction
- "Technical advisor and face of Evinova's capabilities" — senior external-facing role
- "Claude Code or Cursor" — signals a modern, AI-augmented engineering culture. They want people who build fast with AI tools, not purists who write everything from scratch.
- The dual title (Associate Principal / Principal) suggests flexibility on seniority based on candidate strength

### Likely Responsibilities
1. Work with top-10 pharma partners to identify where AI can accelerate their clinical development
2. Build rapid prototypes and PoCs demonstrating Evinova's AI capabilities on client data
3. Present solutions to C-suite pharma executives — translate technical capabilities into business outcomes
4. Support full-scale deployment by ensuring prototypes integrate with AWS infrastructure and enterprise systems
5. Contribute to Evinova's multi-agent AI platform architecture

### Key Skills They're Looking For
**Must-have:** Applied AI consulting, client-facing advisory, Python ML proficiency, agentic AI/LLM/GenAI frameworks, pharma domain knowledge, executive communication
**Strong differentiators:** Production Claude Code/Cursor experience, RAG and multi-agent architecture, AWS cloud deployment, advanced prompt engineering
**Nice-to-have:** Clinical trial domain expertise, CRO relationship experience, multi-model AI architecture design

---

## 4. INDUSTRY CONTEXT

Clinical trial AI is one of the highest-value applications of GenAI in healthcare. Drug development costs average $2.6B per approved drug, with a 90% failure rate in clinical trials. Even small efficiency gains translate to hundreds of millions in savings.

The market is moving from fragmented point solutions to AI-native platforms. Evinova's position is unique: backed by AstraZeneca's internal clinical trial data and now expanding to serve external pharma partners. The Feb 2026 multi-pharma data sharing agreements are a significant moat.

Competitive landscape: Medidata (Dassault Systemes), Veeva Systems, and newer AI-native entrants. Evinova's advantage is access to AstraZeneca's internal domain expertise and clinical data.

The "AI Solutions Architect" role exists because these pharma partners need help understanding what's possible with AI — this is consultative selling through building, not traditional enterprise sales.

---

## 5. YOUR EXPERIENCE MAPPED TO ROLE

### Direct Hits
| Their Need | Your Experience |
|-----------|----------------|
| Applied AI consulting, client-facing | SherpasDurden: 3-person specialist consultancy, regulated industries (healthcare, insurance). Client advisory is core business. |
| Agentic AI, LLMs, RAG | story-001 (RAG knowledge base, 3x throughput), story-015 (multi-agent orchestration), story-002 (voice agent) |
| Claude Code proficiency | Daily production use. AI Workflow Starter repo (github.com/Jackrich78/project-starter). This is a genuine differentiator. |
| Executive presentations | C-suite at Ocado (story-009), international grocery chain leadership (story-005) |
| End-to-end AI solutions with business impact | story-001 (2-3x case processing), story-002 (60% cost reduction), story-003 (60% time savings) |
| Multi-agent AI architecture | story-015 (multi-agent research framework, GDPR compliance 1 week to 1 hour) |
| AI evaluation frameworks | story-016 (production RAG evaluation, golden datasets, faithfulness metrics, GDPR compliance) |

### Gaps to Bridge
| Their Need | Your Bridge |
|-----------|------------|
| Python ML proficiency (PyTorch, Scikit-learn, HuggingFace) | Frame as AI-augmented development: "I build production AI systems using Claude Code — the tool this role explicitly requires. My Python work focuses on orchestration, API integration, and evaluation pipelines." The JD listing Claude Code suggests they value AI-assisted development over traditional engineering. |
| Pharma R&D domain knowledge | Healthcare AI deployment in regulated environment (occupational health, GDPR, PII detection) transfers to pharma regulatory context. Domain knowledge is learnable; regulated-industry AI judgment is not. |
| LangChain, LlamaIndex, Google GenAI SDK | Framework-agnostic architect: built production systems across PydanticAI, Claude API, ElevenLabs. RAG architecture principles transfer across frameworks. |
| AWS cloud deployment | Enterprise architecture thinking from Ocado (multi-tenant platform serving international retailers). Cloud-specific knowledge is acquirable. |

### Your Killer Differentiator
Production Claude Code expertise in regulated healthcare. The JD explicitly lists Claude Code as a required tool — most candidates will be ML engineers who haven't built production systems with it. Jack has daily production experience, a public GitHub repo demonstrating the workflow, and regulated-industry deployment context. The combination of "builds with Claude Code" + "deploys AI in regulated healthcare" + "client-facing consulting" is genuinely rare.

---

## 6. CV KEYWORD TARGETS (15-25)

### Must Include
1. agentic AI
2. LLMs / large language models
3. generative AI
4. RAG / retrieval-augmented generation
5. Claude Code
6. AI consulting
7. client-facing
8. prototyping
9. proof of concept / PoC
10. MVP
11. pharmaceutical / pharma (contextual)
12. healthcare
13. regulated industries
14. executive presentations
15. business impact

### Should Include
1. prompt engineering
2. multi-agent orchestration
3. NLP
4. machine learning
5. Python
6. AI evaluation
7. stakeholder management
8. solution architecture
9. clinical trials (contextual bridging)
10. AWS / cloud systems

---

## 7. SOURCES

- [Evinova strategic collaborations announcement (Feb 2026)](https://www.businesswire.com/news/home/20260218356317/en/Evinova-Announces-Strategic-Collaborations-with-Astellas-AstraZeneca-and-Bristol-Myers-Squibb-Advancing-Its-AI-Native-Platform-to-Accelerate-Global-Clinical-Development)
- [AstraZeneca launches Evinova (Nov 2023)](https://www.astrazeneca.com/media-centre/press-releases/2023/astrazeneca-launches-evinova-health-tech-business-to-accelerate-innovation-across-the-life-sciences-sector.html)
- [Evinova expands AI-native clinical platform](https://www.appliedclinicaltrialsonline.com/view/evinova-expands-ai-native-clinical-platform-strategic-pharma-collaborations)
- [AstraZeneca scaling up GenAI (Mar 2025)](https://www.clinicalresearchnewsonline.com/news/2025/03/04/astrazeneca-scaling-up-use-of-generative-ai-to-help-reach-2030-ambitions)
- [Evinova CTO on scaling tech adoption](https://theconferenceforum.org/editorial/evinovas-cto-on-scaling-technology-adoption-in-large-pharma)
- [AstraZeneca Glassdoor interview data](https://www.glassdoor.com/Interview/AstraZeneca-Interview-Questions-E9214.htm) — 60.1% positive, difficulty 2.99/5, avg 36 days to hire
- [AstraZeneca Solutions Architect salary (Glassdoor)](https://www.glassdoor.com/Salary/AstraZeneca-Solutions-Architect-Salaries-E9214_D_KO12,31.htm) — US avg ~$215K; Barcelona likely €65-100K range
- [AstraZeneca careers Barcelona hub](https://careers.astrazeneca.com/barcelona)
- [AstraZeneca careers portal — this role](https://careers.astrazeneca.com/job/barcelona/associate-principal-ai-solutions-architect-evinova/7684/92718598496)

**Jack's LinkedIn network connections at Evinova/AstraZeneca require manual check — not automated.**
