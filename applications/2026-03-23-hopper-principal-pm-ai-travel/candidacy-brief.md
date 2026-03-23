# Candidacy Brief: Hopper — Principal Product Manager, AI Travel
*Created: 2026-03-23 | Generated during: /apply*

> **What this document is:** The fully-formed argument for why Jack is the right hire for this
> specific role. Generated at application time. Re-read before recruiter screens and HM
> interviews. This is an externalised memory of the bet made when the application was sent.
>
> **Stretch application flag:** This is a stretch. Jack's strongest angle is model evaluation
> and multi-partner platform ownership — not predictive systems or pricing intelligence. The
> cheatsheet in Section 8 covers concepts Jack should understand but hasn't shipped.

---

## 1. The Candidacy Argument

**Candidacy argument:**
> Jack is the right hire for Principal PM - AI Travel at Hopper because his combination of hands-on production AI evaluation (golden datasets, regression testing, model monitoring in regulated healthcare) and multi-partner enterprise platform ownership (£100M monetisation serving international clients with distinct economics) directly addresses Hopper's need to build trusted, measurable intelligence infrastructure across multiple HTS partners — and his experience doing this at Ocado during a similar platform-diversification moment (expanding from UK-only to international clients) maps to Hopper's post-Capital One transition.

---

## 2. Positioning Narrative (Recruiter Screen Version)

**Para 1 — Who I am and what I've built:**
"I'm co-founder of SherpasDurden — a 3-person specialist AI consultancy working with healthcare and insurance clients. My main focus has been building production AI systems and the evaluation frameworks that make them trustworthy. I built a multi-dimensional evaluation pipeline for a RAG agent in occupational health — golden datasets, regression testing, risk-tiered release gates — because in regulated healthcare, you can't deploy an AI system that gives wrong advice to vulnerable people. Before that, I was Group Product Manager at Ocado Technology, where I owned a £100M eCommerce monetisation platform serving multiple international grocery partners."

**Para 2 — Why this role, not just any AI PM role:**
"What drew me to this role specifically is the intelligence infrastructure challenge — building the pricing and reconciliation backbone that HTS needs to work reliably across multiple partners. I've been following Hopper's evolution from consumer app to B2B travel platform, and the Capital One transition makes this moment particularly interesting. The infrastructure you're building now needs to work for N partners, not just one dominant one. That's a problem I've lived through at Ocado — we had to build monetisation systems that served grocery partners with completely different market maturities, pricing models, and technical capabilities."

**Para 3 — What I bring that's hard to replace:**
"Most AI PM candidates at this level have either built AI systems or managed enterprise platforms at scale — rarely both. I've done both: I've written the evaluation harnesses, structured the golden datasets, and debugged model failures in production. And I've owned a £100M platform with 5 PMs, navigating the complexity of multi-partner economics. The model evaluation and monitoring discipline I've built in healthcare transfers directly to the quality infrastructure this role needs — making intelligence systems measurable, adaptive, and trusted. That's the gap I fill."

---

## 3. Recommended Stories

### Mandatory Inclusions (FAANG Dimension Coverage)

| Story ID | Title | Dimension | Why Include | Company-Specific Framing |
|----------|-------|-----------|-------------|--------------------------|
| story-017 | Aireo Launch — Testing Gate Failure | Failure & Recovery | Every senior interview asks for a failure story. Shows ownership of launch quality and rapid recovery. | Frame around quality infrastructure: "I learned the hard way that evaluation and testing gates can't be skipped — which is why I now build systematic evaluation frameworks before deployment." |
| story-018 | French Client Checkout — Platform Integrity | Conflict / Disagree & Commit | Demonstrates protecting platform architecture from partner-specific customisation — directly relevant to multi-partner HTS challenge. | Frame around partner economics: "Each partner wanted bespoke logic in shared infrastructure. I pushed back with data and designs, not just objections." |

### Role-Specific Selections (Highest JD Relevance)

| Story ID | Title | Dimension | Why Lead With This | Key Metric / Talking Point |
|----------|-------|-----------|-------------------|---------------------------|
| story-016 | AI Evaluation Framework | Technical Judgment | Direct hit: model evaluation, golden datasets, regression testing, production ML quality | "85-90% performance per evaluation category — retrieval, generation, safety" |
| story-005 | £100M Monetisation Platform | Ownership + Scale | Multi-partner revenue platform, marketplace economics, cross-functional leadership | "£100M/year platform, 5 PMs, multinational partners with distinct market economics" |
| story-001 | EVI Knowledge Base — 3x Processing | Technical Judgment | Production AI system architecture, model-driven product | "2-3x faster case advice, doubled throughput without headcount" |
| story-008 | Checkout Optimization | Customer Impact | ML-driven recommendations, A/B testing, data science collaboration | "£3.50 basket increase through ML-driven cross-sell recommendations" |
| story-006 | OKR Framework — Org Transformation | Influence Without Authority | Cross-functional leadership, strategic alignment, team building at scale | "4 teams, ~35 people, zero attrition through reorganisation" |

### FAANG Dimension Coverage Check

- [x] Ownership (story-005, story-016)
- [x] Technical Judgment (story-016, story-001, story-018)
- [x] Ambiguity (story-001)
- [x] Customer Impact (story-008)
- [x] Failure & Recovery (story-017)
- [x] Conflict / Disagree & Commit (story-018)
- [x] Influence Without Authority (story-006)
- [x] Scale & Systems (story-005)

> **UNCOVERED DIMENSIONS:** All eight dimensions covered.

---

## 4. Gap-Handling Scripts

### Gap: No predictive systems or anomaly detection experience

**Bridge script:**
> "I haven't built a predictive pricing system — I want to be upfront about that. What I have built is the evaluation and monitoring infrastructure that sits alongside predictive systems. At SherpasDurden, I designed the evaluation pipeline that determines whether our RAG agent's outputs are trustworthy — golden datasets across different question types, regression testing before every model change, risk-tiered release gates that flag when performance degrades in specific categories. The discipline of building evaluation frameworks that catch model degradation before it reaches users transfers directly to monitoring predictive systems for drift and anomalies. I'd be extending from the quality assurance end of the lifecycle into the prediction and detection end."

**Trigger questions:**
- "Tell me about your experience with predictive systems"
- "Have you shipped anomaly detection at scale?"
- "What's your experience with model drift detection?"

### Gap: No pricing systems or marketplace intelligence background

**Bridge script:**
> "My marketplace experience is in eCommerce monetisation rather than pricing intelligence specifically. At Ocado, I owned a £100M advertising platform that had to balance revenue mechanics across multiple international partners — each with different market maturities, regulatory environments, and pricing models. The challenge of building a platform that serves partner-specific economics through shared infrastructure is very similar to what this role does with pricing intelligence across travel verticals. The domain is different — advertising vs. travel pricing — but the multi-partner financial platform challenge is structurally the same."

**Trigger questions:**
- "What's your experience with pricing systems?"
- "How do you think about marketplace economics?"
- "Have you worked with financial reconciliation systems?"

### Gap: SQL fluency at DS level with large-scale datasets

**Bridge script:**
> "I'm proficient in SQL and use it regularly for analytics and evaluation — building queries for model performance monitoring, designing evaluation metrics, pulling data for product decisions. Where I'd be honest is that I'm not at the level of a data scientist writing complex analytical queries across billions of rows of transactional data. I partner deeply with data science teams — I define the questions, design the metrics framework, and interpret the results. That's been effective in my experience because the PM's value is in knowing what to ask, not in being the fastest SQL writer."

**Trigger questions:**
- "How comfortable are you with SQL on large datasets?"
- "Can you write complex analytical queries?"

---

## 5. Company-Specific Technical Depth

### Topic 1: Hopper's AI Price Prediction and the HTS Transition

**What it is:**
Hopper's core competitive advantage is its price prediction algorithm — 95% accuracy predicting airfare movements up to a year ahead. 25% of bookings come from AI recommendations (2.6x higher conversion). With Capital One taking its travel portal in-house (March 2026, ~150 employees transitioning), Hopper needs its intelligence infrastructure to work independently for multiple partners, not just one dominant one.

**Jack's angle:**
Ocado's monetisation platform faced a structurally similar challenge — building shared infrastructure that served multiple international grocery partners with different economics. story-005 and story-018 demonstrate navigating multi-partner complexity.

**Prepared talking points:**
- "At Ocado, each international partner had different market maturity, pricing models, and technical capabilities. We had to build configurable platform infrastructure, not per-client custom code."
- "The Capital One transition makes this role more interesting, not less. Building intelligence infrastructure that works for N partners is harder and more valuable than optimising for one."
- "I notice HTS is 75%+ of revenue — so the intelligence backbone this role owns is the business-critical infrastructure, not a side project."

### Topic 2: Model Evaluation in Travel vs. Healthcare

**What it is:**
Hopper's JD emphasises model lifecycle management — drift detection, retraining, evaluation metrics. In travel, these concepts apply to pricing prediction accuracy, supplier performance scoring, and financial reconciliation integrity.

**Jack's angle:**
story-016 built evaluation infrastructure for a different domain (healthcare RAG) but the methodology transfers: golden datasets, topic-slice analysis, risk-tiered release gates. The key difference is that healthcare evaluation is about answer faithfulness, while travel pricing evaluation is about forecasting accuracy and calibration.

**Prepared talking points:**
- "The evaluation framework I built uses risk-tiered gates — we don't just measure aggregate performance, we measure performance per question category. The same principle applies to pricing models: you need to know if the model is accurate for flights but drifting on hotels."
- "In healthcare, a wrong answer means wrong advice to a vulnerable person. In pricing, a wrong prediction means lost revenue or partner trust. Both require evaluation that catches failures in the slices that matter, not just the average."
- "I haven't managed model retraining cycles, but I've built the monitoring infrastructure that tells you when retraining is needed — the evaluation pipeline that detects when performance degrades below thresholds."

### Topic 3: Hopper's Culture and Interview Process

**What it is:**
Hopper values customer obsession, speed/innovation ("70% information = decide"), and entrepreneurial ownership. Interview is 6 stages with a take-home assessment and VP bar raiser. Glassdoor: 24-day average timeline, 23.7% positive interview experience, 2.8/5 culture score.

**Jack's angle:**
The culture values align well with Jack's profile — SherpasDurden is pure entrepreneurial ownership, Ocado demonstrated speed in strategic moments (quick commerce GTM, React migration).

**Prepared talking points:**
- "The take-home assessment is the make-or-break stage — treat it as a real product problem, not an academic exercise. Show model-driven thinking, not just PM frameworks."
- "For the VP bar raiser: prepare to defend trade-offs, not just present solutions. Hopper's culture respects conviction with evidence."
- "Glassdoor signals suggest internal challenges — use late-stage questions to probe team stability, recent departures (Capital One transition), and how the product org is adapting."

---

## 6. Questions to Ask

### Tier 1: Recruiter Screen
- "What's driving the timing of this hire — is this a new role or a backfill?"
- "How is the product org structured within HTS? How many PMs are there, and who does this role report to?"
- "With the Capital One transition, how is the team adapting? Are there other partners already in the pipeline for HTS?"
- "What does the interview process look like end-to-end, and what's the target timeline?"

### Tier 2: Hiring Manager / First-Round Panel
- "What does success look like for this role in the first 6 months — is it building new intelligence systems or fixing accuracy in existing ones?"
- "How mature are the current pricing prediction and reconciliation systems? Am I inheriting production systems or building from scratch?"
- "How does the product team partner with Data Science here — do PMs own model evaluation, or is that shared?"
- "What's the biggest thing the team is getting wrong right now that this hire needs to fix?"
- "How are you thinking about the HTS intelligence infrastructure post-Capital One — is the strategy to replicate what worked for Capital One across other partners, or to rearchitect?"

### Tier 3: Late Stage / Offer Stage
- "Who would I be reporting to, and how long have they been in that role?"
- "How many people left during the Capital One transition, and how is morale?"
- "What's the pre-IPO equity structure — vesting schedule, strike price context, liquidation preferences?"

---

## 7. Red Flags to Probe

| Concern | Question to Surface It | Good Answer | Red Flag Answer |
|---------|----------------------|-------------|-----------------|
| Company stability post-Capital One | "How much of HTS revenue was Capital One, and what's the pipeline to replace it?" | Specific partner names, revenue diversification strategy, clear growth trajectory | Vague answers, "we're figuring it out", no named pipeline partners beyond existing ones |
| Role scope creep | "Is this role focused on pricing intelligence, or does it also own other data/ML infrastructure?" | Clear scope: pricing intelligence + reconciliation, well-defined boundaries | "We need someone to own all the ML stuff" — signals under-staffing, not a Principal PM role |
| DS/PM boundary | "Do PMs here write SQL and prototype models, or partner with DS?" | Clear partnership model with DS, PM owns problem framing and evaluation | "PMs here are expected to build the models themselves" — signals they want a DS, not a PM |
| Equity value uncertainty | "What's the current IPO timeline thinking, and how has the Capital One deal affected valuation?" | Transparent: "IPO is 2-3 years out, valuation is $5B+ post-deal" | Evasive, "we don't discuss that", or signals that equity may be significantly diluted |
| Glassdoor culture concerns | "What's changed in the last year about how the company operates?" | Acknowledges challenges, specific improvements made, self-aware | Dismissive of Glassdoor, "those reviews are from people who didn't fit" |

---

## 8. ML/Pricing Concepts Cheatsheet

> **Purpose:** Concepts Jack should understand for interviews but hasn't shipped in production.
> Know the vocabulary and how you'd approach them — don't claim you've built them.

### Predictive Modeling (for pricing)
- **What it is:** Using historical data to forecast future prices. Hopper predicts airfare movements with 95% accuracy up to 1 year ahead.
- **Key concepts:** Feature engineering (selecting input signals), training data selection, model selection (regression, time series, neural networks), backtesting against historical data.
- **Your angle:** "I understand the evaluation end — how you measure whether a predictive model is working. I'd approach predictive system ownership by starting with the evaluation framework: what does 'accurate' mean for this use case, how do we measure it, and what degradation thresholds trigger action."

### Anomaly Detection
- **What it is:** Systems that automatically identify when data points or patterns deviate from expected behavior. In Hopper's context: detecting when supplier pricing suddenly changes, when revenue reconciliation numbers don't match, or when model predictions start failing.
- **Key concepts:** Statistical methods (z-scores, moving averages), ML-based approaches (isolation forests, autoencoders), threshold setting (sensitivity vs. specificity tradeoff), alert fatigue management.
- **Your angle:** "The evaluation framework I built for RAG is conceptually similar — detecting when system outputs deviate from expected quality. The difference is that RAG evaluation compares against golden datasets, while anomaly detection compares against statistical expectations. The monitoring infrastructure pattern is the same."

### Model Drift Detection
- **What it is:** Monitoring whether a model's performance degrades over time as the real-world data it operates on changes. In travel pricing: seasonal patterns change, new airlines enter routes, global events shift demand.
- **Key concepts:** Data drift (input distribution changes), concept drift (relationship between inputs and outputs changes), performance monitoring (tracking accuracy metrics over time windows), automated alerts when metrics cross thresholds.
- **Your angle:** "My evaluation framework tracks performance per category over time — that's functionally drift monitoring. The question for me is extending from 'did model quality change?' to 'why did it change?' and 'when should we retrain?'"

### Signal Design
- **What it is:** Choosing which input features matter for a predictive model. In pricing: competitor prices, historical demand, seasonal patterns, day-of-week effects, route competition, fuel costs.
- **Key concepts:** Feature importance, signal-to-noise ratio, feature engineering, domain expertise driving feature selection.
- **Your angle:** "I haven't done signal design for pricing models, but the principle is the same as designing evaluation dimensions — deciding what matters, what to measure, and what to ignore. In my RAG evaluation, I designed the question buckets (factual, policy, synthesis, edge cases) that became the evaluation signals. For pricing, I'd work with DS to understand which signals matter most for prediction accuracy."

### Retraining Strategies
- **What it is:** When and how to update a model with new data. Models degrade over time as the world changes.
- **Key concepts:** Scheduled retraining (weekly, monthly), triggered retraining (when drift exceeds threshold), incremental vs. full retraining, A/B testing new model versions against production, shadow deployment (running new model alongside old without affecting users).
- **Your angle:** "I've built the monitoring that tells you when retraining is needed — the evaluation pipeline that detects performance degradation. The next step is defining the retraining cadence and the deployment gate. I'd approach this by setting clear thresholds: if precision drops below X on this category for Y consecutive evaluation windows, trigger a retraining pipeline."

### Reference Pricing
- **What it is:** A canonical "correct" price against which actual prices are compared. In travel: what should a flight from Barcelona to London cost right now, given all available signals?
- **Key concepts:** Competitive benchmarking, historical pricing, demand-adjusted fair value, supplier pricing analysis.
- **Your angle:** "Reference pricing is about establishing a source of truth — which is what I've done for model quality (golden datasets are the reference against which model outputs are evaluated) and for financial platforms (Ocado's monetisation platform needed a canonical view of revenue across partners). The concept of 'what is the correct answer?' transfers across domains."

### Marketplace Economics / Take Rate
- **What it is:** How a marketplace platform makes money from transactions between suppliers and buyers. Take rate = percentage of transaction value the platform keeps.
- **Key concepts:** Take rate optimisation, supplier economics, buyer economics, platform pricing strategy, elasticity (how price changes affect demand).
- **Your angle:** "At Ocado, we balanced three economics: the platform's ad revenue, the retailer's commercial needs, and the user's shopping experience. That's marketplace economics — optimising for all three stakeholders simultaneously. Travel marketplace adds supplier pricing dynamics, but the multi-stakeholder optimisation is the same discipline."

---

*When an interview stage is confirmed: run `/prep 2026-03-23-hopper-principal-pm-ai-travel --stage phone-screen` to generate the day-before interview brief.*
