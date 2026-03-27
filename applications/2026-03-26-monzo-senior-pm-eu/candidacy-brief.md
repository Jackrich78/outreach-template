# Candidacy Brief: Monzo — Senior Product Manager, EU
*Created: 2026-03-26 | Generated during: /apply*

> **What this document is:** The fully-formed argument for why Jack is the right hire for this role. Re-read before recruiter screens and HM interviews.
>
> **Referral note:** Ricardo (former Ocado boss, now at Monzo) shared this role. He was Jack's direct manager in the Mobile Apps PM role. Every story and metric in this brief has been calibrated against what Ricardo knows to be true. Do not deviate from the honest framing in interviews.
>
> **Foundation:** Run `/prep 2026-03-26-monzo-senior-pm-eu --stage phone-screen` before any recruiter call to generate the day-before brief.

---

## 1. The Candidacy Argument

**Candidacy argument:**
> Jack is the right hire for Senior PM, EU at Monzo because he has shipped consumer products across EU markets at scale — including recommendation features integrated with existing ML systems at Ocado — and brings both the cross-functional crew leadership and the customer research foundation that Monzo's personalization and discovery product area needs, at exactly the moment Monzo is building its EU product team from the ground up.

---

## 2. Positioning Narrative (Recruiter Screen Version)

**Para 1 — Who I am and what I've built:**
"I've spent the last eight years shipping consumer products — most of that time at Ocado Technology, where I led product for a platform used by grocery retailers across Europe, including a launch for ICA Sweden that put around 200 franchise stores onto a single platform. For the last couple of years, I've been co-founding SherpasDurden — that's a three-person specialist consultancy deploying AI systems for clients in healthcare and insurance — which has kept me close to production ML, evaluation frameworks, and what it actually takes to get AI features working reliably in regulated contexts."

**Para 2 — Why Monzo, why now:**
"What drew me to this specifically is the combination of the EU expansion and the personalization investment. Monzo got its EU banking licence in December — Dublin is the EU HQ — and you're actively building a Barcelona product team at the same time. And the November ML blog made it pretty clear that personalisation and discovery is the big frontier right now: real-time relevance, contextual embeddings, getting the right feature in front of the right customer at the right moment. That's an interesting problem at the best of times. Building it from scratch for a new EU market makes it harder and more interesting."

**Para 3 — What I bring that's hard to replace:**
"The specific thing I bring is EU consumer product experience with ML integration, at a company that was genuinely operating at scale. At Ocado I owned the product experience layer for recommendation features in checkout — deciding what to surface, when, configured per retailer — and the basket size improvement we observed afterwards was real. I've also built the UX research infrastructure from scratch before, so I know how to generate the customer signal that feeds personalisation decisions. Most candidates have one of those things. I have both, and I've done it in markets with real regulatory complexity."

---

## 3. Recommended Stories

### Mandatory Inclusions (FAANG Dimension Coverage)

| Story ID | Title | Dimension | Why Include | Honest Scope Note |
|----------|-------|-----------|-------------|-------------------|
| story-017 | Aireo Launch — Testing Gate Failure and Rapid Recovery | Failure & Recovery | Every senior interview asks for a failure story. Only one in the bank — always include. | Fully accurate. Jack escalated the risk, launched anyway on client decision, assembled triage team, fixed within 2 days. Own the whole story. |
| story-018 | French Client Checkout — Holding Platform Integrity | Conflict / Disagree & Commit | Demonstrates holding a position with evidence. Maps to any "tell me about a time you disagreed" question. | Accurate. Three alternative solutions designed, in-person session requested, client accepted. |

> **STORY BANK NOTE:** Only one Failure/Recovery story and one Conflict story exist in the bank. If this reaches a panel stage, prepare a second story for each dimension before that interview. `/prep` will surface this.

### Role-Specific Selections

| Story ID | Title | Dimension | Why Lead With This | Key Metric |
|----------|-------|-----------|-------------------|------------|
| story-008 (honest) | Configurable checkout — recommendation product layer | Technical Judgment / Customer Impact | Closest honest personalization credential. Jack owned product decisions on what to surface, when, per retailer. | "£3.50 average basket size improvement observed" — not A/B tested, observed post-launch |
| story-006 | OKR Framework — Organisational Transformation | Ownership / Influence Without Authority | Monzo uses mission-based squads, no mandate — exactly the model Jack navigated at Ocado. Cross-functional crew leadership. | Zero attrition, 70% OKR adoption within 2 quarters |
| story-014 | Franchise Business Model — ICA Sweden | Ambiguity / Scale & Systems | Direct EU consumer market launch. Ricardo was Jack's boss and knows this story is accurate. 200 franchise stores. | ~200 franchise stores onboarded |
| story-011 | UX Research Community — Customer-First Culture | Customer Impact | Built discovery infrastructure from scratch. "Discovery" is in the role title. Jack entirely owns this story. | Established sustainable testing community; secured external testing budget |
| story-005 | Programmatic Advertising — £100M Platform | Scale & Systems / Ownership | Best "owned a major product at scale" story for project walkthrough. Led 5 PMs. Ricardo was not his boss for this role — lower scrutiny risk. | £100M/year platform, 5 PMs, £1M+ incremental revenue |
| story-021 | Aireo Payments — Influencing Resistant Engineer | Influence Without Authority | Demonstrates adaptive leadership when cross-functional collaboration is hard. Monzo squads require this. | Core functionality delivered within scope, rework reduced |

### FAANG Dimension Coverage Check

- [x] Ownership — story-005, story-006
- [x] Technical Judgment — story-008 (honest)
- [x] Ambiguity — story-014, story-006
- [x] Customer Impact — story-011, story-008
- [x] Failure & Recovery — story-017 (mandatory)
- [x] Conflict / Disagree & Commit — story-018 (mandatory)
- [x] Influence Without Authority — story-021, story-006
- [x] Scale & Systems — story-005, story-014

> All eight dimensions covered.

---

## 4. Gap-Handling Scripts

### Gap: No consumer banking domain experience

**Bridge script:**
> "I haven't worked in banking directly, and I want to be upfront about that. What I have is eight-plus years of shipping consumer products in environments with real regulatory constraints — multi-jurisdiction compliance at Ocado across 10 or more grocery markets, and healthcare and insurance regulation at SherpasDurden where a bad AI output can give someone wrong medical advice. The specific regulations in financial services are different, but the discipline of designing consumer experiences within hard compliance guardrails is something I've done. I'd expect to spend the first few months getting up to speed on the financial product specifics, and I'm motivated to do that work."

**Trigger questions:**
- "Do you have experience in fintech or financial services?"
- "How would you get up to speed on banking regulation?"
- "Why are you making a move into financial services now?"

---

### Gap: No owned personalization product area

**Bridge script:**
> "I haven't had 'personalization' in my job title, and I won't pretend otherwise. What I have done is own the product brief for recommendation features in consumer checkout — deciding what to surface, in what sequence, configured per retailer, working with the data science team to integrate correctly. The £3.50 basket improvement we saw afterwards was real, even if it wasn't from a pure controlled experiment. And separately, I built the research infrastructure — the UX testing community, the feedback loops — that generates the customer signal that feeds personalisation decisions. So I have both the product-experience layer and the customer-understanding layer. The gap is that I haven't owned a dedicated personalisation platform as a named product area."

**Trigger questions:**
- "Can you give me an example of personalisation work you've owned?"
- "How have you worked with ML teams on recommendation features?"
- "What's your experience with A/B testing personalisation features?"

---

## 5. Company-Specific Technical Depth

### Topic 1: Monzo's ML Personalisation Stack

**What it is:**
Monzo published its ML investment priorities in November 2025: personalisation is described as "the newest and most expansive frontier," involving "real-time relevance, contextual embeddings, and retrieval challenges similar to large-scale recommender systems." The ML stack sits at the intersection of GCP (BigQuery for datasets, Looker for dashboards) and AWS (business logic). Simultaneously hiring a Senior ML Scientist, Personalisation — the PM for this role would likely work directly with that team.

**Jack's angle:**
story-016 (AI evaluation framework) is the closest production ML experience — structured golden datasets, faithfulness thresholds, retrieval evaluation. The language maps: "context precision", "chunk hit rate", "faithfulness" are directly analogous to how recommendation quality is measured. Jack can say: "I've built evaluation frameworks for retrieval systems before — defining what good looks like, setting release gates. That's the same problem on the quality side of a recommendation system."

**Prepared talking points:**
- "I know what it means to define what 'good' looks like for an ML system before it ships — not just accuracy averages, but performance on the question types that matter most."
- "The cold-start problem in personalisation — what signals do you have for a brand new Irish user who hasn't set up savings or done any borrowing yet — is an interesting constraint I'd want to understand from day one."
- "Contextual embeddings for product discovery is a space I'm familiar with from retrieval architecture work."

---

### Topic 2: EU Expansion — Building for a New Market

**What it is:**
Monzo secured its EU banking licence from Ireland and the ECB in December 2025 — four months ago. Dublin is the EU HQ. The Irish launch comes first, then broader EU. The Barcelona hub is active and growing. This is the strategic moment this hire exists within.

**Jack's angle:**
story-014 (ICA Sweden) is the most direct EU market launch experience — building a franchise model on a shared consumer platform for a new market, with per-market product configuration (product range, pricing, availability all dynamically configured). The parallel: building personalization for a market where you don't yet have the full customer dataset is the same problem Jack navigated when designing for a grocery retailer whose product catalogue and customer behaviour differed from the UK baseline.

**Prepared talking points:**
- "Launching for ICA Sweden meant designing for a market where the customer signals, the product catalogue, and the compliance constraints were all different from what the platform was originally built for. That's a similar constraint to building personalisation for Irish users where your training data is mostly UK."
- "I'd want to understand how Monzo plans to handle cold-start for EU users — whether the UK model transfers, needs re-training, or whether Ireland launches with a simpler rule-based layer first."
- "The EU banking licence means GDPR and PSD2 compliance for personalisation features involving financial data. That's territory I've navigated before."

---

### Topic 3: Monzo's Squad Model and PM Autonomy

**What it is:**
Monzo uses mission-based, autonomous squads (Spotify-inspired model). PMs have full autonomy to shape vision and strategy for their squad's area. The squad lead is the interface to other teams. Monzo's culture emphasises: make good decisions at speed without asking for permission.

**Jack's angle:**
story-006 (OKR transformation) is the most direct parallel — getting 4 teams to adopt a new mission and new working model without an org-wide mandate, through demonstration rather than authority. The Platform GPM role was explicitly about making this model work without formal power. Monzo's squad model is the same challenge.

**Prepared talking points:**
- "I led the OKR adoption across four teams without an org-wide mandate — the only way it worked was making the connection between their objectives and company priorities so clear that opting out felt like opting out of impact."
- "At Ocado, I worked in a matrixed structure where the PM was the interface across engineering, data, design, marketing, and commercial. The influence-without-authority muscle is well developed."
- "I understand the squad model's failure modes too — I've seen stack-based teams where engineers are spread across competing priorities instead of having clear focus. The goal-oriented squad structure that Monzo uses is the right solution to that."

---

## 6. Questions to Ask

### Tier 1: Recruiter Screen
- "Can you tell me more about where this role sits — is it part of the EU expansion team specifically, or is it a UK-plus-EU product area?"
- "The JD mentions personalization and discovery — is there an existing product team and roadmap, or is this closer to a greenfield charter?"
- "What's the typical timeline from offer to start, and is the role based primarily in Barcelona or London?"

### Tier 2: Hiring Manager / First-Round Panel
- "What does success look like at 6 months for someone in this role — is it about shipping specific features, setting up a measurement framework, or something else?"
- "The November ML blog described personalisation as 'the newest and most expansive frontier' — where is the PM role in that: are you owning the product vision for the whole surface, or owning a specific slice within an existing team?"
- "How are product and ML decisions made jointly — does the PM own the feature brief and the data scientists own the model, or is it more integrated than that?"
- "What's the biggest thing that's harder than expected about the EU expansion from a product perspective?"

### Tier 3: Late Stage / Offer Stage
- "Who would I be reporting to, and how long have they been in that role?"
- "How does Monzo handle compensation for Barcelona-based hires relative to London — is there a location-based banding, or is it role-benchmarked?"
- "What's the equity structure for this level — vesting schedule, cliff, current strike price relative to last round valuation?"

---

## 7. Red Flags to Probe

| Concern | Question to Surface It | Good Answer | Red Flag Answer |
|---------|----------------------|-------------|-----------------|
| Unclear what product area this PM actually owns | "Is there an existing product charter for personalisation and discovery, or is this hire expected to define the scope?" | Clear mandate with defined product surface and existing ML team | "We're still figuring that out" with no clarity expected within 90 days |
| Barcelona vs London pay gap | "How does Monzo handle compensation for Barcelona-based employees relative to London benchmarks?" | Transparent location policy, London-adjacent banding | "We pay local market rates" with no context — implies significant discount from London band |
| New CEO direction unclear | "Diana Layfield joined as CEO in February — has that changed any product priorities or investment areas you're aware of?" | Clear continuation of strategy with product investment confirmed | Uncertainty or "we're waiting to see what she decides" — signals instability |
| EU banking licence very new (Dec 2025) | "Is the EU product roadmap firm enough to give this PM clear problems to own, or is it still being defined?" | Specific Irish launch milestones with 6-month clarity | "Everything is in flux" — would mean joining into a strategy vacuum |

---

## 8. Logistics

**Application method:** Greenhouse (https://job-boards.greenhouse.io/monzo/jobs/7622551)
**Referral:** Ricardo (former direct manager at Ocado, now at Monzo) — mention referral in application if there is a "how did you hear about this role" field
**Interview process:** Recruiter call → HM call → 3 finals in one day (project walkthrough 20 min + case study + leadership) → HM follow-up. ~4–6 weeks total.
**Salary ask:** £95K–£115K if London-benchmarked / €90K–€105K if Barcelona-scoped. Do not open with a Barcelona-local discount.
**CV file:** cv-jack-monzo-2026-03.docx
**ATS score:** 92% — PASS
