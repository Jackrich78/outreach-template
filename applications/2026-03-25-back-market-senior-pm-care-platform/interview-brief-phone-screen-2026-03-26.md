# Interview Brief: Back Market — Senior PM, Care Platform

**Application:** `applications/2026-03-25-back-market-senior-pm-care-platform/`
**Stage:** Phone Screen
**Date/Time:** TBC
**Format:** Video (likely — confirm)
**Interviewer(s):** Unknown — likely a Talent Acquisition contact. No name surfaced in research.
**Prepared:** 2026-03-26

> **How to use this:** Read the company recap and opening statement tonight. Practice the 90-second opening aloud in the morning. Have the gap scripts ready but don't volunteer the gaps — only use them if directly asked. This should take 10 minutes to read.

---

## My Positioning for This Stage

> I am the internal platform PM who has owned the governance model for shared infrastructure at enterprise scale AND deployed the specific AI components Back Market's Care Platform is integrating — from production voice intake agents to knowledge base infrastructure — in a care operations context.

**Killer differentiator:** Most platform PM candidates have the governance experience OR the care AI deployment experience. Jack has both, in the same role type, with production outcomes.

**Opening statement — 90-second version (practice aloud):**

> **Para 1 — Who I am now:**
> I'm co-founder of SherpasDurden, a 3-person specialist consultancy in regulated industries — healthcare and insurance. For the last 18 months I've been building and deploying production AI in operational support contexts: voice intake agents, knowledge bases, multi-agent orchestration. These are the components that care platforms are now integrating. I've been building them from the implementation side.
>
> **Para 2 — The arc:**
> Before that, seven years at Ocado Technology in Barcelona, the last two as Group Product Manager running four product teams and the internal platform layer for a £100M/year eCommerce system. The thread through my career is building shared infrastructure — the platforms and tooling that other teams depend on — by getting close enough to the people using it to understand what they actually need.
>
> **Para 3 — Why Back Market:**
> What draws me to Back Market specifically is the Care Platform mandate. You're rebuilding customer support as a platform business, where each unit owns its own aftersales experience through shared APIs and tooling. That's a genuinely hard organisational transformation, not just a technical one. And the sustainability mission isn't an add-on for me — I trained in Life Cycle Analysis and circular economy thinking before I became a product manager. This is one of the few roles where the problem I want to work on and the company I want to work for are the same thing.

*Practice aloud. Target 80–90 seconds. Cut if over.*

**Coaching notes:**
- Do NOT undersell SherpasDurden. Lead with what was deployed — "production voice agents for healthcare clients" — not "I run a small consultancy." The work is the credential.
- Watch for over-explaining the consultancy setup. One sentence of context is enough. Recruiters who want more will ask.
- The sustainability signal is an opener, not a close. If the recruiter warms to it, lean in. If they move on, follow.
- Keep each story answer to 2 minutes max. Recruiter screens are box-checking. Save depth for the HM round.

---

## Company & Role Recap

*2–3 facts per conversation is right. Don't recite — use naturally.*

1. **$3.5B GMV in 2025, 32% YoY growth, 17M customers.** Back Market is growing fast and the care infrastructure has to scale with it. This is why the Care Platform mandate exists now.
2. **Launched repair platform via Evy in September 2025** (France, Germany, Spain — subscription option). This adds repair scheduling, technician routing, and subscription management to Care Platform's remit. The complexity is growing ahead of the infrastructure.
3. **B2B offering doubled in 2025** — 6,000 companies in France alone, clients including Air France and Kering. A new aftersales stakeholder set (corporate IT buyers) with different expectations than consumer buyers.
4. **Glassdoor signals:** ~32 days average from application to offer, 2.65/5 difficulty, 50% positive interview experience. The process isn't gruelling — but they do probe genuine motivation and mission alignment. Have a real answer for "why Back Market."
5. **Back Market has already deployed multi-agent AI via Dust** — the fraud team built a 6-agent orchestration system in one week. This tells you: they value people who move AI concepts to production quickly. Jack's SherpasDurden track record is directly relevant.

**What they're actually hiring for:**
- A PM who can own the platform vision AND earn the trust of business units who need to adopt it
- Someone who can have peer-level technical conversations with Engineering leadership on API design and platform architecture
- Genuine alignment with the sustainability mission — this is a B Corp and they probe for it

---

## STAR Stories for This Stage

### Story 1: story-007 — Design System (Internal Platform Adoption)

**Trigger questions:** "Tell me about a complex platform or internal tools initiative you led" / "How do you drive adoption of shared infrastructure without a mandate?"

**Situation + Task:**
Ocado's eCommerce platform had inconsistent UX across multiple product domains. No unified design system, duplicated effort, fragmented experience. I led the initiative to build and drive adoption of a shared design system across all product teams — without being given a mandate to force adoption.

**My action:**
I took a patient evangelism approach rather than a top-down rollout. I partnered with the UX team and front-end designers to champion the system, inserted myself into new feature kickoffs to advocate for using existing components or building new reusable ones, and made adoption progress visible to leadership. When teams resisted — usually citing scope pressure — I worked with them to show that building with the design system was faster than building from scratch once the initial components existed. I built the governance and contribution model that let teams maintain it themselves, which was the thing that made it last.

**Result:**
70% adoption across product teams — without a mandate. UI inconsistency bugs reduced by 80% in implemented areas. Front-end component build time cut by 60%. The governance model sustained the system long after the initial rollout without requiring enforcement.

**Dig-deeper: "What would you do differently?"**
I would have co-created the contribution model with the teams earlier — arriving with a pre-built governance structure meant they were adopting my model rather than one they helped shape. We reached the same outcome, but it took longer to build the trust.

---

### Story 2: story-002 — EVI Voice Agent (Production Care AI)

**Trigger questions:** "What's your hands-on AI experience?" / "Tell me about a time you shipped AI into an operational workflow" / "How do you think about AI reliability in production?"

**Situation + Task:**
An occupational health client was spending 45 minutes per case on intake phone calls — structured data collection that consumed specialist staff time and created a bottleneck. I designed and deployed a voice intake agent to automate those calls while keeping human escalation for edge cases.

**My action:**
I designed the agent on the ElevenLabs platform and set a latency budget of 1 second for conversational replies and 10 seconds for tool use — because if it felt slow, care staff wouldn't trust it. I built explicit escalation triggers that routed to human specialists when edge cases were detected or when tool calls failed, so no intake was ever lost to automation errors. I also discovered mid-deployment that tool calling behaviour was unreliable in Dutch — the client's language — even though it had been solid in English testing. I went back and redesigned the edge detection approach to use a hardcoded trigger phrase rather than natural language cues. That became the standard pattern for all multilingual deployments.

**Result:**
60% reduction in operational costs. ~150 specialist hours reclaimed per month in the current pilot. System architecture designed to handle 20,000 cases per month at full scale.

**Dig-deeper: "What was the hardest technical decision?"**
The language reliability issue. I had to choose between a slightly unnatural moment in an otherwise Dutch conversation — a hardcoded English phrase at stage transitions — versus continued unreliable tool calling. Reliability in care contexts always wins. A missed stage transition means a lost intake case. An English phrase is a minor UX compromise the client accepted.

---

### Story 3: story-006 — OKR Framework (Cross-Team Alignment)

**Trigger questions:** "Tell me about a time you aligned multiple teams around a shared goal" / "How do you manage stakeholders with competing priorities?" / "Tell me about a time you drove organisational change"

**Situation + Task:**
Ocado's platform department was misaligned — four product teams with unclear objectives and fragmented cross-functional collaboration. I was brought in as Group Product Manager to build the new platform function from scratch and pivot teams to a new mission focused on developer productivity and internal platform excellence.

**My action:**
I introduced an OKR framework, but the hard part was getting buy-in, not implementing the methodology. I demonstrated to senior leadership how the framework connected team work directly to company priorities — making that link explicit was what converted skeptics. I ran the rollout bottom-up: working with individual teams to draft their objectives rather than issuing them from above, which meant teams owned the goals rather than resenting them. I established a quarterly cadence of planning, execution, and retrospectives that gave the process a rhythm rather than a one-time rollout feel.

**Result:**
Full OKR adoption within 2 quarters, sustained for 5+ quarters. Zero attrition through the reorganisation. Hired 3 PMs and developed 4 — 1 promoted to Senior PM, 2 transitioning into PM careers for the first time. Executive quarterly reviews shifted from status reporting to outcome tracking.

**Dig-deeper: "How do you handle teams that resist the framework?"**
The honest answer is: I stopped trying to convince people the framework was good and started showing them it made their lives easier. A team that can point to their OKR when a stakeholder asks for unplanned work has a shield. That's what changed minds faster than any theoretical argument.

---

**FAANG dimension coverage for this stage:**

- [x] Ownership — story-002 (voice agent architecture, failure diagnosis, fix)
- [x] Technical Judgment — story-002 (latency budget, language reliability fix), story-007 (governance model design)
- [x] Ambiguity — story-006 (org transformation, no clear playbook)
- [x] Customer Impact — story-002 (60% cost reduction, 150 hrs/month), story-007 (70% adoption, 80% bug reduction)
- [ ] Failure & Recovery — story-017 not selected for phone screen; included in candidacy-brief if a later round probes it
- [ ] Conflict / Disagree & Commit — story-018 not needed at recruiter screen; hold for HM round
- [x] Influence Without Authority — story-007 (70% adoption, no mandate), story-006 (OKR buy-in without directive)
- [x] Scale & Systems — story-006 (4 teams, 35 people, £100M platform context)

> **Note:** Failure/Recovery (story-017) and Conflict (story-018) are not in scope for a recruiter phone screen — these are unlikely to be probed at this stage. Ensure both are loaded for the HM round.

---

## Predicted Questions + Answer Frameworks

**Q: "Why Back Market specifically?"**
→ Lead with: "Two reasons, and they're both specific."
→ First: the Care Platform mandate is the exact intersection of platform governance and care AI that I've been working on. The design system and franchise architecture at Ocado, the voice agent and knowledge base at SherpasDurden — these are the same problems. I'm not pivoting toward this work; I've been doing it.
→ Second: the sustainability mission is authentic for me. I studied Life Cycle Analysis before I was a product manager. I believe in extending the life of things that have already been made. Back Market is one of the few places where that conviction and the product work point in the same direction.
→ Avoid: generic mission admiration. Keep it grounded in the work.

**Q: "What are you looking for in your next role?"**
→ Lead with: "Platform PM work where AI integration is the product challenge, not the afterthought."
→ Frame: I want to own the infrastructure layer that makes a business unit model work at scale — the APIs, the tooling, the governance model that lets teams operate autonomously. The next thing I want to do is take that work into a company where the mission matters as much as the product problem. That's a short list.

**Q: "Tell me about your experience with customer support or care operations."**
→ Lead with: "I've approached it from the implementation side rather than the product side — which gives me a different angle."
→ Bridge into story-002 (voice intake agent) and story-001 (knowledge base) — both are care operations AI deployments. "The users in both cases were care teams — case advisors, operations managers. I had to understand their workflows deeply enough to build tooling they'd trust and use in production."

---

## Gap-Handling Scripts

**Gap 1: No care/support platform product title in work history**

If raised: "That's fair — I haven't sat on the roadmap side of a Zendesk or Freshdesk. What I have done is build the AI stack that care platforms are deploying right now: a voice intake agent that automated the first 45 minutes of every support case, and a knowledge base that gave care advisors instant guidance on the cases they handled most. I built those for a healthcare care operations team. So I understand the space from the implementation side — I know what works in production and what breaks. The platform governance model is something I've owned for years at Ocado. The domain specifics of aftersales I'll learn fast; the hard parts I already have."

**Gap 2: SherpasDurden reads as a small company**

If raised: "SherpasDurden is a 3-person specialist consultancy in regulated industries — healthcare and insurance. Small by design. The systems we build are production-grade: multi-agent orchestration, RAG knowledge bases, voice agents running real customer workflows for multi-million pound clients. Before that I was running 4 product teams, roughly 35 people, at Ocado — a company of thousands. I've operated at both scales. The consultancy gave me something a large org couldn't: the chance to architect full AI systems end-to-end, from evaluation framework to production deployment. That's the depth I'm bringing here."

---

## 5 Questions to Ask

1. "Is this a new position or a backfill — what's driving the hire now?"
2. "How much of the Care Platform already exists? What does the incoming PM inherit versus build from scratch?"
3. "Where is the Care Platform team based — is Barcelona a full presence in product decisions, or is most of the core team in Paris?"
4. "What does the interview process look like from here, and what's the typical timeline?"
5. "What would make this hire clearly successful 12 months in?"

---

## Red Flags to Probe

| Concern | Question | Green flag | Red flag |
|---------|----------|------------|----------|
| Role has no real mandate yet | "How much of Care Platform exists already?" | Concrete answer: "We have X, we're building Y" | "Still being defined" |
| Barcelona = second-class seat | "Where are product decisions actually made?" | "Barcelona is a full presence" | "Core conversations happen in Paris" |
| Platform role becomes a feature team | "How does the company protect platform investment when consumer features compete?" | Evidence of protected platform roadmap | "We balance it case by case" |

---

## Logistics & Admin

```
[ ] Confirm video link and time (note timezone — they're Paris/CET)
[ ] Check if any Back Market LinkedIn connections to reference
[ ] Review interviewer's LinkedIn before the call if name provided
[ ] Practice opening statement aloud — time it
[ ] Notes doc open and ready
[ ] CV submitted: YES (2026-03-25 via Ashby)
[ ] Cover letter submitted: YES
```

**After the call (within 24 hours):**
- [ ] Send thank-you email — reference 1 specific thing from the conversation
- [ ] Log what went well, what felt weak, any role intel surfaced
- [ ] Update `applications.json` → advance status to `phone-screen`
- [ ] Regenerate `applications.md`
