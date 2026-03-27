# Research Brief: Dow Jones — Principal Product Manager, AI Platform
*Compiled: 2026-03-23*

---

## 1. COMPANY DEEP DIVE

### The Basics
- **Founded:** 1882, New York
- **Parent company:** News Corp (NWSA) — Rupert Murdoch-controlled media conglomerate
- **HQ:** New York, NY (global tech hub in Barcelona — 25+ years)
- **Scale:** ~5,000+ employees globally. Dow Jones digital subscriptions: 6M+ (nearly doubled from 3.8M in 2021). Barcelona office actively expanding with 60+ new hires across AI, data science, product, and engineering.
- **Revenue target:** $1B EBITDA within 5 years (announced March 2026 investor day)
- **Impact:** Owns WSJ, Barron's, MarketWatch, Factiva, Dow Jones Newswires, Dow Jones Risk & Compliance. B2B professional intelligence for financial, legal, compliance, and media professionals.

### Leadership
| Name | Role | Background |
|------|------|------------|
| Almar Latour | CEO, Dow Jones | Long-time WSJ journalist turned executive |
| Artem Fishman | CTO | Emphasises Barcelona as "premier tech and design hub" |
| Ingrid Verschuren | EVP EMEA + Head of Data & AI | Drives Risk & Compliance growth in Barcelona; champion of Barcelona AI hub |
| **Stefan Ritter** | VP Product, B2B Platform (Barcelona) | CPO at Immersive Labs → VP Product at SAP → co-founder Ruum → NYT analytics consultant. Columbia Business School MBA. Design/front-end heritage turned product executive. **Likely hiring manager.** |

### Recent Milestones (last 12–18 months)
1. **Factiva Smart Summary launched (Nov 2024):** RAG-based GenAI product using Google Gemini, synthesising news from 8,000+ licensed sources into summaries for enterprise professionals.
2. **AI publisher licensing scaled to 8,000+ sources (Jan 2026):** Factiva now secures copyright-compliant content from 8,000 premium publishers for enterprise GenAI applications — up from 2,000 in mid-2024.
3. **$1B EBITDA target announced (March 2026):** News Corp investor day signalled AI deals and recurring revenue as primary growth levers; B2B intelligence (Risk & Compliance, Factiva) cited as the growth engine.
4. **Symbolic.ai partnership (Jan 2026):** Deployed AI publishing platform on Dow Jones Newswires, achieving 90% productivity gains for complex research tasks.
5. **Barcelona expansion (Jan 2025):** 60+ new roles announced across AI, data science, product, and engineering — "follow-the-sun" global tech hub model.
6. **VP, AI Governance role open (2026):** Alongside this role, suggesting a deliberate governance + product leadership build-out for AI.

### What This Tells You
- Dow Jones is mid-execution on an AI transformation of Factiva and professional intelligence products. This role is not exploratory — it's building and scaling something already in market.
- The $1B EBITDA target and AI focus mean this hire has executive visibility. The person in this role will own roadmap decisions that directly affect Dow Jones's growth story.
- Barcelona is the AI product home. The team is local and growing — Stefan Ritter is on the ground.

---

## 2. PRODUCT PORTFOLIO

### Core Products
| Product | What It Does | Relevance to This Role |
|---------|-------------|------------------------|
| **Factiva Smart Summary** | RAG-based GenAI product: queries 8,000+ licensed news sources, returns cited summaries. Built on Google Gemini. | Almost certainly the product this PM owns or closely contributes to. Direct match to JD: "information retrieval, citation, system prompt strategy, evaluation frameworks." |
| **Factiva Feed for GenAI / Newswires GenAI Feed** | Licensed content feeds enabling enterprise customers to build private LLMs and RAG apps | Upstream product Jack may interface with as platform owner |
| **Dow Jones Integrity Check** | Automated due diligence: entity resolution AI + GenAI for compliance investigations in ~5 minutes | Signals Dow Jones's comfort with regulated AI products requiring accuracy and trust |
| **Risk & Compliance** | B2B compliance intelligence platform — double-digit revenue growth since 2018 | Context for the "trusted AI at scale" framing in the JD |

### Key Technical Details
- Factiva Smart Summary is built on Google Gemini + RAG, using a "secured instance" to prevent data leakage
- Enterprise RAG strategy involves ring-fenced private LLMs — this is not a consumer product
- "Fully transparent and traceable back to original licensed sources" is a core product promise — citation accuracy is non-negotiable
- Evaluation of AI outputs includes accuracy, faithfulness, and source attribution — directly maps to Jack's story-016 evaluation framework work

---

## 3. THE ROLE: WHAT THEY ACTUALLY WANT

### Reading Between the Lines
The JD asks for someone who has already built the systems this role oversees. "Define product logic for accuracy and verifiability" and "own system prompt strategy" are not exploratory tasks — they need someone who has designed RAG pipelines and prompt systems in production. "Build evaluation frameworks combining human expertise with automated metrics" is not a future goal — Factiva Smart Summary is live and needs rigorous evaluation before every model/prompt change.

"Leading continuous model testing and retrieval strategy optimization" means this person reviews performance data and acts on it — this is an operational product ownership role at a senior level, not a strategy-only role.

The "10+ years" requirement and "significant leadership track record" signals they want someone who can operate at the VP level without needing management above them to translate every decision.

### Likely Responsibilities
1. Own the Factiva Smart Summary (or next-gen version) product roadmap — prioritise features, define evaluation criteria, set quality thresholds
2. Work with ML/data engineers to define retrieval strategy: chunking, indexing, hybrid search, re-ranking
3. Own system prompt architecture: define prompt templates, guard against hallucination, maintain citation standards
4. Build and maintain evaluation pipeline: golden datasets, faithfulness testing, source attribution validation
5. Translate business intelligence customer needs into technical requirements for engineering
6. Report up to Stefan Ritter (VP Product, B2B Platform) with product performance metrics

### Key Skills They're Looking For
**Must-have:** RAG-based product ownership, AI evaluation framework design, system prompt strategy, stakeholder management across engineering and commercial teams, roadmap prioritisation at senior level
**Strong differentiators:** Hands-on retrieval system optimization, experience with citation and source attribution products, evaluation methodology (BERT score, LLM-as-judge, golden datasets)
**Nice-to-have:** News/media domain, personalization or search algorithm experience

---

## 4. INDUSTRY CONTEXT

Professional AI intelligence for B2B is at an inflection point. Enterprise clients are moving from generic LLM tools to specialised, domain-grounded AI products where accuracy and attribution matter. Factiva's position — 8,000+ licensed premium sources, RAG infrastructure, enterprise trust relationships — is a genuine moat if Dow Jones can build the product layer well.

The trust problem in AI (hallucination, fabrication) is particularly acute in financial and legal professional contexts. Dow Jones's answer is citation-backed RAG — which requires exactly the evaluation discipline Jack has built at SherpasDurden. This is a £40B+ market (enterprise content intelligence) where Dow Jones has incumbency and is now racing to layer AI on top before newer competitors displace them.

Barcelona's tech scene is mature for this talent pool: Factorial, Typeform, Wallapop, Glovo, and dozens of B2B SaaS companies mean strong cross-pollination of product talent — and Dow Jones offers the brand and stability premium candidates want alongside the AI-interesting work.

---

## 5. YOUR EXPERIENCE MAPPED TO ROLE

### Direct Hits
| Their Need | Your Experience |
|-----------|----------------|
| RAG + information retrieval with citation accuracy | story-001: Architected RAG knowledge base with hybrid search (semantic + keyword) + citation-backed answers for regulated healthcare client. 2-3x case processing speed. |
| Build evaluation frameworks (human + automated metrics) | story-016: Multi-dimensional eval pipeline — retrieval (chunk hit rate), generation (faithfulness), safety (GDPR/PII). Golden datasets across 4 question buckets. 85-90% per category in production. |
| System prompt strategy ensuring professional standards | story-022: Designed and debugged system prompt architecture for Dutch voice agent tool calling. story-015: Multi-agent orchestration with specialist prompt contexts. |
| Model testing + retrieval strategy optimization using data | story-016: Calibrated thresholds over time with production queries; regression testing before each model/prompt change. |
| Roadmap prioritisation + engineering translation | story-005: Led £100M/year platform roadmap with 4 PMs. story-006: OKR framework, 4 teams → new mission alignment. |
| Stakeholder management (engineering + non-technical) | story-018: French client checkout — bridged engineering integrity with client UX requirements. story-005: C-suite at international grocery chains. |
| A/B testing / evaluation workflows | story-008: Checkout A/B testing framework, measured basket size impact across variants. |

### Gaps to Bridge
| Their Need | Your Bridge |
|-----------|------------|
| News/media domain knowledge | "Regulated accuracy is the thread. Healthcare AI where wrong answers harm vulnerable people trained exactly the same product instinct as professional news intelligence where wrong citations damage trust with financial professionals." |
| 10+ years PM (strict reading) | 10 years in product-adjacent roles (UX Researcher 2016 → PO 2018 → PM 2019 → Senior PM 2020 → GPM 2021). GPM scope (~35 people, £100M platform) demonstrates Principal-level operating capability regardless of exact year count. |

### Your Killer Differentiator
Most PM candidates for this role will have media/publishing background OR enterprise product leadership OR theoretical AI knowledge. Jack has built the actual RAG evaluation pipeline, in production, with real consequences for accuracy failure, in a regulated context. He can own "build evaluation frameworks combining human expertise and automated metrics" from day one because he designed that system for a paying client.

---

## 6. CV KEYWORD TARGETS

### Must Include
1. AI platform
2. roadmap prioritization
3. information retrieval
4. retrieval augmented generation (RAG)
5. evaluation frameworks
6. model testing
7. system prompt strategy / prompt engineering
8. stakeholder management
9. technical requirements
10. business value
11. engineering teams
12. product management
13. citation / source attribution
14. accuracy / verifiability
15. performance data / metrics

### Should Include
- search algorithms / retrieval strategy
- A/B testing
- automated metrics
- golden datasets / faithfulness
- personalization
- trust / trusted AI
- professional standards
- ambiguity / strategy
- B2B intelligence
- cross-functional leadership

---

## 7. SOURCES

- [Dow Jones projects $1B EBITDA within five years — Axios](https://www.axios.com/2026/03/16/dow-jones-news-corp)
- [Dow Jones Launches Factiva Smart Summary — PR Newswire](https://www.prnewswire.com/news-releases/dow-jones-launches-factiva-smart-summary-302304385.html)
- [Dow Jones Factiva Surpasses 8,000 Licensed Sources for GenAI Use — Yahoo Finance](https://finance.yahoo.com/news/dow-jones-factiva-surpasses-8-110000805.html)
- [Symbolic.ai Partners with News Corp — BusinessWire](https://www.businesswire.com/news/home/20260115243459/en/Symbolic.ai-Partners-with-News-Corp-to-Deploy-AI-Publishing-Platform)
- [Dow Jones expands Barcelona office — Editor and Publisher](https://www.editorandpublisher.com/stories/dow-jones-expands-barcelona-office-establishing-global-hub-for-technology-data-and-ai,253208)
- [Dow Jones opens global technology, data and AI centre in Spain — Invest in Spain](https://www.investinspain.org/content/icex-invest/en/noticias-main/2025/dow_jones.html)
- [Stefan Ritter profile — stefanritter.com](https://stefanritter.com/)
- [Dow Jones Product Manager Interview — Glassdoor](https://www.glassdoor.com/Interview/Dow-Jones-Product-Manager-Interview-Questions-EI_IE208.0,9_KO10,25.htm)
- [Dow Jones Barcelona Reviews — Glassdoor](https://www.glassdoor.com/Reviews/Dow-Jones-Barcelona-Reviews-EI_IE208.0,9_IL.10,19_IM1015.htm)
- [Principal PM salary Barcelona — Glassdoor](https://www.glassdoor.com/Salaries/barcelona-spain-principal-product-manager-salary-SRCH_IL.0,15_IM1015_KO16,41.htm)
- [LinkedIn job posting](https://www.linkedin.com/jobs/view/4344446197)

**Note:** Jack's LinkedIn network connections at Dow Jones require manual check — not automated.
