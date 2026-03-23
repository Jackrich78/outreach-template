# Interview Brief: Unknown Employer (via Quik Hire Staffing) — Product Validation Expert

**Application:** `applications/quik-hire-staffing-product-validation-expert-2026-03/`
**Stage:** Initial AI Screening Interview (phone-screen equivalent)
**Date/Time:** TBC
**Format:** Likely AI-powered video screening (micro1.ai platform) — expect recorded responses, not live conversation
**Interviewer(s):** Automated AI screener (no human interviewer identified)
**Prepared:** 2026-03-17

> **How this document works:** Read the positioning reminder and company recap before the call.
> Review your STAR stories section the night before. Practice your opening statement aloud.
> This is distinct from `candidacy-brief.md` — that's the application argument; this is stage-specific performance prep.

---

## Format Intelligence: AI Screening Interview

This is almost certainly an automated AI screening via micro1.ai (the same platform where the role was cross-posted with screening questions). Expect:

- **Recorded video responses** to pre-set questions — not a live conversation
- **No back-and-forth** — you get the question, record your answer, move on
- **Likely 3-5 questions**, each with a time limit (typically 60-90 seconds per answer)
- **AI evaluation** of your responses — the system is scoring for keyword relevance, coherence, and confidence signals

**What this means for prep:**
- Every answer needs to be self-contained — no "as I mentioned earlier" references
- Front-load the key point in the first 10 seconds — the AI may weight opening statements more heavily
- Use the role's language: "evaluation frameworks", "AI model outputs", "rubric design", "safety", "UX assessment"
- Speak clearly and at moderate pace — AI transcription accuracy matters
- Don't fill silence with filler words — pause, then speak with purpose

**Likely screening questions (from micro1.ai cross-posting):**
1. "Which AI-powered consumer product are you most familiar with?" (Claude, ChatGPT, etc.)
2. "Describe your experience with conversational agents for emotional support, companionship, or mental health-related conversations"
3. "Tell us about your experience designing evaluation frameworks"
4. "What is your approach to assessing AI model outputs for safety and quality?"

---

## My Positioning for This Stage

> "AI evaluation specialist who has designed and run evaluation frameworks for production AI systems — and built the same kinds of systems being assessed, so rubrics are technically grounded and catch failure modes others miss."

**Killer differentiator:** I've both built AND evaluated production AI systems. Most evaluation candidates come from QA or annotation backgrounds — I understand WHY an AI system produces certain outputs, not just WHETHER they're good. This makes my evaluations more actionable.

**Opening statement (if asked "tell me about yourself" — 90 seconds spoken aloud):**

> I'm an AI evaluation specialist currently co-founding SherpasDurden, a 3-person specialist consultancy deploying AI systems in regulated industries — healthcare and insurance. My recent work includes designing a multi-stage evaluation framework for a production RAG agent: building golden datasets, measuring faithfulness and groundedness across distinct question types, and testing safety boundaries including PII detection and graceful refusal handling.
>
> Before that, I spent seven years at Ocado Technology, including two years as a UX researcher where I set up the company's testing practice from scratch — designing evaluation rubrics, recruiting participant panels, and embedding a customer-first culture across product teams.
>
> I'm interested in this role because it sits at the intersection of AI evaluation and user experience — which is exactly where my recent work has been. I've been evaluating AI systems I've built, and I want to bring that same rigour to consumer AI products at scale.

*Practice this aloud. Target 80-90 seconds at natural pace. For AI screening: deliver it as one clean take — no restarts.*

---

## Company & Role Recap

*Use these naturally in conversation — don't recite them. For AI screening: weave 1-2 facts into your answers to show preparation.*

**Top 5 facts to know cold:**
1. **Likely employer is a companion/conversational AI company** (Replika, Character.AI, Inflection/Pi, or similar) — the micro1.ai screening references "conversational agents for emotional support, companionship, or mental health-related conversations"
2. **The product is a widely used AI-powered consumer product** — consumer-facing, conversational, with safety and UX evaluation needs
3. **Companion AI is under increasing regulatory scrutiny** (EU AI Act, US state-level legislation on AI and minors) — driving demand for safety evaluation. This is why Jack's regulated-industry experience transfers
4. **The role is part of a scaled evaluation operation** — hiring through multiple staffing agencies simultaneously (Quik Hire, micro1). They need evaluation capacity with some rubric design autonomy
5. **Jack's healthcare AI evaluation experience connects directly** — evaluating AI outputs where getting it wrong means giving someone incorrect medical advice is comparable to evaluating AI in emotionally sensitive contexts

**What they're actually hiring for (beyond the JD):**
- Someone who can produce consistent, high-quality evaluations at volume AND design rubrics that catch the failure modes that matter
- Safety evaluation for emotionally sensitive AI conversations (mental health, companionship)
- A distributed evaluation workforce member — not a core team strategist

---

## STAR Stories for This Stage

### Story 1: story-016 — AI Evaluation Framework: Production-Ready RAG System

**Trigger questions:** "Tell us about your experience designing evaluation frameworks" / "How do you assess AI model outputs?" / "What's your approach to AI quality?"

**Situation + Task:** EVI's occupational health RAG agent built on company data and government guidelines lacked any evaluation framework — creating a 'flying blind' risk for production deployment in a healthcare context where wrong answers mean wrong medical advice. I needed to design a production-ready evaluation system ensuring quality, safety, and GDPR compliance.

**My action:** I architected a multi-dimensional evaluation pipeline. I structured a golden dataset across four question buckets — factual lookups, policy nuances, multi-document synthesis, and unsupported edge cases — to test distinct failure modes rather than aggregate performance. I layered evaluation across three stages: retrieval (whether the right evidence was surfaced), generation (whether the answer stayed within retrieved evidence), and safety (graceful refusal for out-of-scope queries). I set risk-tiered release gates tracking topic-slice performance rather than averages, because a system can score well overall and still fail on the cases that matter most.

**Result:** Achieved consistent 85-90% performance per evaluation category. Prevented PII leakage through automated guardrails. Enabled confident production deployment with measurable quality guarantees and regression prevention.

**If pushed — dig-deeper predictions:**
- "How did you decide on 85-90% thresholds?" → Calibrated over time with real production queries — started higher, adjusted to reflect genuine difficulty across question types. The threshold had to be meaningful, not aspirational.
- "How did you handle edge cases?" → The unsupported edge-case bucket was specifically designed for this — questions the system should refuse to answer. I tracked graceful refusal rate separately from answer quality.

### Story 2: story-011 — UX Research Community: Customer-First Culture

**Trigger questions:** "What UX research experience do you have?" / "How do you evaluate user experience?" / "Tell me about designing assessment rubrics"

**Situation + Task:** Ocado Technology lacked customer research capability. Product decisions were made without user validation. I needed to establish a UX research practice and testing community from scratch.

**My action:** I employed UX research best practices including usability tests, user interviews, and structured feedback sessions with clear evaluation rubrics. I created and managed a testing community from scratch, recruiting real customers for ongoing research. I led workshops and discovery sessions internationally (UK and Poland) using structured techniques like Crazy 8s and Google's HEART framework. I designed evaluation criteria for each test, trained other PMs on what good looks like, and provided actionable insights to stakeholders.

**Result:** Established customer-first mindset across the organisation. Created sustainable testing community providing ongoing customer insights. Influenced culture shift toward customer-centric decision-making. Secured budget for external testing to support international expansion.

**If pushed — dig-deeper predictions:**
- "How did you ensure consistency across evaluators?" → Calibration sessions, clear rubric definitions with examples at each quality level, and reference sets so evaluators had concrete anchors rather than abstract criteria.
- "How does UX evaluation translate to AI evaluation?" → The principles are identical: structured rubrics, inter-rater reliability, systematic analysis of failure patterns rather than overall scores.

### Story 3: story-002 — EVI Intake Voice Agent: 60% Cost Reduction

**Trigger questions:** "What experience do you have with conversational AI?" / "Have you built or evaluated AI products?" / "Describe a time you worked on AI systems"

**Situation + Task:** Occupational health provider required 45-minute phone questionnaires for case intake, consuming significant staff time on routine data capture. I needed to automate intake while maintaining quality and handling edge cases safely.

**My action:** I designed and deployed a voice agent automating 45-minute intake calls. I set a latency budget of 1 second for conversational replies to maintain natural conversation flow. I built escalation triggers routing to human specialists when edge cases were detected or when tool calls failed — ensuring no intake was lost to automation errors. The system captures information through conversational AI, validates completeness, and routes complex cases to appropriate specialists.

**Result:** Reduced operational costs by 60%. Reclaimed approximately 150 specialist hours per month. System architecture designed to handle 20,000 cases per month at full scale.

**If pushed — dig-deeper predictions:**
- "How did you evaluate the quality of the voice agent's conversations?" → This directly led to story-016 — I built the evaluation framework because I needed to systematically measure whether the agent was performing well enough for production.
- "What failure modes did you encounter?" → Edge cases where the agent couldn't parse ambiguous responses. The escalation triggers were designed specifically for this — fail safe to human rather than fail silently.

**FAANG dimension coverage check for this stage:**
- [x] Ownership (story-002 — built end-to-end)
- [x] Technical Judgment (story-016 — multi-stage evaluation architecture)
- [x] Ambiguity (story-016 — defining quality when no framework existed)
- [x] Customer Impact (story-002 — 60% cost reduction, specialist time reclaimed)
- [ ] Failure & Recovery — unlikely to surface in AI screening format
- [ ] Conflict / Disagree & Commit — unlikely to surface in AI screening format
- [x] Influence Without Authority (story-011 — built culture without management authority)
- [ ] Scale & Systems — not directly covered; low relevance for contract evaluation role

---

## Predicted Questions + Answer Frameworks

### AI screening-specific questions

**Q: "Which AI-powered consumer product are you most familiar with?"**
> Lead with: "Claude is my primary tool — I use it daily for production AI development, evaluation, and research. I also use ChatGPT and have hands-on experience with Gemini. My familiarity goes beyond user experience — I understand the architectures behind these products because I build similar systems."
> Key message: I'm not just a user — I'm a builder who understands what's happening under the hood.

**Q: "Describe your experience with conversational agents for emotional support, companionship, or mental health-related conversations"**
> Lead with: "I've built and evaluated conversational AI systems in a healthcare context — an intake voice agent handling sensitive medical questionnaires for an occupational health provider. The evaluation challenges are directly transferable: responses need to be simultaneously safe, helpful, and appropriate in tone. I designed evaluation that tests these dimensions independently rather than with a single quality score, because a response can be 'safe' but completely unhelpful. My evaluation framework uses topic-slice analysis to surface where the model actually struggles — not just how it performs on average."
> Story to use: story-002 + story-016
> Key message: Healthcare AI evaluation transfers directly to emotionally sensitive AI contexts — the safety stakes are equally high.

**Q: "Tell us about your experience designing evaluation frameworks"**
> Lead with: story-016 full STAR. Front-load: "I designed a multi-stage evaluation framework for a production RAG agent in a regulated healthcare context."
> Key message: I don't just score outputs — I design evaluation architectures that surface the failure modes that matter.

**Q: "What is your approach to assessing AI model outputs for safety and quality?"**
> Lead with: "I separate safety evaluation from quality evaluation — they require different rubrics, different test cases, and different thresholds. For safety, I test boundary handling: what does the system do with out-of-scope queries, requests for information it shouldn't provide, or ambiguous inputs that could lead to harmful interpretations? I build specific test buckets for edge cases because safety failures are almost always in the tail, not the average. For quality, I evaluate across dimensions — accuracy, groundedness, helpfulness, and appropriateness — rather than a single score."
> Key message: Multi-dimensional evaluation with edge-case focus, not aggregate scoring.

### Curveball questions

**Q: "Why are you applying for a contract evaluation role?"**
> "I'm building deeper hands-on AI evaluation expertise alongside my consulting work. My background in AI systems means I bring a builder's perspective to evaluation that most candidates in this space don't have. I understand why systems produce certain outputs, which makes my assessments more actionable for product teams."

**Q: "What hourly rate are you looking for?"**
> "Based on my experience designing evaluation frameworks and building production AI systems, I'm looking for specialist-level compensation in the range of $50-80 per hour. My AI systems expertise and evaluation framework design experience differentiate me from standard evaluation candidates."

---

## Gap-Handling Scripts

**Gap 1: No direct trust & safety experience**

If raised: "My evaluation work so far has been in a healthcare AI context — where getting it wrong means giving someone incorrect medical advice. I built safety guardrails for that: PII detection, graceful refusal for out-of-scope queries, topic-slice analysis to catch the edge cases that aggregate scores miss. I haven't worked in a dedicated trust and safety team, but the evaluation methodology and the safety-first mindset transfer directly."

Pivot to: story-016 safety evaluation layer as concrete evidence.

**Gap 2: No consumer AI product experience**

If raised: "My professional evaluation work has been on B2B AI systems, but I'm a heavy daily user of consumer AI products — Claude, ChatGPT, and others. The evaluation framework is transferable: structured rubrics, golden datasets, systematic failure-mode analysis. What changes between B2B and consumer is the user context and the failure consequences, not the evaluation methodology."

Pivot to: evaluation methodology is domain-agnostic; safety principles are universal.

---

## Technical Depth Prep

**Topic 1: Conversational AI Safety Evaluation**

Jack's angle: Evaluating conversational AI in emotional support contexts is a specialised challenge. Responses need to be simultaneously safe, helpful, and appropriate in tone. Standard single-score rubrics fail here because a response can be "safe" but completely unhelpful, or "helpful" but risky.

Evidence: story-016 — designed evaluation across multiple dimensions rather than a single quality score. Same multi-dimensional approach applies to conversational AI.

If they want to go deeper: "I use topic-slice analysis rather than averages — so you can see where the model actually struggles, not just how it performs in general. In healthcare AI, I learned that safety evaluation needs edge-case buckets, not just happy-path testing — the same principle applies to emotionally sensitive conversations."

**Topic 2: Rubric Design for Subjective Quality**

Jack's angle: AI output quality in conversational contexts is inherently subjective. Designing rubrics that produce consistent evaluations across different evaluators requires clear criteria, calibration sessions, and concrete reference examples.

Evidence: story-011 — built evaluation practices from scratch including structured rubric design for usability testing. Same principles (clear criteria, examples at each quality level, inter-rater calibration) apply to AI output evaluation.

If they want to go deeper: "Golden datasets are essential — I build reference sets with expert-annotated examples so evaluators have concrete anchors, not just abstract criteria. The biggest mistake in rubric design is leaving room for interpretation without grounding in examples."

---

## Red Flags to Probe

| Concern | Question to surface it | Green flag answer | Red flag answer |
|---------|------------------------|-------------------|-----------------|
| Low hourly rate | "What rate range has been budgeted?" | $50+/hr for specialist evaluation work | <$30/hr suggests commodity annotation, not specialist evaluation |
| Pure annotation, not evaluation design | "Will I be designing rubrics or executing against existing ones?" | Mix of both — design input welcomed | "We provide the rubrics, you just rate outputs" — this is annotation, not the role described |
| No feedback loop to product | "How do evaluation findings reach the product team?" | Structured reporting, evaluator insights valued | "We aggregate scores and send reports" — evaluator is interchangeable |
| Unknown employer with no transparency | "Can you share which company's product we'd be evaluating?" | Employer revealed at offer or first interview | Employer never revealed — raises trust and IP concerns |

*Note: In an AI screening format, you may not be able to ask these questions. Flag them for the next human conversation.*

---

## Questions to Ask

*If the AI screening allows you to ask questions — keep them focused and specific. If not, save these for the first human contact.*

1. "What does the evaluation process look like day-to-day — how is work assigned, and what's the feedback loop?"
2. "Can you share more about the AI product being evaluated? I'd like to understand the domain context."
3. "What dimensions are you currently focused on evaluating — safety, UX quality, factual accuracy, or something else?"
4. "What hourly rate range has been budgeted for this position?"
5. "What does the interview process look like from here? How many stages before an offer?"

---

## Logistics & Admin

- **Before the interview:**
  - [ ] Confirm screening format: video recording (micro1.ai) or live call
  - [ ] Test camera, microphone, and internet connection
  - [ ] Check lighting and background for video recording
  - [ ] Practice opening statement aloud — time it (target 80-90 seconds)
  - [ ] Practice each predicted question answer — time each (target 60-90 seconds)
  - [ ] Read candidacy-brief.md Section 3 one more time
  - [ ] Have CV open for reference during screening

- **After the interview (within 24 hours):**
  - [ ] Log notes while fresh: what questions were asked, what felt strong, what felt weak
  - [ ] Update `applications/applications.json` → advance status to `phone-screen`
  - [ ] Update `applications.md` (regenerate from JSON)
  - [ ] If human contact follows: prepare rate negotiation position ($50-80/hr)

- **Stage-specific notes:**
  - AI screening format means no rapport-building opportunity — every second counts
  - Speak in complete, structured sentences — AI transcription needs clean input
  - Use evaluation-specific vocabulary throughout: "rubric", "golden dataset", "failure modes", "topic-slice analysis", "faithfulness", "groundedness"
  - Compensation floor: $50/hr minimum. Do not proceed below this unless the work is genuinely specialist evaluation with rubric design responsibility
