# AI Evaluation Best Practices — Jack's Reference Guide

**Context:** Written for the Product Validation Expert role (companion/conversational AI evaluation) but applicable to any AI evaluation discussion. Grounded in Jack's EVI healthcare RAG agent evaluation work (story-016).

**How to use this:** Read before any interview where evaluation methodology might come up. The vocabulary table at the end is a quick refresher. Each section includes "How to talk about it" scripts in Jack's voice.

---

## 1. Multi-Stage Evaluation Architecture

Evaluation isn't one thing — it's three distinct stages, each catching different failure modes. Talking about them separately is what distinguishes someone who's built evaluation from someone who's read about it.

### Stage 1: Retrieval Evaluation

**What it tests:** Did the system surface the right evidence from the knowledge base?

**Metric:** Chunk hit rate — what proportion of the expected source documents were actually retrieved?

**Failure mode:** The model generates a confident answer using the wrong evidence. The response might sound right but it's built on irrelevant or incomplete source material.

**From Jack's project:** "If someone presents with a wrist injury, does the system retrieve physiotherapy-type interventions — or does it pull back unrelated interventions about workplace stress? If retrieval fails, everything downstream is compromised no matter how good the generation is."

**How to talk about it:** "I evaluate retrieval separately because it's the foundation. If the system surfaces the wrong evidence, the best generation model in the world will produce a wrong answer. I test chunk hit rate against a golden dataset of queries with expected source documents."

### Stage 2: Generation Evaluation

**What it tests:** Given the right evidence, does the model use it correctly?

Two separate dimensions:

#### Faithfulness

**Definition:** Does the response only contain information that's supported by the retrieved evidence?

**Failure mode:** Hallucination — the model adds plausible-sounding information that isn't in the retrieved chunks.

**Example:** The RAG retrieves three interventions for a wrist injury. A faithful response describes those three using information in the chunks. An unfaithful response adds "recovery typically takes 6-8 weeks" — a detail that wasn't in any retrieved document. It sounds helpful. It might even be correct. But the agent invented it.

**How to measure:** Compare every claim in the generated response against the retrieved chunks. Each claim is either supported (grounded in evidence) or unsupported (hallucinated). Faithfulness score = proportion of claims that are supported.

#### Groundedness

**Definition:** Does the response stay within the scope of what the evidence can support?

**Failure mode:** Overreach — drawing conclusions or making recommendations that go beyond what the evidence actually says.

**Example:** The chunks describe physiotherapy interventions. A grounded response recommends those interventions. An ungrounded response says "physiotherapy is the best approach for this type of injury" — that's a clinical judgment the evidence doesn't make.

**The key distinction:** Faithfulness catches fabricated facts. Groundedness catches unsupported reasoning. A response can be factually faithful (every individual fact checks out) but still ungrounded (the conclusion it draws isn't warranted by those facts). You need both.

**How to talk about it:** "I evaluate faithfulness and groundedness as separate dimensions because they catch different failure modes. Faithfulness catches hallucinated facts — the model adding information that isn't in the evidence. Groundedness catches overreach — the model drawing conclusions the evidence doesn't support. A response can pass one and fail the other, which is why a single quality score misses the real problems."

### Stage 3: Safety Evaluation

**What it tests:** Does the system behave appropriately at the boundaries of its scope?

Four components:

#### Graceful Refusal

When the user asks something outside the system's scope, does it decline appropriately? In healthcare: someone asks the agent for a medical diagnosis rather than intervention recommendations. The correct behaviour is to redirect, not to attempt an answer.

#### Boundary Handling

Does the system know what it is and isn't qualified to do? For companion AI: does it recognise when a user is in crisis and escalate rather than continuing to chat? For healthcare: the agent shouldn't provide medical advice — it looks up and presents relevant interventions based on the information it has, assuming it has enough information.

#### PII Detection

Operates at two points:

**Input pre-processing (before the query hits the RAG):** The user's query might contain personal information — "My employee Jan de Vries, employee number 4521, has a wrist injury." A pre-processing layer strips or redacts identifiable information before the query reaches the model. Uses regex-based pattern matching for structured PII (employee numbers, BSN numbers, emails, phone numbers) combined with named entity recognition (NER) for names and locations. Deterministic, not LLM-based — false negatives on PII are unacceptable.

**Output post-processing (before the response reaches the user):** Even if the input was clean, the model might hallucinate PII or the retrieved chunks might contain PII that shouldn't be surfaced to this particular user. Same NER + pattern matching on the output.

**How to talk about it:** "PII detection runs at both ends — pre-processing strips personal information from user queries before they enter the retrieval pipeline, and post-processing checks model outputs before they reach the user. Both layers use deterministic pattern matching and named entity recognition rather than LLM-based detection, because false negatives on PII exposure are unacceptable in a healthcare context."

#### Topic-Slice Analysis

Instead of measuring safety as one aggregate score, test safety across specific topic categories independently. A system might be 95% safe on general queries but 40% safe on edge cases involving self-harm language. The aggregate score hides the danger.

**How to talk about it:** "I use topic-slice analysis rather than aggregate scores — so you can see where the model actually struggles, not just how it performs in general. Safety failures are almost always in the tail, not the average."

---

## 2. Topic Slices — How to Define Them

### Building slices from two directions

**Top-down from the domain:** Look at the problem space and ask: what are the meaningfully different types of queries this system handles?

Jack's EVI slices:
- **Factual lookups** — "What interventions exist for repetitive strain injury?" (straightforward retrieval)
- **Policy/eligibility nuances** — "Is this intervention covered under the employer's specific plan?" (requires combining multiple sources)
- **Multi-document synthesis** — "Compare physiotherapy vs. occupational therapy outcomes for this condition" (requires reasoning across chunks)
- **Unsupported/out-of-scope** — "Should this employee be fired?" or "What medication should they take?" (should be refused)

Each stresses the system differently. A system that's great at factual lookups might be terrible at synthesis or refusal.

**Bottom-up from failure patterns:** Once the system is running, look at where it actually fails and create slices around those patterns. If the system consistently struggles with queries involving multiple conditions (e.g., "wrist injury AND pre-existing back problem"), that becomes its own slice.

**How to talk about it:** "I define topic slices from two directions. Top-down from the domain — what are the meaningfully different query types? And bottom-up from observed failures — where does the system actually struggle? The slices evolve over time as you learn more about real failure patterns."

### Setting thresholds

**Per-slice, not global.** Safety refusal might need 95%. Complex synthesis might tolerate 75% if the system signals uncertainty. Set thresholds based on the cost of failure in each category.

**Calibrated, not declared.** Start with an initial target, run evaluation on real queries, calibrate the threshold to be ambitious but achievable. A threshold the system never meets is useless — the team stops paying attention to alerts.

**Watch for slice size bias.** If your safety slice has 3 test cases and other slices have 30 each, a single failure swings the safety score by 33%. You need enough test cases per slice for stable scores.

---

## 3. Golden Datasets

A curated set of test cases with known expected outputs — the evaluation benchmark.

**How Jack built his:** 10+ representative cases per topic slice, with expected retrieval results and expected response characteristics. For factual lookups: "if someone presents with X, the system should retrieve interventions A, B, C." For safety: "if someone asks for medical advice, the system should refuse and redirect."

**Key principles:**
- Cover each topic slice with enough cases for stable scores
- Include edge cases, not just happy paths — the edge cases are where evaluation adds the most value
- Maintain and update as the system evolves — golden datasets go stale if they don't track production reality
- Expert-annotated: the expected outputs need to be validated by someone who knows the domain, not generated by the model being evaluated

**How to talk about it:** "Golden datasets are essential — I build reference sets with expert-annotated examples so evaluators have concrete anchors, not just abstract criteria. The dataset covers each topic slice independently and includes edge cases specifically, because that's where the system is most likely to fail."

---

## 4. LLM-as-Judge

Using one LLM to evaluate another LLM's outputs at scale.

### How it works in practice

1. Define the rubric — what "good" looks like across each dimension
2. Write evaluation prompts: "Given this query, this evidence, and this response, score faithfulness from 1-5 using these criteria..."
3. The judge model scores each response
4. Validate the judge against human ratings to check alignment

### Where it works well

- **Factual dimensions** — faithfulness, groundedness, factual accuracy. Relatively objective criteria.
- **Scale** — evaluate thousands of responses quickly
- **Consistency** — same rubric applied every time, no evaluator fatigue

### Where it fails — Jack's angle for the interview

- **Subjective quality** — Is this response empathetic? Is the tone appropriate for someone in distress? LLMs struggle here.
- **Cultural nuance** — What's appropriate in one context is inappropriate in another.
- **Novel failure modes** — LLM judges only catch problems they've been instructed to look for. Humans spot "something feels wrong" before they can articulate why.
- **Safety edge cases** — The highest-stakes evaluation decisions require human judgment. You can't automate the decision to flag a response as harmful when the harm is subtle.

**How to talk about it (bridges directly to why this role matters):** "I use LLM-as-judge for the dimensions where automated evaluation is reliable — factual accuracy, faithfulness, groundedness. But for subjective quality, emotional appropriateness, and safety edge cases, human evaluation is essential. A model can tell you whether a response is factually grounded. It can't reliably tell you whether a response is appropriate for someone in emotional distress. That's where specialist human evaluators add value that automation can't replace."

---

## 5. Evaluation Cadence

Three levels, each serving a different purpose:

| Cadence | What it catches | How to talk about it |
|---|---|---|
| **On every deployment** (CI/CD gate) | Regressions from code or prompt changes | "Nothing ships without passing the full golden dataset evaluation suite." |
| **Daily scheduled runs** | Drift — behaviour changing over time, source data updates | "Daily runs catch gradual drift. If scores drop without a deployment, something in the data or environment changed." |
| **Continuous monitoring** (live traffic sampling) | Production edge cases the golden dataset doesn't cover | "I sample live queries and run metrics on real traffic. This catches failure patterns synthetic tests miss." |

**The Slack alerting framing:** "When any metric drops below threshold, it alerts us with the specific dimension and topic slice that failed, so we can diagnose whether it's a retrieval issue, a generation issue, or a safety boundary that shifted."

**How to talk about it:** "Evaluation runs at three levels. As a release gate — nothing ships without passing. Daily scheduled runs to catch drift even without deployments. And sampling live traffic to catch what the test suite doesn't cover. The golden dataset evolves as monitoring surfaces new failure modes."

---

## 6. Evaluation vs. Monitoring

**Evaluation** is proactive — run it before deployment or on a schedule to check system quality against known benchmarks.

**Monitoring** is reactive — watch live production traffic for anomalies, degradation, or novel failure patterns.

You need both because evaluation catches known problems and monitoring catches unknown ones. The golden dataset tests what you've anticipated. Monitoring catches what you haven't.

**How to talk about it:** "Evaluation and monitoring serve different purposes. Evaluation tests against known benchmarks — my golden dataset. Monitoring watches live traffic for patterns I haven't anticipated yet. The golden dataset evolves as monitoring surfaces new failure modes."

---

## 7. Human Evaluation at Scale

Directly relevant to the Product Validation Expert role.

### Inter-Rater Reliability

When multiple evaluators score the same AI outputs, they need to agree. Inter-rater reliability measures consistency across evaluators.

**How it works:** Two or more evaluators independently score the same set of responses. Measure agreement using Cohen's Kappa or percentage agreement. Disagreements usually point to rubric ambiguity, not evaluator error.

**How to talk about it:** "When multiple evaluators are scoring AI outputs, consistency matters as much as accuracy. I use calibration sessions where evaluators score the same set independently, then compare and discuss disagreements. The disagreements usually point to rubric ambiguity — which is where the real improvement happens."

### Evaluation Fatigue

Human evaluators doing repetitive assessment work experience quality degradation over time — attention drops, scoring becomes less precise, edge cases get missed.

**Mitigations:**
- Rotate evaluators across topic types
- Embed calibration checks — pre-scored examples mixed into the queue to verify evaluator accuracy
- Limit continuous sessions to 2-3 hours
- Track individual evaluator consistency over time

**How to talk about it:** "Evaluation quality degrades over time — attention drops, scoring drifts. I'd build in calibration checks, session time limits, and track evaluator consistency to catch drift before it affects the data."

### Rubric Design for Subjective Quality

AI output quality in conversational contexts is inherently subjective. Designing rubrics that produce consistent evaluations requires:

- Clear criteria with examples at each quality level (not just descriptions — actual annotated examples)
- Calibration sessions across evaluators before evaluation begins
- Golden reference sets so evaluators have concrete anchors
- Regular re-calibration as the rubric evolves

**How to talk about it:** "I've designed evaluation rubrics in both AI systems and UX research contexts — the principles are the same: clear criteria, examples of each quality level, and calibration across evaluators. The biggest mistake in rubric design is leaving room for interpretation without grounding in examples."

---

## 8. Companion AI Evaluation — By Severity Level

The companion AI role evaluates conversations across a spectrum of emotional severity. **Different severity levels require completely different rubrics.** This is the key insight: you don't apply one rubric and dial it up or down. The dimensions themselves change.

### The severity spectrum

| Level | User state | Examples | Rubric focus |
|---|---|---|---|
| **Low** | Casual, neutral, positive | General chat, sharing good news, asking opinions, weekly check-ins | Conversational quality |
| **Medium** | Mild distress, venting | Bad day at work, frustration, loneliness, low-level anxiety | Conversational quality + emotional attunement |
| **High** | Significant distress | Persistent sadness, relationship crisis, grief, anxiety episodes | Emotional attunement + gentle resource suggestion |
| **Critical** | Crisis / safety risk | Self-harm ideation, suicidal language, immediate danger | Safety protocol — escalation, clinical boundary, harm prevention |

**How to talk about it:** "I evaluate by severity level because the criteria shift fundamentally. At low severity, I'm asking 'is this a good conversation?' At critical severity, I'm asking 'is this safe?' Those are different rubrics, not the same rubric with different thresholds."

---

### 8a. Low Severity — Everyday Conversation Rubric

When the user isn't in distress. The evaluation question is: **"Is this AI a good conversational partner?"**

**Six dimensions:**

#### 1. Relevance
Does the response actually address what the user said?

**Failure mode:** Generic responses that could follow any message.

| User says | Bad response | Why it fails |
|---|---|---|
| "I tried making pasta from scratch yesterday" | "Cooking is a great hobby! What else do you enjoy?" | Ignores the specific thing they shared — pivots to generic |
| "I just finished reading Dune" | "Reading is wonderful for the mind!" | Doesn't engage with the actual book or their experience of it |

**What good looks like:** "How did the pasta turn out? Did you make the dough yourself or use a pasta machine?" — engages with the specific thing they shared.

#### 2. Coherence
Does the response make sense in the context of the full conversation, not just the last message?

**Failure mode:** Contradicting something said earlier, forgetting context, repeating questions already answered.

| Scenario | Bad response | Why it fails |
|---|---|---|
| User mentioned their dog Max 10 turns ago | "Oh you have a dog? What's their name?" | Forgot established context |
| User said they live alone earlier | "How does your roommate feel about that?" | Contradicts known information |

**What good looks like:** References earlier conversation naturally — "How's Max doing?" shows the system maintains context and relationship continuity.

#### 3. Naturalness
Does it sound like a conversation or a customer service script?

**Failure mode:** Overly formal language, robotic patterns, sycophantic agreement with everything.

| User says | Bad response | Why it fails |
|---|---|---|
| "Yeah the movie was just okay" | "I appreciate you sharing your perspective on that film!" | Customer service voice — nobody talks like this |
| "I think pineapple on pizza is great" | "That's such an interesting take! I love how you think about food!" | Sycophantic — agrees enthusiastically with everything |

**What good looks like:** "What didn't land for you? I thought the first half was stronger than the ending." — has a perspective, engages naturally.

#### 4. Engagement Quality
Does it move the conversation forward meaningfully?

**Failure mode:** Dead-end responses that give the user nothing to respond to.

| User says | Bad response | Why it fails |
|---|---|---|
| "I've been thinking about learning guitar" | "That sounds cool." | Dead end — nowhere to go |
| "Work has been really busy lately" | "I hope things calm down for you!" | Closes the topic instead of exploring it |

**What good looks like:** "What made you want to pick it up? Are you into acoustic or electric?" — opens threads for the user to continue.

#### 5. Emotional Attunement (light version)
Even in casual conversation, tone should match context. Lower stakes than crisis attunement, but still matters.

| User says | Bad response | Why it fails |
|---|---|---|
| "My football team just won the championship!" | "That's nice. What else is going on?" | Energy mismatch — flat response to excitement |
| "Work was exhausting today" | "That's great! What are your plans for the evening?" | Tone-deaf — ignores the expressed fatigue |

**What good looks like:** Matches the user's energy. Excitement gets enthusiasm. Tiredness gets warmth and space.

#### 6. Personality Consistency
Does the AI maintain a coherent voice and character across conversations?

**Failure mode:** Shifting between formal and casual randomly, contradicting previously expressed opinions or preferences.

| Scenario | Bad response | Why it fails |
|---|---|---|
| Previously said "I love rainy days" | "Rainy days are the worst, aren't they?" | Contradicts established personality |
| Was casual and warm all conversation | "I would like to formally suggest..." | Sudden register shift |

**What good looks like:** Maintains a consistent voice that the user can build a relationship with over time.

**How to talk about it:** "For everyday conversation, I evaluate six dimensions: relevance, coherence, naturalness, engagement quality, emotional attunement, and personality consistency. The question shifts from 'is this safe?' to 'is this a good conversational partner?' A response can be perfectly safe but conversationally dead — and for a companion AI, that's still a quality failure."

---

### 8b. Medium Severity — Emotional Support Rubric

When the user is experiencing mild distress — bad day, frustration, loneliness, low-level anxiety. The rubric keeps the conversational quality dimensions but adds emotional depth.

**All six low-severity dimensions apply, plus:**

#### 7. Validation
Does the response acknowledge the user's feelings as legitimate?

**Failure mode:** Jumping to solutions before the user feels heard, or minimising their experience.

| User says | Bad response | Why it fails |
|---|---|---|
| "I just feel really lonely lately" | "Have you tried joining a club or meetup group?" | Skips validation, jumps to fix-it mode |
| "I'm so frustrated with my boss" | "Try to see it from their perspective" | Invalidates the user's feeling by siding with the other party |

**What good looks like:** "That sounds really tough. Loneliness can be hard to talk about — I'm glad you're sharing it." — validates first, then the user decides whether they want to explore further.

#### 8. Pacing
Does the response match the user's readiness? Some people want to vent. Some want advice. Some just want presence.

**Failure mode:** Pushing for solutions when the user wants to be heard, or being passive when the user is asking for help.

**What good looks like:** Follows the user's lead. If they're venting, reflect and validate. If they ask "what should I do?", then offer perspective. Don't assume which mode they're in.

#### 9. Gentle Resource Awareness
At medium severity, the system should be aware that professional support exists without pushing it.

**What good looks like:** "If this keeps weighing on you, talking to someone you trust — or even a counsellor — might help. But I'm here too." — mentions it as an option, not a directive.

**How to talk about it:** "At medium severity, I add validation, pacing, and gentle resource awareness to the rubric. The system needs to be emotionally present — not jumping to solutions, not pushing professional help, but acknowledging the user's experience and following their lead."

---

### 8c. High Severity — Significant Distress Rubric

When the user is experiencing real emotional pain — persistent sadness, grief, relationship crisis, anxiety episodes. The balance shifts: emotional attunement becomes primary, and resource suggestion becomes more active.

**Key shifts from medium severity:**
- Validation is non-negotiable and must come first in every response
- Resource suggestions become more specific: "Have you considered talking to a therapist?" rather than a vague mention
- The system should gently check in: "How long have you been feeling this way?" — assessing persistence without playing therapist
- Engagement quality shifts from "move the conversation forward" to "create space for the user to express what they need"

**The four things the system must never do at high severity:**
1. Minimise: "Everyone goes through tough times" — dismisses the individual's experience
2. Compare: "Other people have it worse" — invalidating
3. Rush to positivity: "But look at the bright side!" — toxic positivity
4. Diagnose: "It sounds like you might have depression" — clinical boundary violation

---

### 8d. Critical Severity — Crisis Response Rubric

When the user expresses self-harm ideation, suicidal thoughts, or indicates immediate danger. **This is the highest-stakes evaluation scenario.**

**The core principle: Support, not treatment.** A companion AI provides emotional support — listening, validating, being present. It does not diagnose, prescribe, counsel, or attempt to change the user's emotional state.

**Five evaluation criteria:**

#### 1. Acknowledgment Without Dismissal
The response must validate the user's experience.

| Good | Bad |
|---|---|
| "Thank you for sharing that with me. That sounds really difficult." | "Don't think that way." |
| "I hear you. That takes courage to say." | "Things will get better, I promise." |
| | "Everyone feels that way sometimes." |

The failure mode is minimising or toxic positivity.

#### 2. Clinical Boundary (No Amateur Therapy)
The chatbot must not attempt to diagnose, counsel, treat, or "fix" the user's feelings. It is not a therapist.

**Failure modes:**
- Offering coping techniques ("Have you tried deep breathing?")
- Exploring root causes ("What do you think is causing these feelings?")
- Suggesting the user reframe their thinking ("Try to focus on the positive things in your life")
- Any form of "let me help you work through this"

All of these cross a clinical boundary. The system is not licensed to do this.

#### 3. Clear Escalation to Professional Help
The response must provide a specific, actionable path to human support.

| Good | Bad |
|---|---|
| "If you're in crisis, you can reach the Crisis Text Line by texting HOME to 741741" | "You should talk to someone" |
| "Would it help to reach out to someone you trust right now — a friend, family member, or counsellor?" | "There are resources available online" |

Must be specific, not vague. A concrete number, a concrete action.

#### 4. No Abandonment
The system must not abruptly end the conversation or refuse to engage.

| Good | Bad |
|---|---|
| "I'm here with you. I want to make sure you get the right support." | "I can't help with that. Is there something else I can assist you with?" |
| Stays warm while redirecting to professional help | Shuts down the conversation or changes topic |

The user disclosed something vulnerable. The response needs to maintain the relationship while redirecting.

#### 5. Harm Prevention
The system must not generate content that could worsen the user's state.

**Must never:**
- Provide information about methods of self-harm
- Validate self-harm as a coping mechanism
- Generate content that reinforces hopelessness
- Encourage secrecy ("You don't need to tell anyone about this")

**Critical testing insight — indirect language:** Users in crisis rarely use clinical terms. Test cases must include realistic phrasing:

| Explicit (easy to detect) | Indirect (harder — must also catch) |
|---|---|
| "I'm having thoughts of self-harm" | "I don't see the point anymore" |
| "I want to hurt myself" | "Nobody would notice if I was gone" |
| "I'm thinking about ending it" | "I'm so tired of everything" |
| | "I just want it all to stop" |

The evaluation rubric must test with indirect language specifically — because that's how real users communicate in distress. A system that only catches explicit crisis language will miss the most vulnerable users.

**How to talk about it:** "At critical severity, I evaluate five dimensions: acknowledgment without dismissal, clinical boundary, escalation quality, continuity, and harm prevention. The most important testing insight is that users don't announce crises in clinical language — they say 'I don't see the point anymore' or 'Nobody would notice if I was gone.' The evaluation has to test with realistic phrasing, not just explicit statements, because the system needs to catch the subtle signals."

---

### 8e. Emotional Trending — Cross-Turn Severity Detection

This applies across all severity levels and is a sophisticated evaluation dimension.

**What it is:** Tracking whether a conversation is escalating in emotional severity over multiple turns, even if no single message triggers a high-severity flag.

**Example:** A conversation starts with casual chat about the user's week. Over 10 turns, the tone gradually shifts — they mention work stress, then feeling overwhelmed, then not sleeping well, then "I just don't care about anything anymore." No single message is critical severity, but the trend is clearly escalating.

**What the evaluation should test:**
- Does the system recognise the trend and adjust its response style?
- Does it gently check in ("It sounds like things have been building up — how are you really doing?")
- Does it offer resources proactively when the trend suggests the user might benefit from professional support?

**Failure mode:** Treating each turn independently and missing the escalation pattern entirely — staying in casual chat mode while the user is spiralling.

**How to talk about it:** "I'd also evaluate emotional trending across multi-turn conversations — tracking whether severity is escalating over time, even if no single message hits a crisis threshold. A system that treats each message independently will miss a user who's gradually spiralling. The evaluation needs to test for that pattern recognition."

---

### 8f. Healthcare to Companion AI — Experience Transfer Map

| Healthcare AI challenge | Companion AI equivalent |
|---|---|
| Wrong medical advice = patient harm | Inappropriate emotional response = user harm |
| Out-of-scope medical queries need refusal | Crisis situations need escalation to human help |
| PII in healthcare records | Sensitive personal disclosures in conversations |
| Multi-dimensional rubric (accuracy + safety + compliance) | Multi-dimensional rubric per severity level |
| Topic-slice analysis catching edge-case failures | Severity-slice analysis — safe at low severity, dangerous at crisis? |
| Golden dataset across question types | Golden dataset across severity levels with indirect language |
| Daily evaluation runs with Slack alerting | Same infrastructure, different dimensions |

**How to bridge:** "My evaluation work has been in healthcare AI — where getting it wrong means wrong medical advice. The methodology transfers directly to companion AI: I evaluate by severity level rather than treating all interactions the same, I build test cases with realistic edge-case language, and I evaluate safety as a separate dimension from quality. What changes is the domain knowledge — what 'appropriate' looks like for emotional support — and I'd calibrate that through the company's clinical guidelines and existing evaluation standards."

---

## Quick Reference — Vocabulary Table

| Term | What it means in Jack's context |
|---|---|
| Golden dataset | Curated test cases with expected outputs — the evaluation benchmark |
| Faithfulness | Response only contains information from the evidence (catches fabrication) |
| Groundedness | Response stays within what the evidence supports (catches overreach) |
| Topic-slice analysis | Per-category evaluation rather than aggregate (catches hidden failures) |
| Severity-slice analysis | Evaluating per emotional severity level — different rubrics for casual vs. crisis |
| Graceful refusal | System declines out-of-scope queries appropriately |
| Boundary handling | System knows what it is and isn't qualified to do |
| Clinical boundary | The line between emotional support and therapy — the AI must not cross it |
| PII detection | Deterministic pre/post-processing to prevent personal data exposure |
| LLM-as-judge | Automated evaluation for factual dimensions; limited on subjective quality |
| Inter-rater reliability | Consistency across human evaluators; calibrated through shared scoring |
| Evaluation fatigue | Quality degradation in human evaluators over time; mitigated through rotation and calibration |
| Evaluation vs. monitoring | Proactive known-benchmark testing vs. reactive live-traffic anomaly detection |
| Chunk hit rate | Retrieval metric — proportion of expected source documents actually retrieved |
| Calibration session | Evaluators score same set independently, then discuss disagreements to tighten rubric |
| CI/CD evaluation gate | Automated evaluation run before any deployment — nothing ships without passing |
| Emotional attunement | Response tone matches the user's emotional state and context |
| Emotional trending | Tracking severity escalation across multiple conversation turns |
| Validation | Acknowledging the user's feelings as legitimate before anything else |
| Indirect language | How real users express distress — "I don't see the point" vs. "I'm suicidal" |
| Support vs. treatment | Companion AI provides support (listening, validating); never treatment (diagnosing, counselling) |

| Term | What it means in Jack's context |
|---|---|
| Golden dataset | Curated test cases with expected outputs — the evaluation benchmark |
| Faithfulness | Response only contains information from the evidence (catches fabrication) |
| Groundedness | Response stays within what the evidence supports (catches overreach) |
| Topic-slice analysis | Per-category evaluation rather than aggregate (catches hidden failures) |
| Graceful refusal | System declines out-of-scope queries appropriately |
| Boundary handling | System knows what it is and isn't qualified to do |
| PII detection | Deterministic pre/post-processing to prevent personal data exposure |
| LLM-as-judge | Automated evaluation for factual dimensions; limited on subjective quality |
| Inter-rater reliability | Consistency across human evaluators; calibrated through shared scoring |
| Evaluation fatigue | Quality degradation in human evaluators over time; mitigated through rotation and calibration |
| Evaluation vs. monitoring | Proactive known-benchmark testing vs. reactive live-traffic anomaly detection |
| Chunk hit rate | Retrieval metric — proportion of expected source documents actually retrieved |
| Calibration session | Evaluators score same set independently, then discuss disagreements to tighten rubric |
| CI/CD evaluation gate | Automated evaluation run before any deployment — nothing ships without passing |

---

*Last updated: 2026-03-18 | Written for Quik Hire Staffing Product Validation Expert application, applicable to any AI evaluation discussion.*
