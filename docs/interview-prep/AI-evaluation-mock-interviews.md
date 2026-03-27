# AI Evaluation Frameworks: Mock Interview Questions & Model Answers

**For:** Senior PM / Technical Lead roles at Anthropic, Cohere, Glean, etc.
**Format:** 6 full mock interviews with expected follow-ups and how to handle curveballs

---

## Mock Interview 1: "Design an RAG Evaluation System from Scratch"

### Setup
"Imagine you're hired as Senior PM at a startup building a RAG-powered customer support bot. We have ~500 customer support queries in production. You need to design an evaluation framework. Walk us through your approach."

### Model Answer (Structure: 4 min)

**1. Define Success (30 seconds)**
"I'd start with the user: what does success look like for customer support? I'd define it in business terms: (a) customers find answers without escalating to a human, (b) customers trust the answers (low hallucination rate), (c) support team can operate at low cost.

This maps to three metrics:
- Task completion: customer gets answer to their question
- Hallucination rate: customer sees false information
- Cost per query: operating cost"

**2. Map to Technical Metrics (45 seconds)**
"Now I map business metrics to evaluation metrics:
- Task completion depends on retrieval (finding relevant docs) and generation (using docs correctly). So I measure:
  - Context recall (did we retrieve all necessary docs?)
  - Faithfulness (did we use docs correctly without hallucinating?)
- Hallucination rate I measure directly with faithfulness
- Cost per query I measure as tokens-to-generate divided by LLM pricing

I also add answer relevance because even if retrieval and generation are good, if we answer the wrong question, task completion fails."

**3. Build Offline Framework (45 seconds)**
"I'd curate a golden dataset of 50-100 real customer support questions with:
- Ground truth: what the correct answer should be
- Retrieved context: which docs should the system use
- Generated answer: what we're evaluating

I run RAGAS to measure:
- Context Precision (are top-ranked docs relevant?)
- Context Recall (are all necessary docs in top 10?)
- Faithfulness (is answer grounded in docs?)
- Answer Relevance (does it answer the question?)

I integrate this into CI/CD: if any metric regresses by >5%, the PR fails. This catches regressions before they hit production.

I also track latency and cost per query."

**4. Validate Online (45 seconds)**
"Offline evals are necessary but not sufficient. I'd design a three-phase online rollout:

Phase 1: Shadow deployment. For real customer queries, my system predicts an answer; a human judge compares it to what the actual support team sent. No customer sees my answer. This measures offline-to-online correlation.

Phase 2: A/B test. If shadow accuracy >90%, I route 20% of real customer queries to my system, 80% to the support team. I measure:
- Did customers find the answer without escalating?
- Did they trust the answer (measured by feedback or return visits)?
- Cost per query (my system vs. support team wage cost)

Phase 3: Full rollout. If A/B metrics are positive, roll out 100%."

**5. Maintain (30 seconds)**
"I'd set up continuous monitoring:
- Weekly eval on new production queries to catch distribution shift
- Monthly refresh of golden dataset with real failure cases
- Quarterly review of SLOs: are we hitting our targets?

I'd also rotate golden datasets (v1.0 → v1.1 → v2.0) to prevent overfitting."

### Expected Follow-up 1: "You said context recall should be high. But measuring it requires ground truth labels. How do you get those at scale?"

**Model Answer:**
"Good point. Labeling is the bottleneck. Here's my approach:

For initial golden dataset (50-100 examples): hand-label with domain experts (support team members). This is expensive but high quality.

As I get production data, I use a two-tier strategy:
- Tier 1 (10% of queries): hand-label with support team. This is expensive but accurate.
- Tier 2 (90% of queries): use LLM-as-judge (e.g., GPT-4) to suggest labels. Support team does spot-check review (10 minutes per 100 labels instead of labeling from scratch).

Caveat: I'd separate the labeling team from the optimization team. If I show optimization engineers the LLM-suggested labels, they'll optimize to fool the LLM. So labeling happens in one team, eval happens in another.

I'd measure labeling agreement: if LLM suggestions and human labels disagree >20% of the time, that's a signal that the LLM is biased on certain query types. Then I retrain the judge on a wider distribution."

### Expected Follow-up 2: "What if context recall is low but faithfulness is high? What does that tell you?"

**Model Answer:**
"That's a critical diagnostic signal. It means:

- Retrieval is failing (not finding all relevant docs)
- But generation is working well (whatever docs we do retrieve, the model uses them correctly)

Root causes could be:
1. Embedding model is weak for this domain
2. Chunking strategy is poor (documents split in ways that hide relevant information)
3. Vector DB is not configured well (wrong similarity metric, poor indexing)

The fix is in retrieval, not generation. I'd focus engineering effort on:
- Testing alternative embedding models (domain-specific fine-tuned models vs. general models)
- A/B testing chunking strategies (sliding window vs. semantic chunking)
- Tuning the vector DB retrieval threshold and similarity metric

I wouldn't waste time prompt-engineering the generator because the problem isn't there."

---

## Mock Interview 2: "You Ship RAG to Production. Users Report Hallucinations. Diagnose."

### Setup
"You launch RAG-powered customer support. Offline metrics: 91% faithfulness. After 2 weeks, 15% of customers report hallucinations. Walk me through your diagnosis and fix."

### Model Answer (Structure: 3 min)

**1. Gather Data (30 seconds)**
"First, I'd quantify the problem:
- How many queries are actually hallucinating? (Is it truly 15% or is feedback skewed?)
- What types of queries hallucinate? (Product questions? Billing? Troubleshooting?)
- Are hallucinations consistent, or do they vary by query?

I'd pull the last 200 production queries. I'd run them through my eval pipeline to see what my offline faithfulness score says. If it's still 91% but real users see hallucinations, there's a gap to explain."

**2. Diagnose the Gap (90 seconds)**
"I'd compare production queries to my golden dataset:
- Golden dataset: questions about common product features, setup, billing FAQs
- Production queries: edge cases, product combinations not in FAQ, troubleshooting of rare bugs

My hypothesis: distribution shift. The golden dataset doesn't cover the full distribution of real questions. My judge LLM was tuned on the golden dataset, so it's confident on seen patterns but overconfident on novel patterns.

To test this:
- Run shadow eval on the 200 production queries using the same judge LLM
- Measure faithfulness on queries the judge has seen vs. unseen patterns
- If faithfulness drops on unseen patterns, distribution shift is the culprit

I'd also examine the hallucinations directly:
- Are they all on the same query type? (e.g., all on rare product bundles)
- Are they pattern failures? (e.g., model confusing Feature A with Feature B)
- Are they retrieval failures? (e.g., correct docs not retrieved, so model hallucinates)"

**3. Fix (45 seconds)**
"If distribution shift is the problem:

Short term (this week):
- Add a guardrail: if the system's confidence score is below 0.7, return 'I'm not sure; let me escalate to our support team' instead of guessing. This prevents confident hallucinations.
- Pause rollout to 10% of traffic instead of 100%. Reduce user exposure.

Medium term (next 2 weeks):
- Collect the 200 production failure cases. Hand-label them with support team.
- Retrain the judge LLM on the expanded golden dataset (original 50 + new 200 = 250 examples).
- A/B test the retrained judge on production. Measure: does faithfulness improve?

Long term:
- Set up continuous eval: weekly eval on production samples to catch distribution shift early
- Rotate golden dataset: version it (v1.0 → v1.1 with new examples) to prevent overfitting
- Establish SLO: faithfulness ≥0.85 on production traffic, not just golden dataset"

**4. Preventable? (15 seconds)**
"In retrospect, I should have shadow-deployed first. If I'd run shadow eval before full rollout, I would have seen the offline-to-online gap. I'd have caught this before users saw hallucinations."

### Expected Follow-up: "How do you prevent this from happening again?"

**Model Answer:**
"Three layers:

1. **Validation before rollout:** Every change (new prompt, new model, new retrieval strategy) must pass shadow eval on ≥100 production queries before A/B testing. Offline only gets to canary.

2. **Continuous monitoring:** Weekly eval on production samples. If faithfulness drops >5% from baseline, auto-alert. I own the SLO; engineers investigate and fix.

3. **Separated teams:** Eval team (who designs golden dataset) is separate from optimization team (who tunes prompts). This prevents the optimization team from gaming the eval."

---

## Mock Interview 3: "When Do You Ship Based on Offline Evals Alone?"

### Setup
"Give me a decision framework. When do you ship a prompt or model change based purely on offline evals? When do you require A/B testing? When do you require both?"

### Model Answer (Structure: 2.5 min)

**1. Low-Risk Changes (30 seconds)**
"**Offline evals only if:**
- Change is minimal (e.g., adding a guardrail to prevent a known failure mode)
- Risk of user impact is low (guardrail prevents bad outcomes, doesn't change good outcomes)
- Offline metric is clearly moving in the right direction (faithfulness up 3%, latency flat)

Examples:
- Adding 'Return 'I don't know' if confidence <0.7' → prevents false answers, can't hurt true answers
- Fixing a bug in context window → strictly positive
- Adding explicit source citations → improves transparency without changing accuracy

I still run offline evals and fail the PR if metrics regress. But I don't wait for A/B testing."

**2. Moderate-Risk Changes (45 seconds)**
"**Offline evals + canary:**
- Change is meaningful (new retrieval strategy, prompt tuning)
- User impact is uncertain (might improve or might hurt)
- Offline signal is positive but not overwhelming

Process:
1. Offline evals pass (faithfulness up 2%, latency stays <300ms)
2. Canary deployment: 5% of traffic for 24 hours
3. Monitor real metrics: latency, cost, user feedback sentiment
4. If canary looks good → full rollout
5. If canary shows problems → investigate, iterate offline, retry

Benefit: 24-hour canary catches issues before full rollout, faster than full A/B test."

**3. High-Risk Changes (45 seconds)**
"**Offline + A/B test:**
- Change is major (model upgrade, new architecture)
- Offline signal is uncertain or mixed (faithfulness up but latency way up)
- User impact matters for business decision

Process:
1. Offline evals pass or show trade-off (e.g., +3% faithfulness, +100ms latency)
2. A/B test: 50/50 split, 7 days minimum
3. Measure business metrics: task completion, customer satisfaction, cost per query
4. If A/B wins → rollout (business metrics trump offline metrics)
5. If A/B neutral or loses → iterate or revert

Why A/B test? Offline faithfulness improvement might not translate to user satisfaction. Latency increase might hurt completion even if accuracy is up. A/B testing is the ground truth."

**4. The Correlation Caveat (15 seconds)**
"I validate that offline-to-online correlation exists. Every quarter, I measure: do offline improvements predict A/B test wins? If correlation breaks (R² <0.6), I revert to A/B-test-first policy until we figure out why.

This prevents blindly trusting offline metrics."

### Expected Follow-up: "Your A/B test is neutral: +1% task completion, but not statistically significant. Do you ship?"

**Model Answer:**
"No. Neutral A/B test + higher latency/cost = no ship.

But I'd dig into why. Is offline metric misleading? Did I mismeasure something? Did the sample size need to be larger? Did I wait long enough to see the effect?

If I still believe offline is right, I iterate: maybe the change needed a different prompt, or required retraining. I'd go back offline, iterate, and retest.

The key principle: A/B result is truth. If offline predicted a win but A/B is neutral, my offline metrics are gaming me. Fix the metrics, not the reality."

---

## Mock Interview 4: "Golden Dataset Strategy"

### Setup
"How would you build and maintain a golden dataset for a production RAG system? Walk me through the process, size, versioning, team structure."

### Model Answer (Structure: 3 min)

**1. Initial Curation (45 seconds)**
"Phase 1: Build 50 representative examples
- Source: Real user queries from early users or pilot program
- Variety: Include different query types (factual, troubleshooting, multi-step), complexity levels, edge cases
- Label: Domain experts (product team, support team) hand-label:
  - Ground truth answer
  - Retrieved context (which docs are needed?)
  - Generated answer (what should the system output?)
- Review: Multiple reviewers; flag disagreements and resolve via discussion

Time: 2-3 weeks for 50 examples with high quality"

**2. Evolution Strategy (45 seconds)**
"Phase 2: Grow organically with production
- Weekly: Pull 5-10 real production failure cases. Domain expert labels them. Add to golden dataset.
- Monthly: Dataset grows to 100+ examples
- Quarterly: Review stale examples. Are they still important, or has the system learned them? Remove obviously-solved cases; keep hard cases.

This keeps the dataset representative of current production distribution, not frozen in the past.

Size targets:
- Week 1: 50 examples
- Month 1: 100 examples
- Month 3: 150-200 examples
- Steady state: 200-300 examples, refreshed quarterly"

**3. Governance (45 seconds)**
"Separate teams prevent gaming:
- **Eval team:** Curates golden dataset, designs metrics. Keeps it private until eval runs.
- **Optimization team:** Uses eval results to improve, but doesn't see golden dataset itself. (Or sees it after the fact, for learning, not for tuning.)

Versioning:
- v1.0: Initial 50 examples
- v1.1: +50 production failures added (Month 1)
- v1.2: +30 new production failures (Month 2)
- v2.0: Major refresh. Previous v1.x examples that are 'solved' removed. New hard cases added. (Month 4)

Different teams use different versions for final evaluation. This prevents overfitting to a specific set of examples.

Documentation:
- Every example tracks: source (user query? synthetic? edge case?), date added, evaluator initials, ground truth label, any notes on why it's important"

**4. Correlation Validation (15 seconds)**
"Every A/B test result goes back into the golden dataset analysis:
- If A/B test won, analyze: what offline metrics predicted it?
- If A/B test lost, analyze: why did offline metrics miss it?
- Quarterly: measure R² correlation between offline and A/B

This feeds back into golden dataset design. If we're missing certain query types or failure modes, update the dataset."

### Expected Follow-up: "How do you prevent the optimization team from cheating?"

**Model Answer:**
"Good question. Three mechanisms:

1. **Information barrier:** Optimization team doesn't see golden dataset until AFTER eval runs. They iterate based on eval results, not dataset inspection.

2. **Versioning:** Golden dataset v1.0 is used for eval; v1.1 (with new examples) is used for next eval. If they overfit to v1.0, they fail on v1.1.

3. **Surprise audits:** Eval team runs silent audits. Pick 10 examples from the golden dataset that are especially hard. Test the system on them privately. If the system happens to work unusually well on those 10, that's a red flag (overfitting).

It's not foolproof, but it raises the cost of cheating high enough that it's not worth it."

---

## Mock Interview 5: "RAGAS vs. LangSmith vs. Braintrust. Pick One for Your Team."

### Setup
"Your startup is scaling. You have 5 engineers, 2 PMs, 1 data person. You need to pick an evaluation tool. Walk me through the decision."

### Model Answer (Structure: 2.5 min)

**1. Define the Bottleneck (30 seconds)**
"Before picking a tool, I diagnose: what's slowing us down?

- Is it metrics? Do we lack visibility into which part of the RAG pipeline is broken?
- Is it data? Do we lack labeled examples to evaluate against?
- Is it organization? Do PMs and engineers disagree on what 'good' means?
- Is it iteration speed? Are we slow to test changes?"

**2. Scenario Analysis (90 seconds)**
"Scenario A: **Bottleneck is metrics/speed**
→ Use RAGAS (free, open source, 30-min setup)
- Reason: You don't need a full platform yet. You need to measure context precision, context recall, faithfulness fast. RAGAS does that.
- Cost: $0
- Setup: 1 engineer, 1 week
- Limitation: You still need to build CI/CD integration yourself. You're manually managing golden datasets. But if iteration speed is the blocker, saving weeks on setup matters.

Scenario B: **You're LangChain-heavy**
→ Use LangSmith
- Reason: Tight integration with LangChain agents, retrieval, expression language. Pre-built evaluators. Production tracing automatically captures real traffic.
- Cost: Freemium ($0–$$)
- Setup: 1 engineer, 2 days (leverages existing LangChain knowledge)
- Trade-off: Ecosystem lock-in. If you move away from LangChain later, you lose the integration.

Scenario C: **Bottleneck is org alignment** (PMs don't understand evals)
→ Use Braintrust
- Reason: UI and experiment comparison features are built for non-engineers. PMs can see golden dataset, eval results, experiment comparison side-by-side. No technical training needed to review.
- Cost: $$$ (likely $1k–5k/month)
- Setup: 2 weeks (setup + team training)
- ROI: If PM review is blocking ship decisions, this is worth it. You ship faster because alignment is clear.

Scenario D: **You need custom rubrics**
→ Use DeepEval
- Reason: Flexible LLM-as-judge, custom metrics, simpler than Braintrust.
- Cost: $ (freemium or cheap)
- Setup: 1 engineer, 1 week"

**3. My Pick (30 seconds)**
"Given your team (5 engineers, 2 PMs, 1 data person) and typical startup constraints, I'd pick:

**Start with RAGAS** (now):
- Fast to set up
- Owned by engineers; you get precise metrics
- Cost: free
- Iteration speed: high

**Migrate to Braintrust** (in 3 months):
- Once golden dataset is stable and you have real eval results
- PMs are reviewing results; org alignment matters
- Return on investment is clear (ship velocity improves)

This two-phase approach minimizes upfront cost while solving the right problem at each stage."

### Expected Follow-up: "But RAGAS doesn't have CI/CD integration. How do you enforce quality gates?"

**Model Answer:**
"You build it. It's not hard. I'd write a simple GitHub Actions workflow:

```
1. PR submitted
2. GH Action runs RAGAS on the golden dataset
3. Compares metrics to main branch baseline
4. If any metric regresses >5%, fail the check
5. PR can't merge until check passes
```

It's 200 lines of code, one engineer can do it in a day. Once you're ready to scale (bigger team, more experiments), then Braintrust's pre-built CI/CD is worth the cost.

The principle: use the simplest tool that solves your immediate problem. Upgrade when simplicity becomes a bottleneck."

---

## Mock Interview 6: "Walk Me Through Your Evaluation Gotchas"

### Setup
"You've obviously encountered eval problems in your career. Give me a specific example of an evaluation mistake you made or nearly made, and what you learned."

### Model Answer (Structure: 4 min)

**Story: The Offline-Online Gap**

"Early in my career, I was building a chatbot for customer support. My offline metrics looked great: 92% faithfulness, 85% context recall. I felt confident and proposed we ship to 50% of customers based on offline evals alone.

My engineering partner pushed back: 'Let's shadow-deploy first.' I thought we'd already de-risked by offline testing, but I agreed.

We shadow-deployed for 1 week. The system predicted answers for real customer queries; a human judge compared predictions to what the actual support team sent. The correlation was terrible: 0.6 offline-to-online correlation.

My initial reaction: 'The human judge is wrong.' But when I looked at the mismatches, I realized the problem was me.

**Root cause:** My golden dataset was curated from customer support questions we'd already solved before. It was biased toward 'easy' questions in our domain. Real production had 20% hard edge-case questions that weren't in my dataset. My judge LLM was overconfident on unseen patterns because it was only trained on the golden dataset.

**What I learned:**
1. Offline ≠ online. Offline measures on a curated distribution; online measures on real, messy distribution.
2. Golden dataset should evolve. A static dataset will diverge from production over time.
3. Shadow deployment saved us. Without it, we'd have shipped and embarrassed ourselves with hallucinations.

**How I fixed it:**
1. I collected 100 real production failure cases over 2 weeks.
2. I retrained the judge LLM on the expanded dataset (original golden + production failures).
3. I shadow-deployed again. Offline-to-online correlation improved to 0.82.
4. Then I shipped to A/B test with confidence.

**Impact:** That extra 2 weeks cost us some velocity. But we avoided shipping a hallucinating system. ROI was positive: prevented reputation damage, prevented customer churn.

**What I'd do differently:** I'd have shadowed earlier, before even proposing offshore. Shadow deployment should be a standard phase, not an optional validation."

### Reflection (30 seconds)
"The lesson I took: correlation matters more than absolute metrics. A 92% faithfulness score is meaningless if it doesn't predict real user outcomes. Validate the correlation, and if it breaks, be skeptical of your metrics."

### Expected Follow-up: "How do you ensure this doesn't happen again?"

**Model Answer:**
"Three operational changes:

1. **Shadow deployment is mandatory,** not optional. No system ships to A/B test without shadow eval on ≥100 production queries and offline-to-online correlation ≥0.75.

2. **Golden dataset versioning & rotation.** Every quarter, we retire examples that the system has 'solved.' We add new production failure cases. This keeps the golden dataset representative.

3. **Quarterly correlation audits.** We measure: do offline improvements predict A/B test wins? If correlation breaks, we revert to shadow-first policy until we understand why.

These are now standard process, not just good ideas."

---

## How to Nail These

### During the Interview

1. **Lead with structure:** "Let me think about this systematically... [outline your approach] ... then walk you through each step."
2. **Be specific:** Use concrete numbers (91% faithfulness, 200 examples, 5% regression threshold), not vague statements.
3. **Show trade-offs:** "We could ship faster with offline evals only, but we'd risk user-facing regressions. So we shadow-deploy first. It's slower, but we avoid customer issues."
4. **Admit when you don't know:** "I haven't worked with [specific tool/pattern], but here's how I'd approach learning it..."
5. **Listen for follow-ups:** Interviewers use follow-ups to probe depth. They want to see you think, not memorize.

### Avoid These

- Claiming offline evals are sufficient (they're not; you need online validation)
- Speaking vaguely about "metrics" or "evaluation" (be specific)
- Recommending a tool before understanding the bottleneck
- Separating "PM concerns" from "engineering concerns" (they're interconnected)
- Ignoring distribution shift, label leakage, or offline-online gaps (these are the gotchas interviews test)

### If You Get Stuck

**Stuck on a question?** Buy time:
- "Let me think through this systematically..."
- "That's a great question. Let me walk through the trade-offs..."
- "I haven't faced exactly this scenario, but here's how I'd approach it..."

**Don't know a tool?**
- "I haven't used [tool] specifically, but from what I understand, it does [general pattern]. For my team, I'd evaluate it against [criteria]."

**Disagree with the interviewer's premise?**
- State your position clearly, then invite challenge: "I actually think offline evals alone are risky because [reason]. What's your experience?"

---

**Practice each mock interview out loud, 3 times. Timing matters. You should hit the core points in 2–4 minutes, leaving time for follow-ups.**

**Last updated:** 2026-03-26
