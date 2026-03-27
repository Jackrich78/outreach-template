# AI Evaluation Frameworks: Quick Reference for Interviews

**Use this before interviews at Anthropic, Cohere, Glean, or similar AI-native companies.**

---

## The Core Story (2 min)

You led or contributed to a production RAG system. Problem: offline metrics looked good (92% faithfulness), but users complained about hallucinations. Root cause: golden dataset wasn't representative of production distribution (20% of real queries were out of domain). Solution: shadow-deployed to measure offline-to-online correlation, iterated on golden dataset with real production failures, separated eval team from optimization team. Impact: correlation improved from 0.6 → 0.82 within a month. Trade-off: slower iteration cycles, but eliminated user-facing quality regressions.

**Deliver this in 90 seconds if asked "Tell me about a time you designed an evaluation system."**

---

## The 4 Core Metrics (RAGAS)

| Metric | Measures | Gotcha |
|--------|----------|--------|
| **Context Precision** | Retriever ranking (relevant chunks ranked higher?) | Low = bad vector DB or embedding model |
| **Context Recall** | Retriever completeness (found all relevant info?) | Low = missing documents or poor chunking |
| **Faithfulness** | Generation grounding (is answer true to context? No hallucinations?) | Low = LLM ignoring retrieved context |
| **Answer Relevance** | Does answer address the query? | Low = wrong retrieval or bad generation |

**Quick diagnostic:** Low precision/recall? Retrieval problem. Low faithfulness? Generation problem.

---

## The 3 Layers of Evaluation

```
OFFLINE (Pre-Deploy)           ONLINE (Post-Deploy)           CONTINUOUS (Production)
├─ Golden dataset               ├─ Shadow mode                  ├─ Real-time monitoring
├─ RAGAS metrics                ├─ A/B testing                  ├─ Drift detection
├─ CI/CD gates                  ├─ Business metrics             ├─ User feedback
└─ Regression detection         └─ Offline-online correlation   └─ Cost/latency alerts
```

**Key principle:** Offline is for development speed. Online is for user truth. Never ship based on offline alone.

---

## PM vs Engineer Split

| PM Owns | Engineer Owns |
|---------|---------------|
| SLOs (0.85 faithfulness, <300ms latency) | Metric implementation |
| Business metrics (task completion, retention) | Judge LLM choice & tuning |
| Golden dataset distribution (matches users?) | Retrieval optimization |
| Data strategy & labeling quality | Prompt engineering |
| Human-in-the-loop decisions | CI/CD integration |
| Ship/no-ship decisions based on A/B tests | Production monitoring |

**Red flag:** If PM doesn't set SLOs, no one knows what "done" means.

---

## Tool Decision Tree

```
Need metrics fast, small team?
└─ RAGAS (free, 30 min setup)

Already using LangChain?
└─ LangSmith (integrated tracing + eval)

Non-engineers need to review evals?
└─ Braintrust (UI, experiment comparison, CI gates)

Need custom rubrics?
└─ DeepEval (flexible LLM-as-judge)
```

**Honest answer:** "Depends on your bottleneck. If metrics are the blocker, RAGAS. If org alignment is the blocker, Braintrust."

---

## Gotchas (What Interviewers Test)

### 1. Label Leakage
**Problem:** Eval prompts leaked; team games the metric.
**Defense:** Separate eval and optimization teams. Rotate golden datasets. Validate offline-to-online correlation.

### 2. Offline-Online Gap
**Problem:** 90% offline faithfulness, users see hallucinations.
**Diagnosis:** Distribution shift (production queries outside golden dataset domain), judge LLM overconfidence on novel inputs.
**Fix:** Shadow eval on production; add production failures to golden dataset.

### 3. Distribution Shift
**Problem:** Golden dataset from 6 months ago; user queries evolved.
**Defense:** Monitor production query distribution. Add real failure cases weekly. Rotate eval sets monthly.

### 4. Metric Explosion
**Problem:** 50 metrics tracked; no clear signal.
**Fix:** 2 categories: actionable (tie to user outcomes) and diagnostic. Fail builds on actionable; inform engineers with diagnostic.

### 5. Human Annotation Bias
**Problem:** Showing crowdworkers LLM suggestions changes their labels.
**Defense:** Hand-label ground truth independently. Separate annotation and eval teams.

---

## The Interview Flow (What to Say)

**Q: How would you design an eval framework from scratch?**
1. Define success in user terms (task completion, cost)
2. Map to metrics (completion depends on retrieval? Measure recall)
3. Build offline: golden dataset + RAGAS + CI gates
4. Validate online: shadow mode → A/B test → correlation
5. Close loop: feed production failures back to golden dataset

**Q: Your offline evals say good, users say bad. What went wrong?**
→ Run shadow eval on production traffic. Compare distributions. Look for out-of-domain queries. Retune judge on new distribution.

**Q: When do you ship with offline evals alone?**
→ Low-risk changes (guardrails, obvious bug fixes). Moderate risk? Add canary. High risk (model change)? A/B test. Always validate offline-to-online correlation.

**Q: Golden dataset strategy?**
→ Start small (10-20 examples). Evolve with production failures. Keep separate from optimization team. Version and rotate. Track provenance for compliance.

**Q: RAGAS vs LangSmith vs Braintrust?**
→ RAGAS for speed/cost. LangSmith if LangChain-heavy. Braintrust if PMs need to review and approve. "Depends on your bottleneck."

---

## Numbers to Have Ready

- **Golden dataset size:** 10-20 to start, 100-200+ for production
- **Faithfulness SLO:** 0.85-0.90 (depends on use case)
- **Context recall SLO:** 0.80+ (missing 20% is too much)
- **Latency SLO:** <300ms is common for conversational, <100ms for real-time
- **Cost SLO:** <$0.05 per query (varies)
- **A/B test duration:** 7 days minimum to control for variance
- **Offline-online correlation target:** R² > 0.75 before shipping
- **Labeling overhead:** ~10 hours/week to maintain golden dataset with production failures

---

## Red Flags to Avoid

- "We ship based on offline metrics" (missing A/B validation)
- "Our golden dataset is comprehensive" (missing distribution shift monitoring)
- "We use LLM-as-judge, so it's fair" (judge has its own biases)
- "Evals are just for engineers" (PMs own SLOs and business metrics)
- "We measure 50+ metrics" (no prioritization)
- "Guardrails in our prompts prevent hallucinations" (code-based guards are more reliable)

---

## Phrases That Impress

- "We validate offline-to-online correlation before relying on offline metrics"
- "We separate the eval team from the optimization team to prevent label leakage"
- "Faithfulness and context recall have different root causes; we diagnose before optimizing"
- "Our golden dataset evolves with production; we add real failure cases weekly"
- "We don't maximize a metric; we optimize for the SLO (0.85 faithfulness AND <300ms latency AND <$0.05 cost)"
- "A/B testing is our ground truth; offline evals are necessary but not sufficient"
- "We measured the offline-to-online correlation; if it breaks, we revert to A/B-test-first policy"

---

## Pre-Interview Checklist

- [ ] Practice your real story (90 seconds, problem → solution → impact → trade-off)
- [ ] Know the 4 RAGAS metrics cold
- [ ] Have 3 specific numbers ready (SLOs, dataset size, correlation target)
- [ ] Prep for one gotcha (label leakage, offline-online gap, distribution shift)
- [ ] Clarify PM vs engineer ownership in your story
- [ ] Practice saying "it depends" + your decision framework (for tool questions)
- [ ] Mention A/B testing as ground truth for ship decisions
- [ ] Show awareness of trade-offs (speed vs. quality, cost vs. accuracy)

---

**Last updated:** 2026-03-26
**For:** Senior PM / Technical Lead interviews at AI-native companies
