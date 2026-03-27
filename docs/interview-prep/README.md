# Interview Preparation Resources

This folder contains structured research and preparation materials for senior PM and technical leader interviews at AI-native companies.

## AI Evaluation Frameworks (Primary Focus)

Interview prep materials for questions about LLM/RAG evaluation systems, metrics, frameworks, and production patterns.

### Key Documents

**1. [AI-evaluation-frameworks-research-2026-03-26.md](./AI-evaluation-frameworks-research-2026-03-26.md)** — Comprehensive Research
- 11 sections covering all aspects of AI evaluation
- Official definitions, frameworks (RAGAS, LangSmith, Braintrust), tools
- PM vs Engineer ownership breakdown
- Gotchas with case examples
- Interview patterns and what impresses interviewers
- Strong answer framework for each common question
- Full resource bibliography with URLs

**Read this if:** You want deep, comprehensive knowledge before interviews. Good for building mental models. ~5,000 words.

---

**2. [AI-evaluation-cheat-sheet.md](./AI-evaluation-cheat-sheet.md)** — Quick Reference
- 2-minute core story (memorize this)
- 4 core RAGAS metrics in a table
- 3 layers of evaluation (offline/online/continuous)
- PM vs Engineer split
- Tool decision tree
- Gotchas and how to defend against them
- Interview flow: what to say for each question type
- Numbers to have ready
- Pre-interview checklist

**Read this if:** You have 30 minutes before an interview and want a refresher. Good for the night before. ~1,500 words.

---

**3. [AI-evaluation-mock-interviews.md](./AI-evaluation-mock-interviews.md)** — Structured Practice
- 6 full mock interviews with expected follow-ups
  1. Design RAG evaluation from scratch
  2. Diagnose: offline metrics good, users unhappy
  3. When to ship offline vs. A/B test
  4. Golden dataset strategy
  5. Tool selection (RAGAS vs. LangSmith vs. Braintrust)
  6. Walk through an eval gotcha you encountered
- Each interview includes:
  - Full model answer with timing
  - Expected follow-ups and how to handle curveballs
  - What to say, what not to say
- Plus tips on how to nail interviews
- Red flags to avoid

**Read this if:** You want to practice saying answers out loud. Practice each one 3 times before the interview. ~3,000 words.

---

## How to Use These Documents

### Week Before Interview
1. Read [AI-evaluation-frameworks-research-2026-03-26.md](./AI-evaluation-frameworks-research-2026-03-26.md) fully. This builds your mental model.
2. Prepare a real story from your background (problem → solution → impact → trade-off). Write it down.

### 3 Days Before Interview
1. Read [AI-evaluation-cheat-sheet.md](./AI-evaluation-cheat-sheet.md). Memorize the 4 RAGAS metrics and the 3 layers.
2. Memorize your real story (2 minutes, no notes).
3. Have 3 specific numbers ready (SLOs, dataset size, correlation target).

### 1 Day Before Interview
1. Practice [AI-evaluation-mock-interviews.md](./AI-evaluation-mock-interviews.md). Pick 2-3 scenarios, answer out loud, time yourself.
2. Read the "red flags" section. What should you avoid saying?
3. Review the "phrases that impress" section. Practice one or two.

### During Interview
1. If asked about evaluation, lead with your real story.
2. Use the "interview flow" structure from the cheat sheet.
3. Be specific (numbers, concrete examples).
4. Show trade-offs (don't claim silver bullets).
5. Invite challenge ("What's your experience?").

---

## What These Documents Cover

### Evaluation Frameworks & Concepts
- Production-grade RAG evaluation architecture
- RAGAS metrics: Context Precision, Context Recall, Faithfulness, Answer Relevance
- Golden dataset curation and maintenance
- Offline vs. online evaluation (A/B testing, shadow mode, canaries)
- Continuous monitoring and drift detection

### Tools
- RAGAS: free, lightweight metrics library
- LangSmith: integrated tracing + eval (LangChain-native)
- Braintrust: full platform with UI, experiment comparison, CI gates
- DeepEval: flexible custom rubrics
- Decision framework for choosing

### PM vs Engineer Ownership
- PM owns: SLOs, business metrics, ship decisions, golden dataset distribution
- Engineer owns: metric implementation, judge LLM tuning, retrieval optimization
- Clear ownership prevents misalignment

### Interview Gotchas
- Label leakage: eval prompts leaked, team games the metric
- Offline-online gap: 92% offline, users see hallucinations
- Distribution shift: golden dataset outdated, fails on new query types
- Human annotation bias: crowdworkers influenced by LLM suggestions
- Metric explosion: 50 metrics tracked, no clear signal

### What Impresses Interviewers
- Understanding offline-to-online correlation
- Separating eval and optimization teams
- Continuous golden dataset evolution
- A/B testing as ground truth
- Specific numbers and trade-offs
- Real story with problem-solution-impact-reflection

---

## Interview Scenarios These Prepare You For

- **General:** "Tell me about a time you designed an evaluation system"
- **Diagnostic:** "Your offline evals say good, users say bad. What went wrong?"
- **Strategic:** "When do you ship based on offline evals alone vs. A/B test?"
- **Tactical:** "How would you build a golden dataset from scratch?"
- **Tools:** "RAGAS vs. LangSmith vs. Braintrust? Which would you pick?"
- **Experience:** "Walk me through an evaluation mistake you made and what you learned"

All 6 scenarios have full mock interviews with model answers.

---

## Sources & Retrieval Methods

All claims are sourced from:
- Official documentation (RAGAS, LangChain, Braintrust)
- 2025–2026 industry research (Getmaxim, Evidently AI, Patronus AI, Braintrust articles)
- Peer-reviewed research (ArXiv on label leakage, ACL on human annotation bias)
- Real-world practices (ZenML analysis of 1,200 production deployments)

See [AI-evaluation-frameworks-research-2026-03-26.md § Resources](./AI-evaluation-frameworks-research-2026-03-26.md#11-resources--further-reading) for full bibliography with URLs.

---

## Quick Facts to Memorize

| Item | Value |
|------|-------|
| Golden dataset size to start | 10-20 examples |
| Production golden dataset size | 100-200+ examples |
| Faithfulness SLO | 0.85–0.90 |
| Context recall SLO | 0.80+ |
| Latency SLO (typical) | <300ms |
| Offline-to-online correlation target | R² > 0.75 |
| A/B test minimum duration | 7 days |
| Weekly golden dataset updates | 5-10 production failures added |

---

## Tips for Success

1. **Lead with a story.** Interviewers remember narratives better than abstract explanations. "I shipped RAG, users saw hallucinations, I diagnosed distribution shift, I fixed it" is better than "I understand evaluation frameworks."

2. **Be specific.** Not "we measure metrics" but "we measure context recall (0.80+) and faithfulness (0.85+) with RAGAS, and we fail builds if either regresses >5%."

3. **Show trade-offs.** "Offline evals are fast but risky. A/B tests are slow but ground truth. We use both: offline for velocity, A/B for safety."

4. **Admit gaps.** "I haven't used that specific tool, but here's how I'd evaluate it against [criteria]."

5. **Invite challenge.** "I think X because Y. What's your experience?"

---

## Files Created

```
docs/interview-prep/
├── README.md (this file)
├── AI-evaluation-frameworks-research-2026-03-26.md (comprehensive)
├── AI-evaluation-cheat-sheet.md (quick reference)
└── AI-evaluation-mock-interviews.md (practice)
```

---

## Last Updated
2026-03-26

## For
Senior PM / Technical Lead interviews at AI-native companies (Anthropic, Cohere, Glean, etc.) and platform/tooling companies
