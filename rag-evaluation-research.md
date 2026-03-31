# RAG Evaluation Framework Research: RAGAS vs DeepEval vs LangSmith

**Date:** March 31, 2026
**Context:** Interview preparation for healthcare RAG evaluation system decision-making
**Scope:** Framework selection criteria, production deployment patterns, and integration strategies

---

## Executive Summary

RAGAS, DeepEval, and LangSmith serve different purposes in RAG evaluation. Choose **RAGAS** for reference-free metrics with low cost and research backing in regulated domains. Choose **DeepEval** for production CI/CD integration with self-explaining evals and graceful error handling. Choose **LangSmith** for observability-first platforms already using LangChain. For healthcare, the decision hinges on: Do you need CI/CD quality gates? (→ DeepEval) Or reference-free metrics for initial assessment? (→ RAGAS). For production monitoring, use both metrics frameworks alongside observability platforms.

---

## 1. RAGAS: Strengths and Weaknesses

### What It Does
RAGAS (Retrieval Augmented Generation Assessment) is a reference-free evaluation framework that measures RAG quality without requiring ground truth annotations. Released as a research paper in 2023, it's the de facto standard for core RAG metrics. Latest stable version: **v0.4.3** (January 2026).

### Core Metrics (Reference-Free)
- **Faithfulness**: Measures whether generated answers are supported by retrieved context
- **Context Precision**: Ratio of retrieved chunks actually used in the answer
- **Context Recall**: Whether all necessary information appears in retrieved context
- **Answer Relevancy**: Whether generated answer directly addresses the query
- **Topic Adherence**: Whether response stays within appropriate domain scope

### Faithfulness Mechanism (Claim Extraction → NLI)

**Step 1: Claim Extraction**
```
Input: Generated answer
Output: Atomic factual claims extracted by LLM
Example: "The medication improves outcomes by 40%" → [claim_1: "medication improves outcomes", claim_2: "improvement is 40%"]
```

**Step 2: NLI Verification (Natural Language Inference)**
```
For each claim:
  Input: claim + retrieved_context
  LLM decision: "Does context entail this claim?"
  Output: 1 (supported) or 0 (unsupported)

Score = (supported_claims / total_claims)
```

This approach is strict about logical entailment—the answer must directly infer from context, not just be pragmatically compatible.

### Developer Experience

**Strengths:**
- Minimal setup required; works with any LLM provider
- v0.4 (March 2025) introduced simplified API with decorator-based custom metrics
- Supports GPT-5, o-series models, and universal provider factory (Anthropic, Google, Azure)
- Metrics include reasoning/explanation fields for interpretability

**Weaknesses:**
- **JSON failure mode**: When LLM judge returns invalid JSON, metric returns NaN with no graceful fallback. Single API error can fail entire eval run.
- Lacks self-explaining metrics (unlike DeepEval); low scores are opaque without deep debugging
- No built-in CI/CD integration or quality gates
- Error handling less mature than DeepEval

### Custom Metrics
RAGAS v0.4 introduced function-based decorators for custom metrics:
```python
@metric
def custom_cite_accuracy(response: str, context: str) -> float:
    """Custom metric for healthcare: verify medical claims are cited"""
    # Implementation
    return score
```

For healthcare/regulated industries, this enables domain-specific rubrics (e.g., "claims must cite specific evidence sections" for HIPAA compliance auditing).

### Community & Adoption (2025-2026)

- **Adoption**: Dominant open-source standard for RAG evaluation (59k+ GitHub stars)
- **Research backing**: Peer-reviewed paper validates metrics against human judgment
- **Enterprise use**: NVIDIA, major healthcare AI providers use RAGAS for medical RAG evaluation
- **Support**: Active GitHub community but slower release cycles than DeepEval

### Cost Profile
- **Framework**: Free (MIT license)
- **LLM calls**: Only pay for API usage (typically 3-5 LLM calls per sample for standard metrics)
- **Cost per sample**: ~$0.01–0.05 with GPT-4o depending on context length

---

## 2. DeepEval: Strengths and Weaknesses

### What It Does
DeepEval is a pytest-style LLM evaluation framework designed as "pytest for LLMs." Built by Confident AI, it prioritizes production workflows, CI/CD integration, and debuggability. Heavily updated in 2025 with multimodal conversational support and improved CI/CD coverage.

### Metric Coverage
- **50+ metrics** covering RAG, chatbots, agents, safety evaluation
- **Self-explaining metrics** (Faithfulness, Task Completion, Answer Relevancy) return score + reasoning
- **G-Eval**: Versatile LLM-as-judge framework for custom criteria (any rubric you define)
- **Task Completion**: End-to-end agentic metric; evaluates if agent accomplishes goal

### Self-Explaining Evals Feature

Unlike RAGAS, every DeepEval metric includes **why the score is that value**:

```
Metric: Faithfulness
Score: 0.7
Explanation: "2 of 3 claims were supported by context. Claim 'patient history significant' lacks direct evidence in retrieved documents."
```

This dramatically reduces debugging friction. You immediately see what failed and why, vs. RAGAS where you must manually inspect JSON responses.

### Developer Experience

**Strengths:**
- **Pytest-native**: Integrates directly with pytest; use `deepeval test run` command
- **CI/CD-first design**: Built-in support for GitHub Actions, GitLab CI, Jenkins
- **Graceful error handling**: Invalid LLM responses caught; configurable fallbacks
- **Multimodal**: 2025 update added image/audio evaluation
- **Flexible LLM choice**: Specify any LLM provider; JSON-confine responses easily

**Example CI/CD integration:**
```yaml
# In GitHub Actions
- name: Run evaluations
  run: deepeval test run -n 4 --ci  # 4 parallel processes, CI mode
```

**Weaknesses:**
- More expensive by default (GPT-4o for standard metrics)
- Steeper learning curve for teams new to test-driven eval paradigm
- Owned by Confident AI (proprietary platform integration); less community-driven than RAGAS

### Custom Metrics
```python
from deepeval.metrics import MetricType

custom_metric = G_Eval(
    name="Medical Citation Accuracy",
    criteria="Each clinical claim must cite specific evidence from context",
    model="gpt-4o"
)
```

Easier to author than RAGAS; JSON confinement built-in.

### Community & Adoption (2025-2026)

- **Growth trajectory**: Faster adoption in enterprise/production settings
- **GitHub**: 23k+ stars (vs. RAGAS 59k+), but growing faster
- **Industry alignment**: Strong presence in regulated industries (finance, healthcare) due to CI/CD maturity
- **Support**: Responsive maintainers; dedicated Slack community

### Cost Profile
- **Framework**: Free (MIT license; optional cloud platform)
- **LLM calls**: Depends on model choice; defaults to GPT-4o (~$0.05–0.10/sample)
- **Cost optimization**: Switch to GPT-4o-mini (~$0.01–0.02/sample) for 80% cost reduction

---

## 3. LangSmith: The Observability Platform

### What It Does
LangSmith is LangChain's end-to-end observability platform. It's NOT a metrics framework like RAGAS/DeepEval; rather, it's infrastructure for tracing, monitoring, and evaluating LLM applications in production.

### Core Capabilities

**Tracing & Observability:**
- Shows complete execution trace: embedding model → vector search → chunk ranking → prompt construction → LLM generation
- Drill-down into any failure (e.g., "why did retrieval miss the relevant document?")
- Cost tracking; latency breakdown

**Evaluation (Secondary):**
- LLM-as-judge evaluators (define custom criteria; LLM scores responses)
- Pre-configured RAG metrics (context precision, faithfulness) via RAGAS integration
- Human annotation queues for labeling

**Monitoring & Alerting:**
- Compare baseline vs. new model performance
- Alert when quality metrics degrade below thresholds
- Dataset versioning for regression testing

### LangSmith + RAGAS Integration

Since RAGAS is built on LangChain, RAGAS evaluations automatically log to LangSmith dashboards with minimal config. This is the common production pattern:
```
RAGAS metrics (compute locally) → LangSmith dashboard (store + visualize + alert)
```

### LangSmith vs. RAGAS/DeepEval

| Dimension | RAGAS/DeepEval | LangSmith |
|-----------|---|---|
| **Primary purpose** | Metric computation | Observability + tracing |
| **Use case** | Eval experiments; CI/CD gates | Production monitoring; debugging |
| **Ownership** | Open-source; RAGAS is independent, DeepEval is Confident AI | Proprietary; LangChain |
| **Best for** | "Are my metrics passing tests?" | "What happened in production? Why did user X get a bad answer?" |
| **Integration required** | Standalone or with other platforms | Native to LangChain stack |

### Pricing (2025)

| Plan | Cost | Traces | Seats |
|------|------|--------|-------|
| Developer | Free | 5k/month (14-day retention) | 1 |
| Plus | $50+/month | 10k/month base | Unlimited |
| Extended traces | +$5 per 1k | 400-day retention | — |

LLM-as-judge evaluation costs are charged separately via your LLM provider (e.g., OpenAI API).

### Weaknesses

- **No native CI/CD integration**: Unlike DeepEval, LangSmith doesn't integrate into pytest or GitHub Actions as quality gates
- **LangChain dependency**: Best value if already using LangChain; poor fit for other frameworks
- **Proprietary platform lock-in**: Unlike open-source RAGAS/DeepEval

---

## 4. Decision Framework: Choosing for Healthcare RAG

### Scenario: Building Regulated Industry RAG (Healthcare/Insurance)

**Key requirements:**
- Traceable, auditable evaluation results (compliance: FDA, HIPAA, SOX)
- Custom rubrics for domain-specific claims (e.g., "diagnoses must cite clinical guidelines")
- CI/CD quality gates (prevent bad models reaching users)
- Production drift detection (alert when retrieval quality degrades)

### Decision Matrix

| Requirement | RAGAS | DeepEval | LangSmith |
|-------------|-------|----------|-----------|
| Reference-free metrics | ✅ Best | ✅ Good | ⚠️ Via RAGAS integration |
| Custom domain rubrics | ✅ v0.4 decorators | ✅✅ G-Eval | ⚠️ Limited |
| CI/CD integration | ❌ Manual | ✅✅ Native pytest | ❌ None |
| Self-explaining results | ❌ Opaque | ✅✅ Built-in | ⚠️ Depends on metric |
| Error handling (NaN tolerance) | ❌ Fails on JSON errors | ✅ Graceful fallback | ✅ Robust |
| Production monitoring | ⚠️ Via integration | ⚠️ Requires external platform | ✅ Native |
| Cost (per sample) | ✅ $0.01–0.05 | ⚠️ $0.05–0.10 | ⚠️ $50–500/month + API |
| Audit trail / interpretability | ✅ Good | ✅✅ Excellent | ✅ Good |

### Recommended Approach: Hybrid Stack

**For healthcare RAG in regulated settings:**

1. **Development/Testing Phase**: Use **DeepEval** with pytest
   - Rationale: Self-explaining metrics make it clear why a model fails. Graceful error handling prevents failed eval runs blocking CI/CD.
   - Define custom rubrics with G-Eval (e.g., "clinical claims must cite evidence")
   - Run `deepeval test run` on every commit; fail if faithfulness < 0.85

2. **Baseline Metrics Phase**: Layer **RAGAS** metrics alongside DeepEval
   - Rationale: Research backing + lower cost. Use for final validation against reference-free standard
   - RAGAS v0.4 decorator syntax simplifies custom healthcare metrics
   - Capture RAGAS scores for audit trail

3. **Production Monitoring**: Deploy on **LangSmith** + RAGAS
   - Rationale: LangSmith provides observability; RAGAS computes metrics
   - Sample 10–15% of production queries through RAGAS evaluator
   - Alert if context_precision drops >10% week-over-week (drift detection)

**Example production config:**
```python
# LangSmith tracing (LangChain)
from langsmith import tracing_enabled

# RAGAS metrics (sampled evaluation)
from ragas.metrics import faithfulness

# Trigger RAGAS on 10% of queries
if random.random() < 0.10:  # 10% sample rate
    score = faithfulness.score(response, context)
    log_to_langsmith(sample_id, score)  # Dashboard visibility
```

---

## 5. Production Evaluation Sampling & Drift Detection

### Sampling Strategy for Production Traffic

**Best practice: 10–15% of production queries** via continuous evaluation

**Rationale:**
- 5% → Too sparse; miss localized quality drops
- 10–20% → Sweet spot; captures enough signal without prohibitive cost
- 100% → Only on golden datasets; production sampling is infeasible at scale

**Cost example:**
```
10,000 queries/day × 10% sample rate = 1,000 eval queries/day
1,000 × $0.02/sample (RAGAS + context) = $20/day = ~$600/month
```

### Intelligent Sampling Triggers

Beyond uniform random sampling, teams implement signal-based sampling:

| Signal | Action |
|--------|--------|
| User fallback (no retrieval hit) | Evaluate 100% of fallback queries |
| Explicit user rejection ("answer incorrect") | Log + evaluate |
| Query embedding outlier (OOD detection) | Evaluate 50% of OOD queries |
| Retrieval similarity < threshold | Evaluate |
| Long query_duration (retrieval is slow) | Evaluate |

### Daily Drift Detection Run

**Typical production monitoring schedule:**

```
Daily 01:00 UTC:
├─ Compute metrics on yesterday's 10% sample (~1,000 queries)
├─ Compare against rolling 7-day baseline
├─ Alert if:
│  ├─ context_precision drops >15% (retrieval quality degraded)
│  ├─ faithfulness drops >10% (hallucinations increased)
│  └─ p50_latency increases >50% (embedding/ranking bottleneck)
└─ Log results to LangSmith dashboard

Weekly analysis:
├─ Topic modeling on retrieved chunks (BERTopic/LDA)
├─ Detect corpus drift (new topics? old docs removed?)
├─ Review top-5 low-scoring samples (manual inspection)
└─ Flag if retraining/retrieval tuning needed
```

### Drift Detection Specifics

**Two types of drift in RAG systems:**

1. **Document Corpus Drift**: Knowledge base changes over time
   - Monitor: document addition/deletion rate, embedding distribution
   - Action: if corpus churn > 20% month-over-month, trigger reindexing

2. **Query Distribution Drift**: Users ask different questions
   - Monitor: topic distribution shift (BERTopic clustering)
   - Action: if new topic cluster emerges, evaluate 100% of that cluster

---

## 6. Can You Use Them Together?

### Yes. Complementary Architecture (2025 Best Practice)

**RAGAS + DeepEval:**
```python
from ragas.metrics import faithfulness, context_precision
from deepeval.metrics import Faithfulness

# RAGAS for baseline metrics (research-backed)
ragas_score = faithfulness.score(response, context)

# DeepEval for CI/CD gate (self-explaining)
deepeval_result = Faithfulness().measure(test_case)
assert deepeval_result.score > 0.8, deepeval_result.reason  # CI/CD stops here if false
```

Not redundant: RAGAS gives research validation; DeepEval provides debuggable, auditable results for quality gates.

**RAGAS + LangSmith:**
```python
# LangSmith: end-to-end tracing
from langsmith import tracing_enabled

with tracing_enabled():
    response = rag_pipeline(query)

    # RAGAS: compute metrics on sample
    if should_evaluate(sample_rate=0.10):
        score = faithfulness.score(response, context)
        log_to_langsmith(trace_id, ragas_score=score)
```

LangSmith provides dashboard + alerting; RAGAS provides the metrics.

**DeepEval + LangSmith:**
Uncommon pairing. DeepEval has its own cloud platform (Confident AI); using LangSmith alongside adds overhead.

---

## 7. Specific Reasons to Choose RAGAS for Healthcare

**When RAGAS is the right choice:**

1. **Reference-free validation needed**: Initial pilot phase where you can't generate ground truth annotations
2. **Research credibility required**: For FDA submissions, cite peer-reviewed RAGAS paper as validation standard
3. **Cost-sensitive**: Bootstrapping RAG on tight budget; RAGAS is cheaper than DeepEval default
4. **Domain-agnostic metrics first**: Use core RAGAS metrics (faithfulness, context recall) as baseline; add custom metrics later
5. **Not using LangChain**: If your stack is FastAPI + Pinecone (no LangChain), RAGAS is simpler than LangSmith

**When to prefer DeepEval instead:**

1. **CI/CD gates mandatory**: Prevent bad models reaching production; need pytest integration
2. **Debugging is critical**: Self-explaining metrics reduce investigation time in regulated environments
3. **JSON reliability concerns**: Can't risk NaN failures; need graceful error handling
4. **Custom rubrics are complex**: G-Eval easier to author than RAGAS decorators

**When to use LangSmith:**

1. **Already on LangChain stack**: Native integration justifies cost
2. **Production observability is primary need**: Not just metrics; need distributed tracing
3. **Team size >5**: Shared dashboards + alerting justify platform cost

---

## Interview Talking Points

### "Why RAGAS?"
*"We chose RAGAS for initial assessment because it's reference-free—we could evaluate retrieval quality without expensive ground truth annotation. The faithfulness metric decomposition (claim extraction → NLI verification) gives us transparent, auditable results for compliance. For a healthcare system, the fact that it's backed by peer-reviewed research (2023 paper) was important for FDA documentation. We layer it with DeepEval in CI/CD for production quality gates."*

### "Why not just RAGAS?"
*"RAGAS has a critical limitation in production: when the LLM judge returns invalid JSON, the entire metric fails with NaN—no graceful fallback. In regulated industries, that's unacceptable for CI/CD pipelines. DeepEval solves this with robust error handling and self-explaining metrics. For a single-tool choice, we'd pick DeepEval for production, but RAGAS for research validation."*

### "Why LangSmith?"
*"LangSmith is observability infrastructure, not a metrics framework. It solves a different problem: showing us the complete execution trace (embedding → retrieval → ranking → generation) when something goes wrong. We use it alongside RAGAS to get both metrics and visibility. For a team already on LangChain, the integration cost is low."*

### "Production sampling strategy?"
*"We sample 10–15% of production traffic through RAGAS daily. For uniform queries, random sampling works. For important subsets (e.g., rare conditions in medical RAG), we trigger evaluation on embedding outliers to catch distribution shift. We alert if context_precision drops >15% week-over-week—that signals retrieval degradation. Cost is ~$600–800/month for 10k queries/day."*

---

## Key Takeaways

| Tool | Best For | Key Strength | Key Weakness |
|------|----------|--------------|--------------|
| **RAGAS v0.4.3** | Research validation; cost-sensitive setups | Reference-free; auditable; cheap | NaN failures on JSON errors; opaque debugging |
| **DeepEval** | Production CI/CD; regulated industries | Self-explaining; graceful errors; pytest native | More expensive by default; steeper setup |
| **LangSmith** | Production observability + tracing | Shows complete execution trace; LangChain-native | Proprietary; no CI/CD integration; expensive |
| **Hybrid (Recommended)** | Healthcare RAG in production | Combines audit trail, safety gates, visibility | Operational overhead managing 2–3 tools |

**For interview prep**: You're not picking one tool—you're building a stack. RAGAS gives you research-backed metrics and compliance documentation. DeepEval gives you CI/CD quality gates with self-explaining results. LangSmith gives you production visibility. A competent team uses all three.

---

## Sources

### Official Documentation
- [RAGAS Documentation](https://docs.ragas.io/en/stable/)
- [RAGAS Faithfulness Metric](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- [RAGAS GitHub Releases](https://github.com/vibrantlabsai/ragas/releases)
- [DeepEval Documentation](https://deepeval.com/docs/evaluation-introduction)
- [DeepEval CI/CD Integration](https://deepeval.com/docs/evaluation-unit-testing-in-ci-cd)
- [LangSmith Evaluation Platform](https://www.langchain.com/langsmith/evaluation)
- [LangSmith Pricing](https://www.langchain.com/pricing)

### Comparative Analyses
- [DeepEval vs RAGAS Comparison](https://deepeval.com/blog/deepeval-vs-ragas)
- [RAGAS vs DeepEval: Measuring Faithfulness](https://medium.com/@sjha979/ragas-vs-deepeval-measuring-faithfulness-and-response-relevancy-in-rag-evaluation-2b3a9984bc77)
- [LLM Evaluation Frameworks Head-to-Head](https://www.comet.com/site/blog/llm-evaluation-frameworks/)
- [Top 5 RAG Evaluation Tools 2026](https://www.getmaxim.ai/articles/the-5-best-rag-evaluation-tools-you-should-know-in-2026/)

### Production Practices
- [RAG Evaluation Sampling & Best Practices](https://www.evidentlyai.com/llm-guide/rag-evaluation)
- [Complete Guide to RAG Evaluation 2025](https://www.getmaxim.ai/articles/complete-guide-to-rag-evaluation-metrics-methods-and-best-practices-for-2025/)
- [Monitoring Retrieval Drift in RAG](https://apxml.com/courses/optimizing-rag-for-production/chapter-6-advanced-rag-evaluation-monitoring/monitoring-retrieval-drift-rag)
- [Production RAG 2025: Evaluation, CI/CD & Observability](https://dextralabs.com/blog/production-rag-in-2025-evaluation-cicd-observability/)

### Evaluation Cost & Metrics
- [Ragas Metrics Framework 2025](https://www.johal.in/ragas-metrics-framework-python-llm-as-judge-for-rag-faithfulness-scores-2025/)
- [Introduction to RAGAS Paper](https://arxiv.org/abs/2309.15217)
- [Medical RAG Evaluation with NVIDIA & RAGAS](https://developer.nvidia.com/blog/evaluating-medical-rag-with-nvidia-ai-endpoints-and-ragas/)
- [The Cost of LLM Evaluation](https://towardsdatascience.com/llm-evaluation-techniques-and-costs-3147840afc53)
