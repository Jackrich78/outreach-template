# Research Brief: Hopper — Principal Product Manager, AI Travel
*Compiled: 2026-03-23*

---

## 1. COMPANY DEEP DIVE

### The Basics
- **Founded:** 2007, Montreal, Canada (Frederic Lalonde, CEO)
- **Valuation / Stage:** $5B+ valuation (Capital One deal). Raised $750M+ across 12+ funding rounds. Pre-IPO (IPO timeline uncertain).
- **Investors:** Capital One (major investor + partner), GPI Capital ($175M growth investment), institutional investors and banks
- **HQ:** Montreal, Canada (remote-first, global team)
- **Scale:** ~1,156 employees (Feb 2026). 120M+ app downloads. #3 largest OTA in North America.
- **Impact / Product:** AI-powered travel booking platform (flights, hotels, cars) with proprietary fintech products. B2B division (HTS) powers travel portals for brands like Capital One, Nubank, Air Canada.

### Leadership
| Name | Role | Background |
|------|------|------------|
| Frederic Lalonde | CEO & Co-Founder | Long-standing travel tech entrepreneur. "Trust and candor" focused leadership. |

### Recent Milestones (last 12-18 months)
1. **Capital One deal (March 2026):** Capital One acquiring Hopper's travel portal tech and ~150 employees to bring Capital One Travel in-house. $96M transaction at $5B+ valuation. Hopper retains its own tech but loses its largest partner's core platform revenue.
2. **Japan expansion (April 2025):** Partnered with Sumitomo Mitsui Card (SMBC) to launch 'V Trip' travel booking platform in Japan.
3. **Lloyds partnership (May 2025):** Launched travel booking portal for Lloyds Banking Group in UK.
4. **HTS revenue growth:** 40% YoY increase in HTS revenue in 2024, with further growth projected.
5. **Named #1 most innovative company in travel** by Fast Company.

### What This Tells You
- **Hopper is in transition.** Losing Capital One (its largest partner) means HTS needs to diversify and prove the model works with multiple partners. This role — building the intelligence and reconciliation backbone — is likely a response to needing stronger infrastructure that scales across many partners, not just one dominant one.
- **The hiring signals urgency.** Posting a Principal PM for "AI Travel" intelligence infrastructure at this moment suggests Hopper needs to make its pricing/supplier intelligence more robust and partner-agnostic.
- **Risk factor:** Company stability is uncertain post-Capital One transition. ~150 employees leaving. Glassdoor scores are weak (2.8/5 culture, 38% recommend). Equity value is speculative.
- **Upside factor:** If HTS diversification works, this role is foundational. The Japan + Lloyds partnerships show the strategy is live. Pre-IPO equity could be valuable if they execute.

---

## 2. PRODUCT PORTFOLIO

### Core Products
| Product | What It Does | Your Relevance |
|---------|-------------|----------------|
| Hopper App | Consumer travel booking (flights, hotels, cars) with AI price prediction. 120M+ downloads. 70% Gen Z/millennial. | Consumer-facing AI product. Price prediction is core AI capability. |
| HTS (Hopper Technology Solutions) | B2B white-label travel platform powering partner portals. 75%+ of Hopper's revenue. | **This is where the role sits.** Building intelligence/reconciliation backbone for HTS. |
| Fintech Products | Cancel for Any Reason, Flight Disruption Guarantee, Price Freeze. | Fintech layer on top of travel. Revenue mechanics and marketplace economics. |
| AI Price Prediction | 95% accuracy predicting airfare price movements up to 1 year ahead. 25% of bookings from AI recommendations. | **Core to role:** Reference pricing, predictive modeling, anomaly detection. |

### Key Technical Details
- **Tech stack:** Swift (iOS), Scala microservices on HBase/HDFS, Kafka, Finatra, Python, Spark, TensorFlow
- **Scale:** Trillions of data points consumed by prediction algorithm. Millions of transactions across travel verticals.
- **AI/ML approach:** Predictive pricing algorithms, recommendation engine (2.6x higher conversion on AI recommendations), machine learning for price forecasting. "AI is foundational to product behavior — not an additive feature."
- **Architecture:** Microservices with API compatibility across multiple clients and versions. Low-latency service requirement.

---

## 3. THE ROLE: WHAT THEY ACTUALLY WANT

### Reading Between the Lines
This isn't a PM role that uses AI — it's an **ML infrastructure PM role**. The JD is asking for someone who can own the entire model lifecycle from problem framing through production monitoring. "AI-native PM" is repeated deliberately — they want someone who thinks in models, not features.

The emphasis on "reconciliation" and "financial truth" suggests they've had problems with revenue/margin tracking accuracy across partners. The role is partly about fixing data integrity issues at scale — not just building new capabilities.

"Principal" title + "Senior+" language suggests they want someone who can operate independently with Data Science and Engineering without needing management oversight. This is a high-autonomy, high-accountability role.

The Capital One transition likely means this infrastructure needs to work for N partners, not just one dominant one — increasing the complexity and the urgency.

### Likely Responsibilities
1. Define what "correct pricing" means across travel verticals and build systems to enforce it
2. Create automated monitoring that catches when supplier pricing drifts from expected patterns
3. Build the financial reconciliation layer that tells Hopper exactly how much money it made (and should have made) per partner
4. Own the model evaluation and retraining cadence for predictive pricing systems
5. Be the technical PM counterpart to Data Science — translating model outputs into product decisions

### Key Skills They're Looking For
**Must-have:** ML model lifecycle management, predictive systems, pricing/marketplace intelligence, SQL at DS-level fluency, cross-functional leadership across Engineering + DS + Finance
**Strong differentiators:** Prior DS/engineering background, travel/fintech/ads marketplace experience
**Nice-to-have:** LLM prototyping (listed as must-have but feels like signal of AI-native culture rather than daily requirement for this specific pricing/reconciliation role)

---

## 4. INDUSTRY CONTEXT

The online travel market is $1T+ and growing. Key dynamics:
- **OTA consolidation:** Booking Holdings and Expedia dominate. Hopper carved a niche with AI-first pricing and younger demographics but is significantly smaller.
- **B2B travel tech is hot:** Banks, airlines, and retailers want branded travel portals. Hopper's HTS model (white-label) competes with Amadeus, Travelport, and Sabre for B2B distribution.
- **AI in travel pricing is mature:** Dynamic pricing, demand forecasting, and revenue management are well-established in travel (unlike many industries where AI is new). This means the bar for "AI-native PM" is genuinely high — they need someone who understands production ML at scale, not just someone who's used ChatGPT.
- **Capital One exit is a sector signal:** Large partners may want to own their travel tech rather than rent it. This makes Hopper's intelligence infrastructure even more important — if the tech is easily replicated, partners will leave.

---

## 5. YOUR EXPERIENCE MAPPED TO ROLE

### Direct Hits
| Their Need | Your Experience |
|-----------|----------------|
| AI-native product ownership | SherpasDurden: RAG systems, voice agents, multi-agent orchestration in production (story-001, 002, 015) |
| Model evaluation frameworks | story-016: Golden datasets, faithfulness metrics, regression testing, production ML evaluation |
| LLM/foundation model hands-on | Built with Claude API, PydanticAI, LangChain; prototyped and shipped LLM-driven systems |
| Cross-functional execution at scale | Ocado GPM: 4 teams (~35 people), Engineering + DS + Commercial alignment (story-005, 006) |
| Complex system delivery | £100M/year monetisation platform, international expansion MVP with 25 engineers (story-005, 010) |

### Gaps to Bridge
| Their Need | Your Bridge |
|-----------|------------|
| Predictive systems / anomaly detection | Frame story-016 evaluation framework as related discipline (monitoring, metrics, drift-adjacent). Acknowledge gap directly — position as "I've built the evaluation and monitoring layer; ready to extend into prediction and anomaly detection." |
| Pricing systems / marketplace intelligence | Ocado £100M monetisation platform involved marketplace dynamics (balancing ad revenue, user experience, retailer economics across international partners). Not pricing intelligence, but marketplace economics at scale. |
| SQL fluency with large-scale datasets | SQL is Advanced skill. Ocado analytics frameworks. Frame as: "I define the analytical questions and evaluation criteria; I partner with DS on heavy SQL." |
| Model lifecycle: signal design, drift detection, retraining | story-016 covers evaluation + monitoring. Frame as: "I've owned the quality assurance end of the lifecycle; this role extends that ownership upstream." |
| Marketplace economics depth | eCommerce monetisation (Ocado) + SaaS pricing strategy (Aireo story-004). Adjacent but not deep marketplace/pricing domain. |

### Your Killer Differentiator
Jack has built AND evaluated production AI systems — most PM candidates at this level have done one or the other. The combination of enterprise-scale platform ownership (Ocado, ~35 people, £100M) + hands-on AI building (SherpasDurden, regulated industries) is unusual. Most candidates from travel/fintech won't have the hands-on AI building depth; most AI PMs won't have the enterprise platform scale.

---

## 6. CV KEYWORD TARGETS (15-25)

### Must Include
1. AI-native products
2. model-driven systems
3. predictive modeling
4. anomaly detection
5. pricing intelligence
6. model lifecycle management
7. drift detection
8. evaluation metrics / evaluation frameworks
9. SQL
10. large-scale datasets
11. marketplace economics
12. financial reconciliation
13. cross-functional execution
14. LLM / foundation models
15. production systems

### Should Include
1. signal design
2. elasticity signals
3. competitive benchmarking
4. supplier intelligence
5. revenue mechanics
6. take rate
7. model monitoring
8. retraining strategies
9. automated decisioning
10. transactional data

---

## 7. SOURCES

- [Hopper Statistics — ElectroIQ](https://electroiq.com/stats/hopper-statistics/)
- [Hopper Tracxn Profile](https://tracxn.com/d/companies/hopper/__Ln4k4rjkcG8vAMU1mQEUbbE0_QgdRMNscFg38vGru6M)
- [Hopper Crunchbase](https://www.crunchbase.com/organization/hopper)
- [Capital One to Acquire Hopper Tech — Skift](https://skift.com/2026/03/17/capital-one-to-make-payout-to-acquire-the-hopper-tech-and-employees-that-built-its-travel-portal/)
- [Capital One Hopper Deal — AltexSoft](https://www.altexsoft.com/travel-industry-news/capital-one-wants-to-buy-hopper-tech-and-grab-its-talent/)
- [Hopper $96M Capital One Deal — BetaKit](https://betakit.com/hopper-closes-96-million-usd-from-capital-one-at-more-than-5-billion-valuation/)
- [Capital One Brings Hopper Tech In House — BTN](https://www.businesstravelnews.com/Technology/Capital-One-Brings-Hopper-Tech-In-House-Launches-Travel-App)
- [Hopper Engineering Spotlight — Built In Boston](https://www.builtinboston.com/articles/spotlight-working-at-hopper-engineering-data)
- [Hopper Mission & Values](https://hopper.com/culture/mission-values/page)
- [Hopper PM Interview Guide — InterviewQuery](https://www.interviewquery.com/interview-guides/hopper-product-manager)
- [Hopper PM Interview Questions — Glassdoor](https://www.glassdoor.com/Interview/Hopper-Product-Manager-Interview-Questions-EI_IE1291846.0,6_KO7,22.htm)
- [Hopper Senior PM Interview — Glassdoor](https://www.glassdoor.com/Interview/Hopper-Senior-Product-Manager-Interview-Questions-EI_IE1291846.0,6_KO7,29.htm)
- [Hopper Reviews — Glassdoor](https://www.glassdoor.com/Reviews/Hopper-Reviews-E1291846.htm)
- [Hopper PM Salaries — Levels.fyi](https://www.levels.fyi/companies/hopper/salaries/product-manager)
- [Hopper PM Salaries — Glassdoor](https://www.glassdoor.com/Salary/Hopper-Product-Manager-Salaries-E1291846_D_KO7,22.htm)
- [Hopper Research Practice — Maze](https://maze.co/customers/hopper/)
- [Hopper OAG Case Study](https://www.oag.com/hopper-case-study)
- [Full JD — RemoteITJobs](https://www.remoteitjobs.app/job/hopper-principal-product-manager-ai-travel-100-remote-spain)

---

**Jack's LinkedIn network connections at Hopper require manual check — not automated.**
