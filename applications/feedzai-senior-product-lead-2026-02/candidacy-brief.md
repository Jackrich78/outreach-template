# Feedzai Senior Product Lead - Interview Preparation

**Role:** Senior Product Lead (Agentic AI)
**Company:** Feedzai - AI-native fraud/risk platform ($2B valuation)
**CV Submitted:** 2026-02-08
**Recruiter:** Andy at MERJE (via Jimmy referral)

---

## 📝 CV REFINEMENT SESSION LEARNINGS

### What We Did (2026-02-08):

1. ✅ **Honest metrics framing**
   - Changed "£100M revenue stream" → "1% revenue growth for clients"
   - Truthful, defensible number based on actual performance

2. ✅ **Ruthless cutting**
   - Removed Birds Eye (10 years old, pre-PM)
   - Removed Telsonic UK (10 years old, engineering)
   - Removed Solar Energy course (not relevant)
   - Cut UX Researcher role bullets (8 years old, kept title only)
   - Reduced Ocado from 17 → 13 bullets

3. ✅ **Added relevant learning**
   - CS50 Introduction to Building with AI Systems (2023)
   - CS50 Introduction to Computer Science (2023)
   - **Huge differentiator** - shows technical depth

4. ✅ **Tightened language**
   - Removed AI-sounding phrases: "architecting", "championing", "evidence-based decision-making", "demonstrating measurable impact"
   - Made language more direct and active
   - Used your natural voice vs. corporate speak

5. ✅ **Made metrics concrete**
   - 30% faster development (design system)
   - £3.50 basket size increase (checkout)
   - 15% page load improvement (web platform)
   - 1% revenue growth for clients (programmatic advertising)

6. ✅ **Balanced ATS keywords with readability**
   - Hit 15+ target keywords from research
   - Avoided keyword stuffing
   - Wrote for humans first, ATS second

### Key Principles Applied:

- **Honesty over inflation** - If you can't defend it in an interview, don't put it on the CV
- **Relevance over length** - Better 1.75 pages of gold than 2 pages with filler
- **Concrete over vague** - Metrics > buzzwords
- **Recent over dated** - Cut pre-PM work older than 8 years
- **Your voice over AI** - Direct, active language that sounds like you

---

## 🎯 INTERVIEW PREP - KEY TALKING POINTS

### 1. YOUR KILLER DIFFERENTIATOR: Production Agentic AI

**Why it matters:**
Most product leaders at this level have only *read about* agentic AI. You've *built it* in production.

**What to prepare:**

#### Specific SherpasDurden Examples:
- What systems did you build? (Be ready with 2-3 concrete client projects)
- What agents/tools did you orchestrate?
- What were the challenges going from prototype to production?
- What failure modes did you encounter? How did you solve them?

#### Technical Depth to Show:
- **Multi-agent orchestration:** How agents work together, hand off tasks, share context
- **Tool integration:** How agents call external APIs, databases, internal systems
- **Guardrails:** How you prevent loops, hallucinations, runaway costs, off-topic responses
- **Observability:** How you monitor agent behavior, track decision chains, debug failures

#### The Gap You Bridge:
"Most PMs know agents conceptually. I know what breaks when you ship them to real users—and how to fix it."

**Expected interview question:**
> "Tell me about your experience with agentic AI."

**Your answer framework:**
> "At SherpasDurden, I architect production agentic AI systems for B2B clients. For example, [specific client/use case], where we built [multi-agent workflow] that autonomously [task], reducing [metric] by X%. The hardest part wasn't the AI—it was the orchestration, guardrails, and observability to make it reliable in production. [Specific challenge story]. That's the gap I bridge—between experimental AI and systems that actually ship."

---

### 2. APPLYING AGENTIC AI TO FRAUD DETECTION

**Why it matters:**
They need someone who can translate agentic AI into fraud operations. This is the core of the role.

**Your Three-Phase Vision:**

#### Phase 1 - Copilot (Low Risk, High Value)
- **What:** Agent assists analysts in Case Manager
- **How:** Answers questions, surfaces relevant data, explains decisions
- **Value:** Reduces analyst time per case, improves consistency
- **Metric:** Time saved per investigation

#### Phase 2 - Investigator (Medium Risk, High Value)
- **What:** Agent pre-investigates every alert before human review
- **How:** Gathers evidence, builds dossier, flags key patterns
- **Value:** Analysts only verify, don't investigate from scratch
- **Metric:** MTTR (Mean Time to Resolve) reduction

#### Phase 3 - Autonomous (High Risk, Highest Value)
- **What:** Agent auto-closes clear false positives, auto-freezes obvious fraud
- **How:** Deterministic rules + ML confidence thresholds + human-in-the-loop for gray area
- **Value:** Touchless resolution for 60-70% of alerts
- **Metric:** Touchless rate, analyst efficiency, customer impact

**Key Metrics to Use:**

| Metric | Industry Baseline | Target with Agents |
|--------|-------------------|-------------------|
| False Positive Rate | 90-95% | 70-80% |
| MTTR per Case | Hours | Minutes |
| Touchless Rate | 10-20% | 60-70% |
| Cases per Analyst/Day | 20-30 | 50-80 |

**The North Star Metric:** **Touchless Rate**
Every percentage point of touchless rate directly impacts unit economics. This is what you optimize for.

**Expected interview question:**
> "How would you apply agentic AI to fraud operations?"

**Your answer:**
> "The opportunity is moving from *Detection* to *Resolution*. Today, Pulse flags suspicious activity, humans investigate. Tomorrow, agents investigate autonomously.
>
> I'd approach this in three phases:
>
> **Phase 1 - Copilot:** Agents in Case Manager answer analyst questions, surface relevant data. Low risk, immediate value.
>
> **Phase 2 - Investigator:** Agents pre-investigate every alert, build an evidence dossier. Analysts verify instead of investigating from scratch. This is where MTTR drops from hours to minutes.
>
> **Phase 3 - Autonomous:** Agents auto-close obvious false positives, auto-freeze clear fraud, humans handle the gray zone. Target 60-70% touchless rate.
>
> Success isn't just accuracy—it's **touchless rate** as the North Star. Every percentage point impacts unit economics directly. I'd measure MTTR reduction, analyst satisfaction, and false positive rate alongside detection accuracy."

---

### 3. RESPONSIBLE AI IN A REGULATED ENVIRONMENT

**Why it matters:**
Fraud decisions affect people's accounts. Fully autonomous decisions face legal challenges. EU AI Act classifies fraud detection as "high-risk AI."

**Regulatory Context You Need to Know:**

#### GDPR Article 22
- **What:** Right not to be subject to fully automated decisions with "legal effects"
- **Why it matters:** Fraud blocks on accounts/transactions ARE legal effects
- **Requirement:** Ability to obtain human intervention, express point of view, contest decision
- **Your framing:** "Human-in-the-loop isn't a limitation—it's a legal requirement and a design feature"

#### EU AI Act (2024-2026)
- **Classification:** Financial fraud detection = **high-risk AI**
- **Requirements:** Explainability, human oversight, bias monitoring, conformity assessments
- **Fines:** Up to €35M or 7% global turnover for prohibited practices
- **Your angle:** "This creates a moat for well-designed systems. Competitors who ignore this will face regulatory challenges."

#### Model Risk Management for Agents
Traditional MRM validates model accuracy. For agents, you also need:
- **Agent behavior validation** - Decision pathway correctness, not just outcome accuracy
- **Prompt injection resistance** - Adversarial prompts become model risk
- **Composability risk** - Multiple agents interacting can produce emergent behaviors
- **Behavioral drift monitoring** - Agent strategy drift, not just model drift
- **Kill switches** - Immediate disable if anomalous behavior detected

**Feedzai's TRUST Framework:**

| Pillar | Meaning | Your Experience |
|--------|---------|-----------------|
| **T - Transparent** | Clear explanations, data traceability, AI disclosure | "I build agents with reasoning chains and audit trails" |
| **R - Robust** | Consistent performance, adaptability, monitoring | "I implement agent observability dashboards" |
| **U - Unbiased** | Fair decisions, inclusive design, bias detection | "I understand why Fairband is a product feature, not compliance" |
| **S - Secure** | Data protection, adversarial resilience | "I use threat modeling for agent security" |
| **T - Tested** | Continuous testing, validation, improvement | "I build evaluation frameworks for agent reliability" |

**Your Experience:**
- SherpasDurden: GDPR-compliant AI for EU healthcare
- SherpasDurden: EU AI Act planning and readiness
- CS50 AI Systems: Understanding of how AI systems work under the hood
- Understanding of human-in-the-loop as a feature, not a limitation

**Expected interview question:**
> "How do you handle AI reliability in a regulated environment?"

**Your answer:**
> "I'd apply Feedzai's own TRUST framework. Every agent decision needs:
>
> - **Transparent:** A reasoning chain I can audit
> - **Robust:** Consistent performance under adversarial conditions
> - **Unbiased:** Passes Fairband bias checks
> - **Secure:** Resilient to data poisoning and prompt injection
> - **Tested:** Continuously evaluated against ground truth
>
> At SherpasDurden, we build GDPR-compliant AI systems with human-in-the-loop by design. It's not a limitation—it's a legal requirement under GDPR Article 22 and the EU AI Act. And it's actually a competitive moat. Well-designed human-in-the-loop systems are more reliable AND more defensible than fully autonomous ones.
>
> I'd implement 'deterministic sandwiches'—the LLM reasons, but the action space is constrained by deterministic code. This gives you explainability and safety."

---

### 4. LEADING 15 PMs AT SCALE

**Why it matters:**
You led 5 PMs at Ocado. They want someone to lead 15 PMs. You need to show how you'd scale.

**Your Scaling Arguments:**

#### 1. Leadership Principles Scale
- You led 5 PMs + managed 25 engineers + worked with international C-suite stakeholders
- The number changes, the principles don't: clear vision, trust, autonomy, alignment

#### 2. Create Shared Frameworks
**Your Agent Architecture Framework concept:**
- Standardized patterns for agent memory, tool use, guardrails, evaluation
- Prevents 15 PMs from reinventing the wheel 15 different ways
- Example: "At Ocado, I built a design system that gave teams shared components. Same principle—shared toolkit, preserved autonomy."

#### 3. Strategic Alignment Through OKRs
- You implemented OKRs at Ocado across multiple teams
- Connected team-level work to C-suite priorities
- "I'd do the same here: Create a clear agent strategy, then each PM owns a piece with their own OKRs"

#### 4. Coaching and Mentoring
- You recruited and mentored PMs at Ocado
- Built a culture of data-driven decisions and continuous improvement
- "I focus on coaching principles, not micromanaging execution"

#### 5. Change Management Experience
- You led a 6-team re-org at Ocado
- Pivoted teams to a new mission focused on platform excellence
- "I've led teams through ambiguity and transformation before"

**Expected interview question:**
> "How would you manage 15 PMs through this transformation?"

**Your answer:**
> "I'd create a shared **Agent Architecture Framework**—standardized patterns for orchestration, tool integration, guardrails, and evaluation. This prevents 15 PMs from solving the same problems 15 different ways.
>
> At Ocado, I did something similar when I implemented OKRs and a design system across multiple teams. I gave people a shared language and toolkit while preserving autonomy. The framework wasn't prescriptive—it was opinionated defaults that you could override with justification.
>
> For 15 PMs, I'd focus on:
> 1. **Clear vision:** Where are we going with agentic AI? What's the 3-phase roadmap?
> 2. **Strategic alignment:** OKRs connecting each PM's work to the vision
> 3. **Shared toolkit:** Architecture patterns, evaluation frameworks, best practices
> 4. **Coaching culture:** Teach principles, not solutions
> 5. **Ruthless prioritization:** Not every PM builds an agent—some enable others
>
> The number is bigger, but the principles are the same as when I led 5 PMs: clarity, trust, autonomy, and alignment."

---

### 5. BRIDGING YOUR GAPS

**Gap 1: No Fraud / Financial Services Experience**

**The Gap:**
- You have e-commerce, ad-tech, SaaS experience
- No direct fraud detection, AML, or financial crime experience

**Your Bridge:**
> "I'm a **fast domain learner**—I went from UX research to platform PM to ad-tech to AI agency in progressive moves. Each time, I ramped up on a new domain quickly.
>
> Risk management in ad-tech (brand safety, fraud prevention, programmatic auctions) shares DNA with financial fraud—both are about **real-time decisioning under uncertainty**. At Ocado, I led technical risk assessment for the quick commerce initiative, protecting the core revenue stream.
>
> I understand the fundamentals: false positives vs. false negatives, precision vs. recall, the cost of being wrong. The domain knowledge—fraud typologies, AML regulations—I can learn. The product leadership and AI expertise I bring are harder to teach."

**What to emphasize:**
- You've changed domains successfully before
- Risk management experience (quick commerce, ad-tech)
- Ability to learn complex domains quickly
- Product leadership and AI skills are the hard part

---

**Gap 2: 5 PMs → 15 PMs (Scale)**

**The Gap:**
- You led 5 PMs at Ocado
- They want someone to lead 15 PMs

**Your Bridge:**
> "I led 5 PMs, but I also managed 25 engineers, worked with C-suite at multinational retailers, and coordinated across international teams. The **leadership principles scale**.
>
> What changes at 15 PMs: You need stronger frameworks, clearer communication, and more delegation. What doesn't change: Vision, trust, autonomy, alignment.
>
> I'd focus on building the **Agent Architecture Framework** to create leverage—so 15 PMs can move fast without constant coordination. And I'd implement OKRs to maintain strategic alignment without micromanaging."

---

**Gap 3: No Federated Learning / Feedzai IQ Experience**

**The Gap:**
- Feedzai IQ (federated network intelligence) is a key differentiator
- You have no hands-on federated learning experience

**Your Bridge (Curiosity + Learning):**
> "I don't have hands-on federated learning experience, but I understand the **value of network effects** in fraud detection. Feedzai IQ's TrustScore across institutions creates a moat—4x fraud detection, 50% fewer alerts per your case studies.
>
> I'm excited to learn how to **product-ize federated intelligence**. The technical implementation is complex, but the product challenge is: How do you get institutions to share data? What's the incentive structure? How do you prove the ROI?
>
> That's where my platform product experience comes in—I've built multi-tenant platforms where value increased with network size. The same principles apply."

**What to emphasize:**
- Understand the value proposition (network effects, privacy-preserving)
- Product-ization challenge, not just technical challenge
- Platform experience with network effects (OSP serving multiple retailers)
- Willingness to learn the technical details

---

### 6. CONCRETE STAR STORIES TO PREPARE

You'll get behavioral questions. Have 7-10 STAR stories ready:

#### Story 1: Production Agentic AI System (SherpasDurden)
**Situation:** Client needed to automate [workflow] but traditional automation was too rigid
**Task:** Design and ship a production agentic AI system
**Action:** [What you built - multi-agent architecture, guardrails, observability]
**Result:** [Metric improvement, client outcome, lessons learned]

#### Story 2: £3.50 Basket Size Increase (Ocado Mobile)
**Situation:** Checkout was rigid, couldn't adapt to different client needs
**Task:** Build a configurable checkout that worked across international markets
**Action:** [How you designed it, what made it configurable, how you validated]
**Result:** £3.50 basket size increase, reduced roadmap complexity

#### Story 3: 1% Revenue Growth (Ocado Programmatic)
**Situation:** Advertising was an untapped revenue stream
**Task:** Build and scale a programmatic advertising platform
**Action:** Led 5 PMs, selected Criteo, integrated partners, optimized decisioning
**Result:** Consistently drove 1% revenue growth for multinational retail clients

#### Story 4: 30% Development Speed (Ocado Design System)
**Situation:** Teams were reinventing UI components, slowing down development
**Task:** Create reusable design system for mobile apps
**Action:** [How you built it, got adoption, measured impact]
**Result:** 30% faster development, improved consistency across platform

#### Story 5: OKR Implementation (Ocado)
**Situation:** Teams weren't aligned to business priorities
**Task:** Implement OKRs across product and engineering
**Action:** [How you got C-suite buy-in, rolled it out, overcame resistance]
**Result:** Strategic alignment, clearer priorities, better outcomes

#### Story 6: 6-Team Re-Org (Ocado)
**Situation:** Organization wasn't structured for platform excellence
**Task:** Re-organize 6 teams to new mission
**Action:** [How you led the transformation, communicated vision, managed change]
**Result:** [Team outcomes, platform improvements, culture shift]

#### Story 7: Technical Risk Assessment (Quick Commerce)
**Situation:** C-suite wanted to launch same-day commerce, high stakes
**Task:** Assess technical risk and protect core revenue stream
**Action:** [Deep analysis, identified dependencies, presented options]
**Result:** De-risked initiative, got C-suite buy-in, protected revenue

#### Story 8: GDPR-Compliant AI (SherpasDurden)
**Situation:** Client needed AI system for EU healthcare (regulated environment)
**Task:** Build GDPR-compliant agentic AI
**Action:** [How you implemented privacy safeguards, human-in-the-loop, explainability]
**Result:** [System shipped, compliant, client outcome]

#### Story 9: Overcoming Failure / Lesson Learned
**Situation:** [Something that didn't go as planned]
**Task:** [What you were trying to achieve]
**Action:** [What went wrong, how you adapted]
**Result:** [What you learned, how it changed your approach]

**Prepare these with specifics:** Numbers, names, timelines, challenges, outcomes.

---

## 🎤 QUESTIONS TO ASK THEM

Show you've done your homework. Ask smart, strategic questions:

### About the Product / Role:

1. **"What's been the internal reaction to ScamAlert? How are you measuring its success?"**
   - Shows you know their first GenAI agent product (launched Mar 2025)
   - Opens discussion about what worked, what didn't, what they'd do differently

2. **"How is the product team structured—by product area (Pulse, Case Manager, Genome) or by capability (AI Platform, RiskOps)? Where does this role sit?"**
   - Shows you're thinking about org design
   - Helps you understand your scope and reporting line

3. **"Where does Pedro Bizarro's Research team end and Product begin? How do you manage that boundary?"**
   - Shows you know the leadership (Pedro = Chief Science Officer, co-founder)
   - Probes a common tension in AI companies (research vs. product)

4. **"What are the biggest challenges in moving from ML models to agentic systems? Where are you getting stuck?"**
   - Technical curiosity
   - Opens up a real conversation about challenges you'd inherit

5. **"How does the ECB digital euro contract affect your product priorities for the next 12 months?"**
   - Shows you know about their strategic wins (€237M contract)
   - Understand how regulatory/government work changes the roadmap

### About Success / Expectations:

6. **"What does success look like for this role in the first 6 months? First year?"**
   - Classic question, but important
   - Helps you understand if expectations are realistic

7. **"What's the biggest gap you're trying to fill with this hire?"**
   - Gets at what they're really looking for
   - Helps you emphasize relevant experience

8. **"How do you balance building new GenAI capabilities vs. improving the core platform?"**
   - Shows you understand the classic innovator's dilemma
   - Relevant for a company with a mature product + new AI bet

### About Culture / Team:

9. **"How distributed is the product team? How do you maintain alignment across geographies?"**
   - Role is remote, Europe-preferred
   - Important to understand if it's truly distributed or if you'll be an outlier

10. **"What's the tenure of the current PM team? Are there PMs who've been here 5+ years, or is it a newer team?"**
    - Helps you understand culture, retention, institutional knowledge

### Red Flags to Listen For:

- Vague answers about success metrics
- "We're still figuring out the strategy" (after a $75M raise at $2B valuation?)
- Lack of clarity on who you'd report to
- Tension between research and product teams that isn't being managed

---

## 💪 YOUR POSITIONING SUMMARY

### What Makes You Different:

✅ **You've BUILT production AI agents** (not just talked about them)
✅ **You have technical depth** (CS50, hands-on architecture)
✅ **You have platform thinking** at scale (OSP, multi-tenant, international)
✅ **You have team leadership** experience (5 PMs, 25 engineers, C-suite stakeholders)
✅ **You have data-driven** track record (concrete metrics, measurable outcomes)
✅ **You understand responsible AI** (GDPR, EU AI Act, human-in-the-loop)

### What You're Betting On:

- You can learn fraud domain quickly (you've changed domains before successfully)
- Leadership principles scale (5 PMs → 15 PMs is manageable with frameworks)
- Your production AI experience is rare and valuable (most PMs at this level don't have it)
- Feedzai needs someone who can execute, not just strategize

### The Narrative:

> "I'm a product leader who builds AI systems that actually ship. Most PMs at this level have read about agentic AI. I've architected it, shipped it, and dealt with what breaks in production.
>
> At SherpasDurden, I build production agentic AI for B2B clients. At Ocado, I led teams that delivered measurable outcomes—1% revenue growth, 30% faster development, £3.50 basket increases.
>
> I don't have fraud experience, but I have risk management experience, platform thinking, and a track record of learning complex domains quickly. What I bring is hard to teach: the ability to translate agentic AI from concept to reliable, production systems. The fraud domain knowledge I can learn."

---

## 📚 KEY PHRASES TO USE NATURALLY

**On Agentic AI:**
- "The gap between demo and production"
- "Orchestration, guardrails, observability"
- "Multi-agent workflows with deterministic sandwiches"
- "Shipping production-ready systems, not just prototypes"

**On Fraud:**
- "Moving from Detection to Resolution"
- "Touchless rate as the North Star metric"
- "Phase 1: Copilot, Phase 2: Investigator, Phase 3: Autonomous"
- "False positive reduction is table stakes, analyst efficiency is the real unlock"

**On Responsible AI:**
- "Human-in-the-loop isn't a limitation—it's a legal requirement and a feature"
- "GDPR Article 22 makes meaningful human oversight mandatory for fraud decisions"
- "The TRUST framework isn't compliance theater—it's a product differentiator"
- "Model risk management for agents is fundamentally different than for models"

**On Leadership:**
- "Agent Architecture Framework to create leverage"
- "Leadership principles scale, the number doesn't change them"
- "Strategic alignment through OKRs, autonomy through shared frameworks"
- "I coach principles, not solutions"

**On Platform Thinking:**
- "RiskOps treats risk management as a continuous operational capability, not a compliance checkbox"
- "Network effects in fraud detection create a moat"
- "Multi-tenant platform thinking—what works for one client should work for all, with configuration"

---

## 🚀 NEXT STEPS

1. ✅ **CV sent to recruiter** (2026-02-08)
2. ⏳ **Wait for recruiter response** - Should hear back within 1 week
3. 📞 **Recruiter screening call** - Expect 20-30 minutes, high-level fit
4. 🎯 **Prepare STAR stories** - Write out 7-10 detailed stories with metrics
5. 📖 **Re-read research brief** - `implied-requirements-feedzai.md` (refresh before interviews)
6. 🧠 **Mock interview practice** - Rehearse the 3-phase fraud vision and TRUST framework

**When recruiter calls:**
- Express enthusiasm for the role and company
- Ask about timeline and interview process
- Confirm salary range aligns (£150k+ expected)
- Ask about next steps

**Good luck! You've got this.** 🎯

---

**Last Updated:** 2026-02-08
**Status:** CV submitted, awaiting recruiter response
