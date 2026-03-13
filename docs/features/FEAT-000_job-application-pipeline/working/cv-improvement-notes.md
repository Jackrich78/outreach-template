# CV Improvement Session — 2026-03-10

> **Purpose:** Track all proposed changes to cv-data.base.json and professional-profile.json. Nothing approved until confirmed by Jack. Each item has a status.

---

## Status Tracker

| Item | Status | Notes |
|---|---|---|
| About Me — master + 4 variants | ✅ Done | Master in aboutMe field; variants in _aboutMeVariants (ai_technical_pm, commercial_revenue, product_director_leadership, consultancy_founder) |
| Story-017: Failure/Recovery (Aireo launch) | ✅ Done | Added to professional-profile.json with faang_dimensions + company_modes |
| Story-018: Conflict/Disagree (French checkout) | ✅ Done | Added to professional-profile.json with faang_dimensions + company_modes |
| faang_dimensions on all 16 existing stories | ✅ Done | All stories tagged |
| Bullet: Design system | ✅ Done | 80% bug reduction, 70% adoption, 60% build time — cv-data.base.json |
| Bullet: OKR framework | ✅ Done | 5 teams, ~35 people — cv-data.base.json |
| Bullet: Platform reorg | ✅ Done | Confirmed 4 teams, ~35 people, zero attrition — cv-data.base.json |
| Bullet: PM hiring/development | ✅ Done | 3 hired, 4 developed — cv-data.base.json |
| Bullet: 30% TAM | ✅ Done | "modelling" not "projected" — cv-data.base.json |
| Bullet: Technical discovery | ✅ Done | Added competing-demands strategic context — cv-data.base.json |
| Bullet: Compliance research | ✅ Done | 80% complete + human-in-the-loop framing — cv-data.base.json |
| Bullet: Lead gen pipeline | ✅ Done | Efficiency only, no unverified conversion claim — cv-data.base.json |
| Bullet: Panda GTM | ✅ Done | 86 beta sign-ups added — cv-data.base.json |
| Bullet: Panda cross-functional team | ✅ Done | Team of 9, 14-month engagement — cv-data.base.json |
| Bullet: Panda "client expanding" | ✅ Done | Reframed (removed circumstantial evidence tone) — cv-data.base.json |
| Bullet: React migration | ⚠️ Open | Business outcome (conversion/retention) not available. Keep metric as-is. Worth asking if any data exists. |
| Bullet: "Built roadmap" (Shopping Experience) | ⚠️ Open | Weak baseline PM work — recommend drop or replace. Deferred — no replacement data available. |
| Bullet: Analytics framework (Shopping) | ⚠️ Open | No metrics available. Flag for Jack to review. |
| Bullet: Lead team of 5 PMs (Monetisation) | ⚠️ Open | Currently bullet 3 — recommend moving to bullet 1 or 2 in next pass. |

---

## About Me — 3 Draft Options

### Option 1: Technical credibility first
> *Best for: AI PM roles, platform PM roles, deep tech companies*

"Senior AI product leader shipping production-grade agentic systems and building the teams to scale them. Co-founder of SherpasDurden, where I design and deploy multi-agent orchestration, RAG knowledge bases, and voice agents that deliver measurable outcomes for enterprise clients — including 2-3x throughput gains and 60% operational cost reductions. Previously Group Product Manager at Ocado Technology, where I architected a £100M/year eCommerce monetisation platform, led a team of 5 Product Managers, and modelled a 30% TAM expansion into quick commerce. I work at the intersection of modern AI architecture and commercial product strategy — able to make the technical call and own the business outcome."

*~105 words*

---

### Option 2: Commercial outcomes first
> *Best for: Product Director roles, revenue-focused companies, B2B SaaS*

"Senior product leader with a track record of building things that generate real revenue — and the technical depth to build them right. At Ocado Technology, I architected a £100M/year eCommerce monetisation platform and led 5 Product Managers through platform transformation and international expansion. Since 2024, as co-founder of SherpasDurden, I've been designing and deploying production agentic AI systems — multi-agent orchestration, RAG, voice agents — delivering 60% operational cost reductions and 2-3x throughput improvements for enterprise B2B clients. Equally at home in strategy, discovery, delivery, and the engineering room."

*~95 words*

---

### Option 3: Problem-definition first (most distinctive voice)
> *Best for: Roles where differentiation matters, founder-friendly companies, AI-native orgs*

"I close the gap between what AI can actually do in production and what the business needs it to do. Co-founder of SherpasDurden, designing and deploying agentic AI systems — multi-agent orchestration, RAG knowledge bases, voice agents — that deliver measurable outcomes: 60% cost reductions, 2-3x throughput, 95% production reliability. Previously Group Product Manager at Ocado Technology, architecting the £100M/year advertising monetisation platform and modelling a 30% TAM expansion into quick commerce. 10+ years across the full product lifecycle — from UX research through platform strategy to agentic systems in production."

*~95 words*

---

## New Stories — Full Drafts

### Story: Failure & Recovery — Aireo Launch

**Title:** Panda/Aireo: Testing Gate Failure and Recovery

**Situation:** During the Panda/Aireo SaaS build, we were closing in on a launch deadline for beta access. I had escalated — formally and directly to the product director — that we hadn't completed end-to-end testing across the full user journey and key device sizes. Core functionality was working, but the product lacked the polish cycle. The client wanted to launch regardless, citing a conference appearance as a hard deadline.

**Task:** I owned the delivery outcome. My escalation hadn't changed the decision, which meant I was accountable for what happened post-launch.

**Action:** We launched. Within days, users were hitting visual and interaction bugs — nothing that broke the core journey, but not the quality bar we'd have met with more time. I didn't wait for direction. I assembled a triage team (2 engineers, 1 UX designer), structured recovery around the critical happy path on the most common device sizes, logged and prioritised everything in Linear, and ran the sessions myself to keep decision speed high.

**Result:** Critical bugs resolved within 2 days. The initial impression had been rougher than I wanted, but the recovery was fast and systematic. What I changed: I now build explicit testing checkpoints into every delivery contract — not as a suggestion, but as a written pre-condition for launch approval. If a client wants to override that, they sign off on the risk in writing. I will not be in that position again.

*~260 words. FAANG dimensions: Failure & Recovery (primary), Ownership (secondary)*

---

### Story: Conflict/Disagree & Commit — French Client Checkout

**Title:** Ocado: Holding Platform Integrity vs. Client Preference (French Checkout)

**Situation:** A major French grocery client — one of our multinational platform partners — wanted to implement bespoke saved-payment-card behaviour to address a documented French user preference: customers in France are significantly less comfortable storing card details than users in the UK or US. Their proposed implementation required client-specific conditional logic embedded directly in the shared checkout codebase.

**Task:** I needed to hold the line. Our platform served multiple international grocery clients. Embedding one-off client logic into shared infrastructure was precisely the decision that created years of downstream technical debt and slowed every subsequent client's delivery. But I also needed to genuinely solve the French user experience problem — not simply block the request.

**Action:** Rather than continuing to debate in meetings, I worked with the UX designer to mock up three design approaches that could address the French user preference through configurable platform behaviour rather than client-specific code. I then requested an in-person working session with the client, walked through the options with the designs in hand, and moved the conversation from "can we do this?" to "which of these three works for you?" — a question that built in a constraint: all three options stayed within the platform architecture.

**Result:** We reached agreement on an approach that met the French user experience requirement without custom platform code. The client accepted it, though not with full enthusiasm. In retrospect, I'd engage the client's UX team earlier in the design phase — co-creating the solution reduces the feeling of being handed a constrained choice, even when the constraints are legitimate.

*~270 words. FAANG dimensions: Conflict/Disagree & Commit (primary), Influence Without Authority, Technical Judgment (secondary)*

---

## Bullet Rewrites — Before/After

### SherpasDurden

**Compliance research:**
- Before: *"Designed and built multi-agent research pipeline reducing complex compliance research (GDPR, EU AI Act) from one week to one hour, delivering client-ready outputs at 60-80% completion."*
- After: *"Designed and built multi-agent research pipeline reducing complex compliance research (GDPR, EU AI Act) from one week to one hour — delivering 80% complete client-ready outputs with a structured 20% human-in-the-loop review layer for tailoring and sign-off."*

**Lead gen pipeline:**
- Before: *"Built automated lead generation pipeline with personalised AI-driven outreach, reducing content creation from hours to 5 minutes per lead with quality-based alerting for high-value prospects."*
- After: *"Built automated lead generation pipeline enabling personalised AI-driven outreach at scale — reducing per-lead content creation from hours to 5 minutes through quality-based scoring and targeting of high-value prospects."*
- Note: Removed unverified conversion/engagement claim. Efficiency metric is real and defensible.

---

### Panda / Aireo

**GTM foundation:**
- Before: *"Established go-to-market foundation: analytics framework, HubSpot CRM integration, and customer journey mapping for the UK renewable energy sector."*
- After: *"Established go-to-market foundation — analytics framework, HubSpot CRM integration, and segmentation strategy — generating 86 beta sign-up commitments from inaugural conference appearances and validating early market interest."*

**Cross-functional team:**
- Before: *"Led cross-functional team (UX, UI, product) through research and design iterations, delivering successfully to market on schedule."*
- After: *"Led cross-functional team of 9 (designers, engineers, marketing strategist) through research and design iterations across two organisations — client and agency — delivering to market on schedule."*

**Client expanding bullet:**
- Recommendation: DROP or reframe as below. Currently reads as circumstantial evidence, not Jack's impact.
- If kept: *"Delivered product with sufficient operational autonomy that the client initiated international expansion independently post-engagement — validating both product quality and knowledge transfer."*

**Launch timeline bullet (needs data):**
- Placeholder: *"Took Aireo SaaS product from concept to market launch in [X months] — architecting complete user journey from property survey through specification design and compliance tracking."*
- ⚠️ Need: actual months concept-to-launch

---

### Ocado Spain — GPM Platform

**Reorganisation:**
- Before: *"Led strategic change management: orchestrated major departmental reorganisation, pivoting 4 product teams to a new mission focused on developer productivity and internal system excellence."*
- After: *"Orchestrated reorganisation of [4/5?] product teams (~35 people) onto a new developer productivity mission, managing the full change management curve while sustaining zero attrition and improved team-to-strategy alignment."*
- ⚠️ Confirm: CV says 4 teams, Jack said 5 in conversation

**OKR framework:**
- Before: *"Introduced and implemented OKR framework across product and engineering, gaining senior leadership buy-in by demonstrating how team-level objectives connected directly to key business priorities."*
- After: *"Implemented OKR framework across 5 product and engineering teams (~35 people) — securing sustained adoption without an org-wide mandate by demonstrating clear alignment between team-level objectives and business priorities, improving executive visibility into quarterly progress."*

**PM hiring/development:**
- Before: *"Recruited, coached, and mentored a team of product managers, fostering a culture of operational excellence and continuous improvement."*
- After: *"Hired 3 Product Managers and developed 4, building team capability through structured coaching and stretch assignments — sustaining zero attrition through significant organisational change."*

**Design system:**
- Before: *"Spearheaded development of cohesive design system, significantly enhancing user experience consistency and operational efficiency across multiple product domains."*
- After: *"Drove adoption of a shared design system across 70% of product teams — reducing UI inconsistency bugs by 80% in implemented areas and cutting front-end component build time by 60%."*

---

### Ocado Spain — Senior PM Web/Mobile

**TAM expansion:**
- Before: *"Co-developed GTM strategy with C-suite executives for a new same-day grocery proposition, projected to expand the Total Addressable Market for clients by 30%."*
- After: *"Co-developed GTM strategy with C-suite for a new same-day grocery proposition, with internal modelling validating a 30% TAM expansion opportunity across urban target segments based on immediacy spend gap analysis."*

**Technical discovery:**
- Before: *"De-risked high-stakes technical initiative: led end-to-end technical discovery and systems analysis to identify key dependencies, protecting the core revenue stream."*
- After: *"Led technical discovery to protect a capacity-constrained roadmap under simultaneous demand — identifying critical dependencies that enabled both the same-day quick commerce expansion and existing multinational client commitments to proceed in parallel."*

---

### Ocado Spain — GPM Monetisation

**Bullet reordering (no content change):**
- Recommend: Move "Led team of 5 Product Managers" to bullet 1 or 2. Currently buried at position 3.

---

### Flags (no rewrite yet — need data or decision)

| Bullet | Issue | Action needed |
|---|---|---|
| React migration — Shopping Experience | Strong technical metric, missing business outcome (conversion/retention) | Jack to confirm if any correlation data exists |
| "Built and communicated product roadmap" — Shopping | Baseline PM work, no outcome | Recommend drop — replace with outcome-driven bullet or remove |
| "Created analytics framework" — Shopping | No metrics | Flag — either add metric or remove |

---

## Open Questions

1. **4 vs 5 teams:** Platform reorg — confirm which is correct
2. **Panda launch timeline:** How many months from concept to launch? (Full engagement was 14 months — was launch earlier?)
3. **READ-ONLY files:** cv-data.base.json and professional-profile.json are both marked READ-ONLY in session memory. Confirm: update directly, or create draft versions (e.g., cv-data.base.v2.json)?
4. **React migration business outcome:** Any conversion/retention data linked to the 26% load improvement?

---

*Session: 2026-03-10 | Recruiter design guide: recruitment-agent-design.md*
