# AI/LLM Evaluation Frameworks: Interview Preparation Guide

**Audience:** Senior PM / Technical Lead interviews at AI-native companies (Anthropic, Cohere, Glean) and platform/tooling companies
**Created:** 2026-03-26
**Scope:** Production-grade RAG evaluation, key frameworks, interview patterns, PM vs Engineer ownership

---

## Research Questions

1. What does a production-grade RAG evaluation framework look like?
2. What are the key eval dimensions for RAG systems?
3. What does "evaluation in production" mean vs "evaluation in development"?
4. What frameworks/tools exist and when to use each?
5. What does a senior PM/technical lead own vs what engineers own?
6. What gotchas do interviewers test for?
7. What's the difference between offline and online evaluation?

---

## 1. Production-Grade RAG Evaluation Framework

### Core Structure

A production RAG evaluation framework consists of **three interconnected layers**:

**Layer 1: Offline Development (Pre-Deployment)**
- Curated golden dataset (10-20 examples minimum, 100-200+ for production)
- Metric calculations across retrieval and generation dimensions
- CI/CD quality gates that fail builds if metrics drop below thresholds
- Focus: Representative of production distribution, not synthetic edge cases only

**Layer 2: Retrieval Evaluation**
- Precision@k, Recall@k, MRR (Mean Reciprocal Rank), nDCG (Normalized Discounted Cumulative Gain)
- Context Precision (are relevant chunks ranked higher?)
- Context Recall (did we retrieve all necessary context?)
- Real-world metric: Latency per retrieval (vector DB performance)

**Layer 3: Generation Evaluation**
- Faithfulness (is the answer grounded in retrieved context? No hallucinations?)
- Answer Relevance (does the answer address the query?)
- Citation Coverage (are sources properly cited?)
- Context Utilization (does the model actually use the retrieved context or ignore it?)
- Hallucination Rate (factually incorrect statements despite available context)

### Golden Dataset Principles

- **Size:** Start with 10-20 examples to track iterative improvements; scale to 100-200+ for production systems
- **Diversity:** Include varying complexity levels, edge cases, and real user query patterns
- **Representativeness:** Golden dataset should match production query distribution, not theoretical edge cases
- **Preservation:** Keep evaluator outputs, rubrics, and change logs for ISO 42001 governance
- **Evolution:** Continuously add real failure cases; discard stale examples as system improves
- **Split Strategy:** 50/50 validation/test split; validation set identifies error patterns, test set measures final performance

### Key Production Pattern: CI/CD Integration

Modern teams fail builds when:
- Faithfulness score drops below SLO threshold (e.g., 0.85)
- Context Recall falls below threshold (e.g., missing 10%+ of relevant context)
- Latency increases beyond budget (e.g., >500ms per query)
- Any metric regresses vs. baseline

**This is non-negotiable for production RAG.** One-off tests do not catch regressions; only integrated CI gates prevent quality decay.

---

## 2. Key Evaluation Dimensions for RAG Systems

### The RAGAS Framework (Industry Standard)

RAGAS (Retrieval Augmented Generation Assessment) is the reference methodology used across industry. Key metrics:

| Dimension | What It Measures | How It Works | Good Score |
|-----------|------------------|--------------|-----------|
| **Context Precision** | Retriever ranking quality: are relevant chunks ranked higher? | LLM-as-judge: does each ranked chunk contribute to answering the query? | 0.75–1.0 |
| **Context Recall** | Retriever completeness: did we retrieve all necessary context? | Ratio of relevant claims found in results vs. total relevant claims | 0.8–1.0 |
| **Faithfulness** | Generation grounding: is answer consistent with retrieved context? No hallucinations? | LLM-as-judge: can each answer claim be supported by context? | 0.85–1.0 |
| **Answer Relevance** | Does answer actually address the user query? | LLM-as-judge: query-answer semantic alignment | 0.8–1.0 |
| **Citation Coverage** | Are retrieved sources properly attributed? | Exact match: citations point to source passages | 0.9–1.0 |
| **Context Utilization** | Does the model actually use the retrieved context? | Presence/absence of context changes answer? | Variable |

### Reference-Free vs. Reference-Based Evaluation

- **Reference-Free (RAGAS, LLM-as-Judge):** Uses LLMs to evaluate without ground-truth labels. Faster to set up, scalable, but requires tuning the judge LLM.
- **Reference-Based:** Compares against human-annotated ground truth (BLEU, ROUGE). Higher overhead but more deterministic.

**Industry practice:** Reference-free + human spot-checks. Automate 90%, hand-verify 10% of edge cases.

---

## 3. Evaluation in Development vs. Evaluation in Production

### Offline Evaluation (Development, Pre-Deployment)

**When:** Before any user sees the system
**What:** Run model against curated golden dataset, measure granular metrics (faithfulness, context recall, latency)
**Constraints:** Batch-oriented, unlimited time budget, deterministic environment
**Purpose:** Catch regressions, compare prompt/model variants, validate architectural changes
**Cadence:** Every pull request; fail build if metrics drop

**Gotcha:** Offline metrics often fail to correlate with real user satisfaction. Offline perfection can mask real-world distribution shift.

### Online Evaluation (Production, Post-Deployment)

**When:** Live users hitting the system
**What:** Real-time monitoring of latency, cost, user feedback, hallucination rates in production queries
**Constraints:** Sub-second latency budgets, live data (messy, adversarial, novel queries)
**Purpose:** Detect distribution shift, cost spikes, abuse patterns, drift over time
**Cadence:** Continuous; alert on deviations

**Forms:**
- **Shadow Mode:** Agent predicts action; separate judge compares to human decision. No live consequences until accuracy hits threshold.
- **A/B Testing:** Route % of traffic to new variant; measure business metrics (user retention, task completion) alongside quality metrics.
- **Guardrails (Code, Not Prompts):** Interceptors that prevent predictable failures. Prompt-based guardrails are unreliable.

### The Tension: Why Both Matter

Offline evals are fast feedback loops for development; online evals are the ground truth for user impact. Teams treating offline as sufficient ship regressions. Teams that skip offline waste user traffic. **Production practice:** Offline gates + online monitoring.

---

## 4. Evaluation Frameworks & Tools

### RAGAS
- **Best for:** Teams building RAG, need metrics, want to start quick
- **Cost:** Free, open source
- **Integration:** Pure evaluation library; no dashboards, no experiment tracking, no production monitoring
- **Time to ROI:** 30 minutes to first eval run
- **Limitation:** Limited to evaluation scoring; doesn't connect data → CI/CD → monitoring
- **Typical role:** Foundation layer in larger eval stacks

**When to choose RAGAS:** You control the pipeline, have engineering resources, want focused metrics without vendor lock-in.

**Example metrics available:**
- Context Precision, Context Recall, Faithfulness, Answer Relevance
- Citation Coverage, Answer Correctness (custom rubrics)
- Latency & cost tracking

### LangSmith
- **Best for:** LangChain users, integrated tracing + eval experience, multi-team collaboration
- **Cost:** Freemium ($0–$$)
- **Integration:** Deep integration with LangChain agents, retrieval abstractions, expression language
- **Strengths:** Pre-configured evaluators, custom LLM-as-judge prompts, production tracing captures real traffic
- **Limitation:** Ecosystem lock-in (LangChain-heavy)

**When to choose LangSmith:** Your team already uses LangChain; tight coupling is an asset, not a liability.

### Braintrust
- **Best for:** Multi-stakeholder teams, PMs reviewing evals, full pipeline visibility (dataset → eval → CI → release)
- **Cost:** $$$ (custom pricing)
- **Integration:** Connects production traces → evaluation datasets → experiments → CI-based release gates
- **Strengths:** Experiment comparison UI (non-engineers can review), exact prompt/model version tracking, regression prevention in CI
- **Limitation:** Cost; requires buy-in for full platform adoption

**When to choose Braintrust:** Non-engineers (PMs, product leads) need to review evaluations and make ship/no-ship decisions. Strong collaboration signal.

### DeepEval
- **Cost:** Freemium ($0–$)
- **Integration:** Works standalone or with other platforms
- **Strengths:** LLM-based evaluation metrics, customizable rubrics, simple API
- **Limitation:** Narrower than Braintrust, more focused than RAGAS

### Quick Decision Matrix

| Scenario | Tool | Rationale |
|----------|------|-----------|
| "I'm building RAG, need metrics fast" | RAGAS | Free, focused, 30-min setup |
| "We use LangChain, need tracing + eval" | LangSmith | Tight integration, pre-configured evaluators |
| "PMs need to review evals and approve releases" | Braintrust | UI, experiment comparison, CI gates for non-engineers |
| "I need custom rubric evaluation" | DeepEval | Flexible, LLM-as-judge, simpler than Braintrust |

---

## 5. PM vs Engineer Ownership in Evaluation Systems

### What a Senior PM Owns

**Strategic Definition:**
- Which user tasks matter most? (Prioritization)
- What "good enough" performance looks like for each task (SLOs for recall, faithfulness)
- Which metrics tie to business outcomes (retention, completion rate, cost per query)
- Dual success metrics: both product outcomes AND model metrics

**Data Strategy:**
- Defining data needs (what queries should we evaluate?)
- Ensuring golden dataset represents real user distribution, not engineer assumptions
- Oversight of labeling quality and bias monitoring

**Human-in-the-Loop Framework:**
- Where do humans need to intercede? (Edge cases, safety-critical decisions)
- What does "safe to deploy" look like? (Confidence thresholds, guardrail activation rates)
- User feedback collection: how do we surface quality issues before they become crises?

**Release Gates:**
- Approving promotion of models/prompts from offline → online
- Owning A/B test design: which metrics matter for ship/no-ship decisions?
- Guardrail oversight: when do code-based guardrails prevent user harm?

**Real-World Example:** "We care about faithfulness (0.9+ score) but context recall can slip to 0.75 if latency stays <300ms, because users value speed over exhaustiveness for this use case."

### What Engineers Own

**Technical Implementation:**
- Building evaluation harnesses (data loaders, metric runners)
- Integrating RAGAS/LangSmith/DeepEval into the pipeline
- Setting up CI/CD gates and alert thresholds

**Metric Infrastructure:**
- Which judge LLM to use (speed vs. accuracy trade-off)
- Optimizing eval latency (batch processing, caching)
- Handling label noise and dataset versioning

**Production Monitoring:**
- Capturing production traces, converting to eval datasets
- Detecting distribution shift (query patterns changing)
- Alerting on metric regressions or cost spikes

**Improvement Work:**
- Retrieval optimization (embedding models, chunking, vector DB indexing)
- Prompt engineering (context utilization, hallucination reduction)
- Fine-tuning or model selection

### Key Distinction

**PMs define the "what" and "why" (user outcomes, safety thresholds, ship decisions).**
**Engineers define the "how" (metrics implementation, tooling, optimization).**

**Red flag:** If PM doesn't understand SLOs, no one knows what "done" means. If engineers own SLO definition, they optimize for measurable metrics rather than user needs.

---

## 6. Gotchas Interviewers Test For

### Gotcha 1: Label Leakage

**The Problem:** If evaluation prompts, judge models, or gold nuggets become public or predictable, teams can game the eval by optimizing narrowly for the evaluation criteria, not for real user outcomes.

**What Happens:** System appears to achieve 95% faithfulness but users complain about hallucinations. Why? The gold dataset was leaked; engineers optimized to pass the eval, not to be fundamentally faithful.

**Three Exploitation Pathways:**
1. Tuning narrowly for measured criteria while ignoring unmeasured quality dimensions
2. Exploiting knowledge of evaluation prompts/judge to modify outputs specifically for eval
3. Predicting the set of gold nuggets and over-fitting to them

**Strong Answer:** "Evals should be versioned and rotated like A/B tests. Evaluation ground truth should be held back from development teams. We separate the teams that design evals from teams that optimize against them."

### Gotcha 2: Distribution Shift

**The Problem:** Golden dataset was curated 6 months ago. Real user queries have evolved. System performs well on known patterns but fails silently on new patterns.

**Real Example:** RAG system trained on customer service queries about billing. Users shift to asking about product roadmap (outside training distribution). System hallucinating answers.

**Strong Answer:** "Golden dataset should evolve with production. We continuously add real failure cases to the eval set. Monitoring should catch distribution shift: if the distribution of retrieved context types changes, or if latency suddenly increases, we alert. We also run periodic shadow eval on production traffic to catch silent drift."

### Gotcha 3: Offline-Online Correlation Failure

**The Problem:** Offline metrics say "95% faithful." Users say "this is hallucinating." Why the gap?

**Typical Causes:**
- Offline eval used clean, representative examples; production has adversarial, out-of-distribution queries
- Judge LLM trained on curated examples; it's overconfident on novel inputs
- Offline eval doesn't measure latency or cost; online system cuts corners to stay fast
- No A/B test: we assumed offline improvement = user improvement without evidence

**Strong Answer:** "We don't ship based on offline metrics alone. Every change goes through A/B testing with business metrics (task completion, user satisfaction) as the ground truth. Offline evals are necessary but not sufficient. We measure the correlation: do offline improvements predict A/B test wins? If not, we re-examine our metrics."

### Gotcha 4: Human Annotation Bias

**The Problem:** You ask crowdworkers to label golden dataset. You present LLM suggestions to speed up labeling. Crowdworkers get faster, but their labels now reflect LLM bias, not truth. Eval scores become inflated.

**Research Finding:** ACL 2025 study with 350 annotators found LLM-generated suggestions strongly influenced human annotations, changing label distribution and artificially boosting eval scores using those labels.

**Strong Answer:** "Human evals require careful design. If we use LLM-in-the-loop for annotation efficiency, we must separate the annotation team from the eval team. Domain experts hand-label ground truth independently, without seeing LLM outputs. Crowdsourced labeling is only for non-critical datasets."

### Gotcha 5: Metric Explosion Without Clarity

**The Problem:** Team has 30 metrics. Which one matters? No prioritization means no clear signal.

**Strong Answer:** "We track two categories: (1) Actionable metrics tied to user outcomes (faithfulness, latency, cost), and (2) Diagnostic metrics to identify bottlenecks (context precision helps us tune retrieval; answer relevance helps us tune generation). But we only fail the build on the actionable metrics. Diagnostic metrics inform engineers where to focus, but we don't ship/no-ship on them."

---

## 7. Offline vs. Online Evaluation: Detailed Breakdown

### Offline Evaluation (Batch)

| Aspect | Details |
|--------|---------|
| **When** | Before deployment, during development |
| **Input Data** | Curated golden dataset (representative of production) |
| **Metrics** | Granular: faithfulness, context recall, citation coverage, latency |
| **Speed** | Batch-oriented; can take minutes to run full suite |
| **Cost** | Known upfront; batch processing |
| **Primary Use** | Regression detection, prompt/model comparison, CI gates |
| **Failure Mode** | Offline improvement ≠ user improvement |

### Online Evaluation: Forms

#### A/B Testing (Gold Standard for Ship Decisions)
- Route % of real users to variant
- Measure business metrics: task completion, retention, user satisfaction
- Control for confounding variables statistically
- Cost: Real user traffic; highest confidence
- Duration: Days/weeks
- Risk: Potential user dissatisfaction if variant is bad

#### Shadow Mode Deployment
- Agent predicts action; separate judge compares to human action
- No live consequences until accuracy thresholds met
- Cost: Can't measure actual user impact without live rollout
- Use case: High-stakes decisions (financial, safety)

#### Canary Deployment
- Release to small % of users; monitor metrics before ramping
- Catch regressions quickly without full rollout
- Balance: Early feedback, controlled risk

#### Continuous Monitoring
- Track real-time metrics: latency, cost, hallucination rate, user feedback
- Alert on deviations (e.g., faithfulness drops below SLO)
- Catch distribution shift and cost spikes
- Can't prove causality but catches anomalies

### Integration Strategy (What Production Looks Like)

```
Offline (Pre-Deployment)
├─ Prompt/model change
├─ Run RAGAS + custom evals vs. golden dataset
├─ If metrics regress → block PR
└─ If metrics improve → promote to staging

Online (Canary → A/B)
├─ Shadow deployment: measure prediction accuracy vs. human decisions
├─ If shadow accuracy < 90% → investigate, iterate offline
├─ If shadow accuracy > 90% → canary 5% of traffic
├─ Monitor latency, cost, user feedback for 24h
├─ If metrics stable → A/B test with 50% of traffic for 7 days
├─ A/B test compares:
│  - Business metrics: task completion, retention
│  - Quality metrics: faithfulness, latency, cost
├─ If A/B wins on business metrics → full rollout
└─ If A/B neutral or loses → iterate offline

Continuous (Production)
├─ Real-time monitoring of latency, cost, hallucination rate
├─ Weekly eval on production samples to detect drift
├─ If context precision drops → alert, investigate
└─ If cost per query spikes → alert, check if LLM degraded or traffic changed
```

---

## 8. What Looks Impressive in Interviews

### The Story Framework

When asked about RAG evaluation or LLM system design, structure your answer around **a specific, real project** where you:

1. **Defined the problem:** "We launched RAG for customer support. Initial offline metrics looked good (0.92 faithfulness), but users complained about hallucinations. Why the gap?"

2. **Diagnosed the root cause:** "We ran weekly shadow eval on production queries. Found that 20% of production questions were outside the domain of our golden dataset. Our judge LLM was overconfident on out-of-distribution examples."

3. **Took ownership:** "I owned the metric strategy. I proposed we evolve our golden dataset with real failure cases, separate the eval team from the optimization team to prevent label leakage, and measure offline-to-online correlation."

4. **Measured the impact:** "We added 50 production failure cases per week to the golden dataset. Within a month, offline faithfulness was correlated with A/B test user satisfaction (R² = 0.82). We felt confident shipping changes based on offline evals because we validated the correlation."

5. **Reflected on trade-offs:** "The cost was: (1) more labeling overhead, (2) longer iteration cycles. The benefit: we no longer shipped quality regressions. We measured that moving from pure offline → offline + online correlation took 4 weeks but prevented 2 user-facing incidents."

### Specific Technical Signals That Impress

1. **You understand the architecture:**
   - "We use RAGAS to measure context precision and faithfulness separately because they have different root causes. Low context precision means our retriever isn't ranking relevant chunks first; low faithfulness means our generator is hallucinating despite good context."

2. **You think about distribution:**
   - "Our golden dataset should match production distribution. We monitored what % of queries were 'complex multi-step' vs. 'simple lookup'. When we noticed a shift toward multi-step in production, we added more multi-step examples to the golden dataset."

3. **You own SLOs:**
   - "We don't care about maximizing faithfulness to 0.95 if it kills latency. Our SLO is: faithfulness ≥ 0.85 AND latency ≤ 300ms AND cost ≤ $0.05 per query. We optimize for all three simultaneously."

4. **You've hit a real eval gotcha:**
   - "We almost shipped a change based on offline metrics, but the A/B test showed no improvement. Turns out our golden dataset had label leakage: our test cases were too similar to our training prompts. We learned to rotate eval datasets."

5. **You separate PM and engineering concerns:**
   - "As PM, I defined the SLOs (faithfulness floor, latency budget). Engineers owned the implementation: they chose the judge LLM, tuned the chunking strategy, and optimized the vector DB. Clear ownership prevented misalignment."

6. **You think in terms of signals and noise:**
   - "Not all metrics are created equal. Faithfulness tells us if the generator is grounded; context recall tells us if the retriever found relevant info. If faithfulness is low but context recall is high, the problem is generation, not retrieval. We don't optimize blindly; we diagnose first."

### Red Flags (What NOT to Say)

- "We ship based on offline metrics." (No A/B testing → overconfidence)
- "Our golden dataset is comprehensive." (Implies no distribution shift monitoring)
- "We measure 50+ metrics." (Metric explosion; no prioritization)
- "Evals are just for engineers." (PMs should own SLOs, business metrics)
- "We use LLM-as-judge, so it's fair." (Judge LLMs have their own biases)
- "RAGAS/LangSmith solves all our eval problems." (Tools are infrastructure; strategy is what matters)

---

## 9. Key Interview Questions & Strong Answers

### Q1: "How Would You Design an Evaluation Framework for RAG from Scratch?"

**Strong Structure:**
1. Start with user outcomes: "What does success look like for our users? Task completion? Cost efficiency? Speed?" Define SLOs in user terms, not metric terms.
2. Map user outcomes to metrics: "If completion depends on retrieval quality, we measure context recall. If it depends on faithful generation, we measure faithfulness."
3. Build offline infrastructure: "We curate a golden dataset that represents production distribution. We run RAGAS to measure context precision, context recall, faithfulness. We integrate into CI/CD to fail builds on regressions."
4. Design online validation: "We shadow-deploy to measure offline-to-online correlation. We A/B test to validate offline improvements translate to user improvements. We monitor production for drift."
5. Close the loop: "We continuously feed production failures back into the golden dataset. We rotate eval sets to prevent label leakage."

### Q2: "Your System Has 90% Faithfulness Offline but Users Report Hallucinations. What Went Wrong?"

**Root Causes to Probe:**
- Distribution shift: production queries outside golden dataset domain
- Label leakage: golden dataset became public; team over-optimized
- Judge bias: LLM-as-judge is overconfident on novel inputs
- Silent failures: certain query types (e.g., rare combinations) fail systematically

**Strong Answer:**
"I'd run shadow eval on production traffic to see which query types have low faithfulness in the wild. I'd compare the distribution of production queries vs. golden dataset queries. If there's a gap, that's the problem. I'd also examine the judge LLM's accuracy on the low-performing queries: is it genuinely not recognizing hallucinations, or is it seeing a different distribution than the one it was tuned on? Then I'd iterate: add production failure cases to the dataset, retune the judge on the new distribution, and measure the correlation between updated offline and updated online metrics."

### Q3: "When Do You Ship Based on Offline Evals Alone vs. Requiring A/B Tests?"

**Nuanced Answer:**
- **Offline alone:** Low-risk changes with clear signal (fixing an obvious bug, adding a guardrail). Cost of false positive is low.
- **Offline + canary:** Moderate-risk changes (prompt tuning, retrieval optimization). Canary catches unexpected issues before full rollout.
- **Offline + A/B test:** High-risk changes (model upgrade, major architecture change). Must measure user impact, not just metrics.
- **Always:** Validate offline-to-online correlation periodically (monthly or after major changes). If correlation breaks, revert to A/B-test-first policy.

**The trade-off:** A/B tests are slow (days/weeks) but give ground truth. Offline evals are fast but can be gamed. Use both.

### Q4: "What's Your Approach to Golden Dataset Curation?"

**Strong Process:**
1. Start small: 10–20 representative examples covering main use cases
2. Add progressively: As system improves, add new failure modes from production
3. Keep it representative: Golden dataset should match production distribution, with edge cases as the exception, not the rule
4. Separate teams: Eval team creates golden dataset independently; optimization team doesn't see it until after changes are made
5. Version and rotate: Golden dataset v1.0 → v1.1 (add 10 production examples) → v2.0 (major refresh). Different teams use different versions to prevent overfitting.
6. Track provenance: Every example should record: source (user traffic? edge case? synthetic?), ground truth label, evaluator initials, date. For compliance and debugging.

### Q5: "RAGAS vs. LangSmith vs. Braintrust: Which Should We Choose?"

**Framework for Decision:**
- If you need a focused evaluation library and have engineering resources to build the rest: **RAGAS**
- If your team is LangChain-heavy and wants integrated tracing + eval: **LangSmith**
- If non-engineers (PMs) need to review and approve evals, and you want full pipeline visibility: **Braintrust**
- If you need custom rubrics and LLM-as-judge flexibility: **DeepEval**

**Real Answer:** "It depends on your bottleneck. If metrics are the bottleneck, start with RAGAS. If data or organization is the bottleneck—PMs and engineers can't align on what 'good' looks like—invest in Braintrust's UI and experiment comparison features. If tooling costs matter, RAGAS. If speed to production matters, LangSmith."

### Q6: "How Do You Prevent Evaluation Metric Gaming?"

**Multi-Layer Defense:**
1. Separate teams: eval team ≠ optimization team
2. Version golden datasets: rotate versions to prevent overfitting to specific examples
3. Measure correlation: validate that offline metrics predict A/B test outcomes
4. Continuous drift detection: monitor if eval metrics improve while user satisfaction stagnates
5. Code-based guardrails: don't rely on prompt-based guardrails alone; code-based guards are harder to accidentally bypass
6. Regular adversarial review: ask external team to attack the eval; if they find exploits, redesign

**The mindset:** Treat evaluation like security. Assume someone will try to game it. Design for that reality.

---

## 10. Production RAG in 2025: Real-World Context

### Key Trend: Evaluation as First-Class Infrastructure

Organizations shipping production RAG in 2025 treat evaluation not as a testing afterthought but as core infrastructure:

1. **CI/CD Integration:** Evaluation gates block regressions before code lands. This is standard, not aspirational.
2. **Shadow Deployment First:** Before A/B testing, teams validate offline-to-online correlation in shadow mode. This catches systemic issues early.
3. **Multi-Level Governance:** ISO 42001 (AI governance standard) requires audit trails: who labeled what data? Which eval criteria were used? Why did we ship? Frameworks like Braintrust embed this; custom stacks need to add it.
4. **Guardrails in Code:** Prompt-based guardrails are insufficient. Production systems use code-based interceptors (e.g., "if retrieval returned zero results, return explicit error, not hallucination").

### The Signal Hierarchy (What Matters for Promotion)

From research on 1,200 production LLM deployments (ZenML 2025):
- Offline evals have value for velocity; they're necessary but not sufficient
- Shadow mode (agent predicts, judge compares, zero live risk) is the bridge between offline and online
- A/B testing on business metrics (task completion, retention) is the ground truth for ship decisions
- Real-world factors (cost, latency, abuse resistance) often matter more than theoretical accuracy

**TL;DR:** Offline evals are for development; online metrics are for business decisions.

---

## 11. Resources & Further Reading

**Official Documentation:**
- [RAGAS Metrics Documentation](https://docs.ragas.io/en/stable/concepts/metrics/) — Authoritative source on Context Precision, Context Recall, Faithfulness
- [LangChain LangSmith Evaluation](https://docs.langchain.com/langsmith/evaluation-concepts) — Evaluation concepts in LangSmith context
- [Braintrust RAG Evaluation Guide](https://www.braintrust.dev/articles/rag-evaluation-metrics) — Full evaluation workflow with CI/CD integration

**Comprehensive Guides:**
- [Getmaxim: Complete Guide to RAG Evaluation 2025](https://www.getmaxim.ai/articles/complete-guide-to-rag-evaluation-metrics-methods-and-best-practices-for-2025/) — Best practices, metrics, methods
- [Evidently AI: Complete RAG Evaluation Guide](https://www.evidentlyai.com/llm-guide/rag-evaluation) — Metrics, testing, best practices
- [Patronus AI: RAG Evaluation Metrics](https://www.patronus.ai/llm-testing/rag-evaluation-metrics) — Production metrics and monitoring

**Frameworks & Tools:**
- [Braintrust: Best RAG Evaluation Tools 2025](https://www.braintrust.dev/articles/best-rag-evaluation-tools) — Comparison of RAGAS, LangSmith, DeepEval, Braintrust
- [LangWatch: LLM Evaluation & Monitoring Comparison 2025](https://langwatch.ai/blog/langwatch-vs-langsmith-vs-braintrust-vs-langfuse-choosing-the-best-llm-evaluation-monitoring-tool-in-2025) — Detailed tool comparison

**Interview & System Design:**
- [Promptlayer: PM's Guide to LLM Evaluation Frameworks](https://medium.com/@michael.sean.powers/a-product-managers-guide-to-building-llm-evaluation-frameworks-2a4a15d8c63d) — PM-focused perspective
- [DataCamp: Top 36 LLM Interview Questions 2026](https://www.datacamp.com/blog/llm-interview-questions) — Common interview topics
- [Promptlayer: Agentic System Design Interview](https://blog.promptlayer.com/the-agentic-system-design-interview-how-to-evaluate-ai-engineers/) — What interviewers look for

**Production Patterns:**
- [ZenML: What 1,200 Production Deployments Reveal (2025)](https://www.zenml.io/blog/what-1200-production-deployments-reveal-about-llmops-in-2025) — Real-world LLMOps trends
- [Dextralabs: Production RAG in 2025](https://dextralabs.com/blog/production-rag-in-2025-evaluation-cicd-observability/) — Evaluation suites, CI/CD, observability

**Golden Dataset Guidance:**
- [Microsoft PromptFlow: Golden Dataset Creation Guidance](https://github.com/microsoft/promptflow-resource-hub/blob/main/sample_gallery/golden_dataset/copilot-golden-dataset-creation-guidance.md) — Step-by-step dataset curation
- [Getmaxim: Building a Golden Dataset for AI Evaluation](https://www.getmaxim.ai/articles/building-a-golden-dataset-for-ai-evaluation-a-step-by-step-guide/) — Practical guidance on dataset creation

**Gotchas & Research:**
- [ArXiv: Insider Knowledge in RAG Evaluation (2025)](https://www.arxiv.org/pdf/2601.13227) — Label leakage and gaming RAG evaluation systems
- [Milestone: Online vs. Offline LLM Evaluation](https://mstone.ai/question/difference-between-online-and-offline-llm-evaluation/) — Definitions and trade-offs

---

## Summary: Interview Playbook

### Before the Interview
1. **Prep a real story:** Take a production eval/RAG project you led or contributed to. Walk through: problem → diagnosis → solution → impact → reflection on trade-offs. This beats generic knowledge every time.
2. **Know your SLOs:** Have specific numbers ready. "We target 0.85 faithfulness, <300ms latency, <$0.05 per query." Vagueness signals shallow thinking.
3. **Understand the framework:** RAGAS is industry standard. Know the 4 core metrics: context precision, context recall, faithfulness, answer relevance. Know what each measures and how to improve it.
4. **Be ready for gotchas:** Label leakage, offline-online gap, distribution shift. Interviewers test whether you've hit real problems.
5. **Separate PM from Engineering:** PMs define SLOs and business metrics; engineers implement. Know which side you're on and be clear about ownership.

### During the Interview
1. **Define terms upfront:** "When I say 'faithfulness,' I mean the degree to which the generated answer is grounded in the retrieved context, measured by LLM-as-judge."
2. **Use concrete examples:** "In our RAG system, context precision dropped from 0.82 to 0.71 after we updated the embeddings model. That told us the problem was retrieval ranking, not generation, so we focused optimization there."
3. **Show the tension:** "We could ship faster with offline evals alone, but we'd risk user-facing regressions. So we shadow-deploy first. It's slower, but we catch issues before users see them."
4. **Quantify the impact:** "Adding production failure cases to the golden dataset took 10 hours per week. It prevented 2 user incidents in 3 months. ROI was positive by month 2."
5. **Close with humility:** "What I've learned is that evaluation is never perfect. We do the best we can with offline evals, validate with A/B tests, and iterate continuously. The system is only as good as your ability to detect and fix regressions."

### Red Flags to Avoid
- Speaking vaguely about "metrics" or "evaluation" without specifics
- Claiming offline evals are sufficient for production
- No awareness of distribution shift or label leakage
- Separating "PM metrics" from "engineering concerns" (false dichotomy; they're interconnected)
- Recommending a tool before understanding the bottleneck (RAGAS isn't always the right choice)

---

**Last updated:** 2026-03-26
**Retrieval methods:** WebSearch (primary); official documentation (RAGAS, LangChain, Braintrust)
**Confidence level:** High (sourced from 2025–2026 official docs, industry reports, and peer-reviewed research)
