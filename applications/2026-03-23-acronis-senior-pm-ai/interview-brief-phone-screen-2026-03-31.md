# Interview Brief: Acronis — Senior Product Manager - AI

**Application:** `applications/2026-03-23-acronis-senior-pm-ai/`
**Stage:** Phone-screen (recruiter)
**Date/Time:** 2026-04-01 (time TBC)
**Format:** Video/Phone (confirm with recruiter)
**Interviewer:** Mihaela Contescu, Global Talent Acquisition @ Acronis
**Prepared:** 2026-03-31

> **How this document works:** Read the positioning reminder and company recap before the call.
> Review your STAR stories section the night before. Practice your opening statement aloud.
> This is distinct from `candidacy-brief.md` -- that's the application argument; this is stage-specific performance prep.

---

## My Positioning for This Stage

> "AI product leader who has built and deployed production agentic systems in regulated industries, with platform-level thinking honed by owning a £100M eCommerce platform serving multinational clients."

**Killer differentiator:** Most AI PM candidates have either traditional PM experience or hands-on AI knowledge. Jack has both -- built and deployed production multi-agent systems, RAG, voice agents, and AI evaluation frameworks in regulated industries, while also having led a 35-person product organisation at enterprise scale. The AI Workflow Starter repo is externally verifiable proof.

**Opening statement (90 seconds -- practice aloud):**

> I'm co-founder of SherpasDurden, a 3-person specialist AI consultancy working in regulated industries -- healthcare and insurance. I design and deploy production agentic AI systems: multi-agent orchestration frameworks, RAG knowledge bases, voice agents with tool calling, and AI evaluation pipelines. These are running in production for paying clients, delivering outcomes like 60% cost reductions and doubled specialist throughput.
>
> Before that, I was Group Product Manager at Ocado Technology in Barcelona, where I led 4 product teams -- about 35 people -- and owned a £100M/year eCommerce monetisation platform. The thread through my career is building the product infrastructure that other teams couldn't figure out -- design systems, evaluation frameworks, platform capabilities that scale beyond a single product.
>
> What drew me to this role specifically is the platform mandate. Acronis isn't looking for someone to bolt AI features onto existing products -- the role describes building AI as a foundational platform capability that powers the Cyber Protect Platform. That's the work I find most interesting, and it's what I've been doing at two different scales.

**Coaching note:** Don't over-explain the consultancy. "3-person specialist consultancy, regulated industries" is the framing -- then immediately go to what you build and the outcomes. Watch for the temptation to justify leaving Ocado; it's a deliberate career move, not something to defend. Keep the opening under 90 seconds -- if it feels long, cut the middle paragraph to one sentence.

---

## Company & Role Recap

*Use these naturally in conversation -- don't recite them. 2-3 facts per interview is right.*

**5 facts Jack must know cold:**

1. **AI adoption at scale:** 80% of Acronis employees use AI tools weekly. 300+ R&D engineers use AI coding tools, generating ~2M lines of code with measurable productivity gains. The engineering org is already AI-literate.
2. **What Acronis does:** Global leader in cyber protection -- natively integrated cybersecurity + data protection + endpoint management platform. Swiss-headquartered, 1,800+ employees, 20,000+ MSP partners protecting 750,000+ businesses in 150 countries.
3. **Sep 2025 strategic pivot:** Sharpened focus on MSPs and corporate IT/OT customers. Sunset the US Federal subsidiary to concentrate investment. The AI PM role builds capabilities for a well-defined customer segment.
4. **AI products already live:** An AI chat assistant answering product and sales questions 24/7 in multiple languages. AI-based threat detection in True Image 2026. The AI PM inherits momentum, not a blank slate.
5. **Barcelona connection:** MSP Global 2024 conference was held in Barcelona. The Barcelona office is an active hub for Acronis engineering and product.

**What they're actually hiring for (beyond the JD):**
- Building AI as a horizontal platform capability -- shared AI services that other product teams consume, not a single AI feature
- Someone who can operate across the AI product portfolio (Glassdoor: "expect to work across 2-3 roles")
- Technical credibility: the interview process explicitly prohibits AI tools -- they want someone who genuinely understands AI, not someone who can prompt well

---

## STAR Stories for This Stage

### Story 1: story-015 — Multi-Agent Systems: GDPR Compliance Research Acceleration
**Trigger questions:** "Tell me about yourself" / "What's your experience with AI/LLMs?" / "Give me an example of building an AI product"

**S:** Complex compliance research tasks (GDPR, EU AI Act) required week-long manual effort. Single-agent AI workflows couldn't handle multi-step reasoning and specialist output requirements.

**A:** I architected a reusable multi-agent system using Claude Code subagents with specialist roles -- dedicated agents for deep research, implementation planning, and presentation generation. I designed the orchestration layer enabling agent handoffs, implemented context management confining each agent's scope, and evolved the architecture through four iterations (Custom GPTs to Make to N8N to Claude Code subagents) based on what I learned about performance and reusability at each stage.

**R:** Compressed compliance research from approximately one week of manual work to one hour of agent-assisted output. Applied the framework across 3-4 client projects. Open-sourced the reusable framework as AI Workflow Starter on GitHub.

**Coaching note:** This is your strongest opening story for Acronis because it hits multi-agent orchestration, production AI, and reusable platform thinking in one answer. Lead with the outcome ("one week to one hour"), then the architecture, then the open-source signal. If they dig deeper, talk about why you evolved through four architectures -- each solved a specific limitation.

**Dig-deeper predictions:**
- "Why did you move from N8N to Claude Code subagents?" -- Context management. N8N is great for linear workflows but struggles with specialist-agent context isolation.
- "What does '60-80% completion' mean?" -- The system produces structured outputs that need human review before client delivery. That's by design -- human-in-the-loop for quality in regulated industries.

---

### Story 2: story-016 — AI Evaluation Framework: Production-Ready RAG System
**Trigger questions:** "How do you ensure AI quality?" / "Tell me about a complex technical initiative" / "How would you approach AI reliability?"

**S:** RAG agent for a Dutch occupational health provider lacked an evaluation framework, creating risk for production deployment. Without systematic quality measurement, regression risks and GDPR compliance violations threatened reliability.

**A:** I architected a multi-dimensional evaluation pipeline. Structured golden datasets across four question buckets -- factual lookups, policy nuances, multi-document synthesis, and edge cases -- to test distinct failure modes rather than aggregate performance. Layered evaluation across retrieval (chunk hit rate), generation (faithfulness and groundedness), and safety (graceful refusal for out-of-scope queries). Set risk-tiered release gates tracking topic-slice performance, not just averages, because a system can score 90% overall and still fail on the cases that matter most.

**R:** Achieved consistent 85-90% performance per evaluation category. Prevented PII leakage through automated guardrails. Enabled confident production deployment with measurable quality guarantees and regression prevention.

**Coaching note:** This maps directly to the JD's "AI evaluation strategies ensuring quality and reliability." Acronis cares about trustworthy AI in a security context -- draw the parallel: "In healthcare, AI errors affect patient outcomes. In cybersecurity, AI errors affect security posture. Both require the same evaluation rigour." Don't get lost in technical detail -- keep the structure simple: golden datasets, layered evaluation, risk-tiered gates.

**Dig-deeper predictions:**
- "How did you decide on 85-90% thresholds?" -- Calibrated over time with production queries. 95% was the aspirational target; 85-90% reflects the genuine difficulty of consistent performance across all question types.
- "How does this apply to cybersecurity?" -- The evaluation pattern is domain-agnostic. The specific test cases change (threat detection accuracy vs. medical advice accuracy), but the methodology -- golden datasets, topic-slice analysis, failure mode anticipation -- transfers directly.

---

### Story 3: story-005 — Programmatic Advertising: £100M Revenue Platform
**Trigger questions:** "Tell me about your leadership experience" / "Describe a complex product you owned" / "What scale have you operated at?"

**S:** Ocado's eCommerce platform had untapped monetisation potential through advertising but lacked strategy, organisational structure, or programmatic capability.

**A:** I led the product roadmap for Ocado's £100M/year eCommerce monetisation platform. Evaluated three advertising platforms — Citrus Ad, Criteo, and Promote IQ (Microsoft retail media) — and selected Citrus Ad as the delivery platform for the initial rollout: configured 7–8 auction placements across 3 retailers on a deal-based revenue share. Led 5 Product Managers to design and launch the advertising platform from zero. Worked directly with C-suite at international grocery chains on tailored monetisation strategies. Subsequently led a strategic vendor evaluation that selected Criteo as the long-term platform — negotiated the contract with integration beginning at handoff.

**R:** Delivered £1M+ in new advertising revenue through the Citrus Ad integration. Established the advertising function from zero, aligned multinational grocery clients to a consistent monetisation strategy, and signed the Criteo contract to position for next-generation retail media capabilities.

**Coaching note:** This story proves enterprise scale and platform thinking. The £100M framing: "I led the product roadmap for Ocado's £100M/year eCommerce monetisation platform -- that's the total revenue flowing through the advertising, promotions, and supplier-funded products my teams owned." Keep this story shorter (90 seconds) -- it's about scale, not technical depth. Save depth for the AI stories.

**Dig-deeper predictions:**
- "What specifically was your contribution to the £100M?" -- "I owned the product roadmap. The £100M was the existing platform revenue; my teams' contribution was establishing the programmatic capability from zero and delivering £1M+ incremental."
- "How did you manage international stakeholders with different needs?" -- Tailored approaches per market maturity. Some clients had sophisticated in-house media teams; others needed hand-holding. Platform had to serve both without bespoke code per client.

---

**FAANG Dimension Coverage for This Stage:**
- [x] Ownership (story-015, story-016, story-005)
- [x] Technical Judgment (story-015, story-016)
- [x] Scale & Systems (story-005)
- [x] Ambiguity (story-016 -- building evaluation for a novel system)
- [ ] Failure & Recovery -- not needed for recruiter screen; story-017 ready if probed
- [ ] Conflict -- not needed for recruiter screen; story-018 ready if probed
- [x] Influence Without Authority -- available via story-006 (OKR framework) if needed
- [x] Customer Impact -- available via story-001/002 if needed

---

## Transition Questions (Panel-Reviewed)

### "Why are you leaving your consultancy?" / "Why permanent now?"

> "SherpasDurden gave me exactly what I needed: hands-on AI depth at a speed a large org couldn't match. In 18 months I shipped production RAG, voice agents, multi-agent orchestration, and evaluation frameworks across regulated industries. What I've confirmed is that the work I find most energising is building within a team over a sustained period -- iterating on one product at scale, not deploying across clients and moving on. I want the compounding effect of staying with a product long enough to see what breaks and fix it. That's what brought me back to permanent roles."

**If probed deeper** ("Was there anything you didn't enjoy about consulting?"):
> "Honestly, I work best in a team. Consulting is inherently solo -- you build it, hand it over, start the next one. I've confirmed I want the collaborative energy of building something together. And frankly, I'd rather spend my time building products than building a sales pipeline. In a permanent role, the product work is the job. That's what I want."

**If probed on commitment** ("You're running a live consultancy -- are you sure you want to work for someone else?"):
> "I've asked myself that. What I found is that the parts I enjoyed most were building systems other people depended on and working closely with clients to understand what they needed. Those are team activities. The part that was harder was carrying everything alone. I want to build at scale with people I can learn from. That requires being inside an organisation, not outside one."

### "What happens to SherpasDurden if you accept?"

> "The consultancy is structured to operate without my daily involvement. Active client engagements wind down -- that's a matter of weeks, not months. I'm not looking to run both in parallel long-term. SherpasDurden was a vehicle for building AI depth; the next chapter is applying that depth inside a product team."

### "When can you start?" / "What's your notice period?"

> "No formal notice period. I'd want two to four weeks to hand over active client work cleanly, but I can move quickly once a role is confirmed."

### "Are you interviewing elsewhere?"

> "Yes, I'm at an early stage with a couple of other companies. Nothing further along than this, and I'm being selective about where I spend time. This role made the shortlist for specific reasons."

### "What are your salary expectations?"

> "I'm targeting EUR 90-100K base, though I'm more focused on role fit at this stage. Can you tell me what the band looks like for this position?"

Don't volunteer a floor. If they push, redirect: "I'd be interested to understand how Acronis benchmarks PM compensation for Barcelona versus headquarters."

---

## Gap-Handling Scripts

### Gap 1: No cybersecurity domain experience

**Trigger questions:** "What do you know about cybersecurity?" / "How would you get up to speed in a domain you haven't worked in?" / "Why should we hire someone without security experience?"

> "I haven't worked in cybersecurity specifically, but the regulated-industry work I've done in healthcare maps directly. When I built the AI evaluation framework for our occupational health client, I was operating in an environment where AI errors had real consequences for vulnerable people -- wrong advice on a work capacity assessment could affect someone's livelihood. That forced me to build evaluation systems with the same rigour you'd need in cybersecurity: layered testing, failure mode anticipation, compliance guardrails, and the discipline to not ship until the quality evidence was there. The compliance and data governance muscle is the same; the domain terminology is different."

### Gap 2: Less than 3 years dedicated AI PM experience

**Trigger questions:** "The JD asks for 3+ years shipping AI products. Can you walk me through your AI experience?" / "How long have you been working with AI/ML?"

> "In 18 months I've shipped more distinct AI product types than most PMs ship in three years: RAG knowledge bases, voice agents with tool calling, multi-agent orchestration, and a production evaluation pipeline -- all in regulated environments where failures have real consequences. That sits on top of 8 years of enterprise PM, including a £100M platform and 35 people. The AI depth is recent and real; the product leadership foundation is long and proven."

---

## 5 Questions for the Interviewer

1. **"Is this a new role or a backfill? What gap is the team trying to fill with this hire?"** -- Surfaces mandate clarity and urgency.

2. **"The JD describes building AI as a core platform capability. How many product managers are on the platform team currently, and how does this AI PM role fit within that structure?"** -- Shows you've read the JD carefully. Reveals team size and reporting line.

3. **"I saw Acronis has 300+ engineers using AI coding tools and an AI chat assistant already live. Where does the AI PM mandate start relative to what's already been built?"** -- Shows homework. Surfaces whether you're inheriting products or building from zero.

4. **"The JD mentions no AI tools during interviews. Is there a prototyping or case study component in the process?"** -- Practical logistics question. Shows confidence about the AI tool restriction.

5. **"What does the interview timeline look like from here, and what are the next steps?"** -- Always last. Standard logistics.

---

## Red Flags to Probe

| Concern | Question to Surface It | Green Flag | Red Flag |
|---------|----------------------|------------|----------|
| AI strategy is vague / no committed investment | "Is there a dedicated AI engineering team, or does the AI PM pull from shared resources?" | Named AI team, clear mandate from CPO Yury Averkiev | "We're still figuring that out" or AI PM must build the case from scratch |
| Scope creep / "2-3 roles" Glassdoor signal | "What's the realistic scope for this role in year one?" | Focused AI PM mandate with clear boundaries | "We need someone who can wear many hats" without specifics |
| Cybersecurity domain gap is actually a blocker | "How important is domain experience versus AI product experience for this hire?" | "AI PM depth is the priority; we can teach the domain" | "We really need someone who knows cybersecurity" |
| Work-life balance concerns | "What does fast-paced look like day-to-day for the PM team in Barcelona?" | Clear working hours, Barcelona office culture | "We work hard" without specifics, always-on hints |

---

## Logistics Checklist

```
[ ] Time confirmed: [check email/calendar -- time + timezone]
[ ] Format: video / phone (confirm with Mihaela)
[ ] Who's calling: Mihaela Contescu, Global TA @ Acronis
[ ] Duration: ~30-45 min (standard recruiter screen -- confirm if unknown)
[ ] Notes platform ready
[ ] CV sent: yes (applied via Workday 2026-03-24)
[ ] LinkedIn profile up to date: check
[ ] Practice 90-second opening aloud -- time it
[ ] Re-read this brief morning of the call (~10 min)
```

---

## Quick Reference: What to Emphasise vs. Avoid

**Emphasise:**
- "Production agentic systems" -- not proofs of concept
- "Regulated industries: healthcare and insurance" -- compliance rigour transfers
- "3-person specialist consultancy" -- always the full framing
- Platform thinking: design systems, evaluation frameworks, capabilities that scale
- Specific outcomes: 60% cost reduction, 1 week to 1 hour, 85-90% eval performance, £100M platform

**Avoid:**
- Over-explaining why you left Ocado -- it's a deliberate career choice, move on quickly
- Hedging on cybersecurity gap -- acknowledge it, bridge it, move on with confidence
- Getting too technical with the recruiter -- Mihaela is TA, not engineering. Keep AI explanations accessible
- Saying "we" when describing your AI work -- "I architected", "I built", "I designed"
- Asking about compensation at this stage -- too early

---

*When this call advances: run `/prep 2026-03-23-acronis-senior-pm-ai --stage interview-1` to generate the HM interview brief. Update applications.json status.*
