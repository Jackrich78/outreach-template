# Story Calibration Notes
*Last updated: 2026-03-26 | Companion to data/professional-profile.json (read-only)*

> **Purpose:** Accurate scope notes for each STAR story, developed through application calibration and interview prep. Use this alongside the profile when selecting and framing stories for CVs and candidacy briefs.
>
> **Status codes:** ✅ Confirmed by Jack | ⚠️ Agent-flagged, needs Jack confirmation | 🔴 High priority fix
>
> **Versioning:** Rather than two full story versions, each entry has a `conservative_framing` (for referred/scrutinised applications where former colleagues may review) and a `full_framing` (for anonymous applications). When Ricardo or any former Ocado colleague is in the process, use conservative framing only.

---

## basics.summary

**Profile says:** "architecting a £100M/year eCommerce monetisation platform"
**Issue ✅:** Jack led the advertising/Martech component. £100M is total Ocado platform value across all clients. His specific contribution was the advertising product roadmap.
**Conservative framing:** "led product across Ocado's eCommerce platform — including the £100M/year monetisation function — and co-founded SherpasDurden..."
**Full framing:** "leading product strategy for Ocado's £100M/year eCommerce monetisation platform"
**Red line:** Never say "architected a £100M revenue stream" — implies Jack created £100M in new revenue.

---

## story-001 — EVI Knowledge Base: 2-3x Case Processing Speed

**Profile says:** "2-3x faster case advice delivery, increased case throughput without adding headcount"
**Issue ✅ (confirmed):** Client reported they could handle approximately twice as many cases in the same time. Self-reported, not independently measured. The "2-3x" range is an elaboration — client specifically said twice as many cases = 2x throughput.
**Conservative framing:** "Client reported handling approximately twice as many cases in the same time period following deployment, without adding headcount."
**Full framing:** Same — the honest version is cleaner and more specific.
**Red line:** Never say "2-3x faster" — the client said "twice as many cases." Use the specific claim.
**Probe question:** "How did you measure that?" → "Client self-reported. They tracked caseload capacity before and after deployment and told us they were handling roughly twice as many cases in the same period."

---

## story-002 — EVI Intake Voice Agent: 60% Cost Reduction

**Profile says:** "Reduced operational costs by 60% — calculated by comparing average specialist staff salary pro-rated to time per intake call against token cost"
**Status:** ✅ Clean — methodology is explicitly stated and transparent. Already well-calibrated.
**Note:** Ensure CV bullets say "pilot phase" not "deployed at scale" — the story correctly flags it as pilot.
**Probe question:** "Is this in production or still in pilot?" → Answer honestly: pilot, designed for 20K cases/month at scale.

---

## story-003 — Vertical Farming Quote Automation: 60% Time Savings

**Profile says:** "Reduced back-office processing time by 60%, eliminated pricing errors"
**Issue ✅ (partially confirmed):**
- Human fallback confirmed: system routes uncertain product matches to human review, so "eliminated pricing errors" is too strong for a blanket claim.
- 60% measurement basis: still to confirm — time-tracked samples or estimate?
**Conservative framing:** "Reduced back-office quote processing time by approximately 60%. Used LLM extraction for product identification (accepting some ambiguity in exchange for handling non-standard inputs) but deterministic rules for pricing — because pricing errors were unacceptable. Ambiguous matches routed to human review rather than guess."
**Full framing:** Same — the honest version is stronger. The deliberate choice not to automate pricing is the most sophisticated PM signal in this story.
**Red line:** Never say "eliminated pricing errors" as a blanket claim. The system prevents errors on automated quotes; uncertain cases go to human review.
**Still to confirm from Jack:** How was the 60% measured?
**Probe question:** "How did you handle cases the system couldn't match?" — Strong answer: deliberately routed to human review; chose rules for pricing over ML because errors were unacceptable.

---

## story-004 — Aireo SaaS: Zero-to-Launch GTM

**Status:** ✅ Clean. Pricing model rationale is specific and defensible. "Client now expanding independently" is a genuine external signal.
**Minor note:** "Subscription pricing model validated against SME market economics" — softened version: "subscription model held through initial market traction." Use if questioned.

---

## story-005 — Programmatic Advertising: £100M Revenue + 1% Annual Growth

**Profile says:** "Led the product roadmap for Ocado's £100M/year eCommerce monetisation platform, driving 1% annual revenue growth"
**Work experience highlights say:** "Architected £100 million/year revenue stream"
**Issue 🔴 (confirmed by Jack):**
- £100M is total Ocado platform value across ALL clients, not revenue Jack created
- Jack led the advertising/Martech component (GPM Monetisation, 7 months: March–October 2023)
- Actual delivery: £1M+ in incremental advertising revenue from the Criteo/programmatic integration
- "Architected £100M revenue stream" implies Jack created £100M in new revenue — factually wrong
- Note: Advertising platform was Citrus Ad AND Criteo (both were evaluated/used — confirmed by Jack as "more complicated, kind of both")
**Conservative framing:** "Led advertising product roadmap within Ocado's £100M/year eCommerce monetisation platform, delivering £1M+ in new advertising revenue through programmatic integration."
**Full framing:** Same — the honest version is still strong. No separate full version needed.
**Red line:** Never say "architected £100M revenue stream." Never imply Jack is responsible for £100M of revenue.
**Probe question:** "Walk me through how you drove £100M." → Correct answer references the total platform value, Jack's contribution to it, and the £1M incremental delivery.

---

## story-006 — OKR Framework: Organisational Transformation

**Status:** ✅ Clean. Zero attrition, adoption timeline, PM hiring and development numbers are specific.
**Note to confirm:** "Sustaining for 5+ quarters" — confirm this was still in use when Jack transitioned/left. If it lapsed, adjust.

---

## story-007 — Design System: 70% Adoption, 80% Bug Reduction, 60% Build Time

**Profile says:** "70% adoption, reducing UI inconsistency bugs by 80%, cutting front-end build time by 60%"
**Issue ✅ (confirmed):**
- 70% adoption: real measurement — teams using the new component divided by total teams ✅
- 80% bug reduction: based on UI component bug ticket volume tracked over ~6 months and how it declined. Real data but imprecise ("more arbitrary" per Jack). Scoped to areas using the design system.
- 60% build time: throughput time data plus engineer self-reported speed feedback. Mixed measurement.
**Conservative framing:** "70% adoption across product teams [measured as teams using component library / total teams]. Bug tickets for UI components dropped by approximately 80% in areas where the design system was adopted, tracked over six months. Engineers reported approximately 60% faster build time for new components, supported by output throughput data."
**Full framing:** In written CV bullets, use `~80%` and `~60%` to signal estimation without undermining the figures. In verbal telling, tier by confidence: lead with the 70% (clean), then the 80% (ticket-based), then the 60% (mixed).
**What to lead with:** "Drove 70% adoption without a mandate — the key challenge was making it easier to use the system than to build from scratch."
**Probe question:** "How did you measure the 80% bug reduction?" → "We tracked UI component bug ticket volume over six months before and after adoption in those teams — it dropped by about 80% in areas where the design system was in use. Not a controlled experiment, but a consistent pattern across six months of data."

---

## story-008 — Checkout Optimisation: £3.50 Basket Increase

**Profile says:** "Collaborated with the data science team to design cross-sell and upsell capabilities...Implemented A/B testing framework...Increased average basket size by £3.50, measured as an aggregate across A/B tests run over six months"
**Issue 🔴 (confirmed by Jack):**
1. **ML ownership**: Jack did NOT build the recommendation engine — it already existed. Jack owned the product experience layer: what recommendation types to surface, when, how to configure per retailer.
2. **A/B testing**: No holdout group. They were going to ship it anyway. "Observed improvement" not "A/B tested result."
3. **Timeline**: Six months → twelve months is more accurate (Jack's correction).
**Conservative framing:** "Owned product experience design for recommendation features surfaced in checkout — determining which recommendation types to surface, how they were presented, and how they were configured per retailer, integrating with the existing ML recommendation engine. Observed a £3.50 average basket size improvement over twelve months."
**Full framing:** Same — no separate inflated version.
**Red line:** Never say "designed ML recommendations" or "A/B tested." Never imply Jack built or designed the recommendation model.
**Probe question:** "Walk me through the ML collaboration — what did you design vs what did the data science team own?"

---

## story-009 — Quick Commerce: De-risking Technical Initiative

**Profile says (work experience):** "Co-developed GTM strategy to grow market by 30%"
**Profile says (story result):** "Developed GTM strategy projecting 30% TAM expansion...Accelerated time-to-market"
**Issue 🔴 (confirmed):**
- The same-day grocery initiative was ultimately DEPRIORITIZED and pushed back a year. Jack then moved off the project.
- Jack's actual contribution: led technical discovery and cost-impact analysis that helped senior leadership understand the delivery cost and impact on the existing roadmap. The senior leadership team made the strategic decision to focus on existing client commitments instead.
- "Accelerated time-to-market" is wrong — the product was deprioritized, not launched.
- "Established foundation for quick commerce product line" is misleading.
- "Co-developed GTM strategy to grow market by 30%" conflates projection with achievement — and the initiative didn't proceed.
**Honest reframe:** This is an analysis and executive-influence story, not a GTM/launch story. Jack's value was informing a sound strategic decision, not driving a product to market.
**Conservative framing:** "Led technical discovery and cost-impact analysis for a same-day delivery initiative — identifying dependencies on the core revenue stream and modelling delivery trade-offs. Presented findings to senior leadership; the analysis informed their decision to focus on existing client commitments, avoiding a high-risk distraction to the core roadmap."
**Full framing:** Same. The honest version is respectable PM work (de-risking, executive communication, protecting the core business) — just not a GTM or launch story.
**Red line:** Never say "grew market by 30%", "accelerated time-to-market", or "established foundation for quick commerce." The product was deprioritized. The contribution was analysis and strategic clarity.
**Best use of this story:** "Influence upward" or "navigating ambiguity" dimensions. Maps to: technical judgment, de-risking, executive communication. NOT: ownership of a shipped product.

---

## story-010 — International Expansion: 25 Engineer Team Leadership

**Profile says:** "Led distributed team of 25 engineers through MVP development"
**Issue ✅ (confirmed):** NOT direct reports. 3 engineering team leads plus their engineers (~25 total). Jack was the PM — responsible for scope, prioritisation, cross-workstream alignment. Engineers reported to team leads, not to Jack.
**Conservative framing:** "Coordinated product delivery across 3 engineering team leads and approximately 25 engineers, responsible for scope, prioritisation, and cross-team alignment for an international expansion MVP."
**Full framing:** Same. More credible for a PM role than implying direct management of engineers.
**What to lead with:** The deprioritisation call — cutting configurable checkout to protect the compliance/internationalisation scope needed for market entry.
**Red line:** Never say "led" or "managed" 25 engineers. The relationship was PM coordination across engineering team leads.
**Probe question:** "Did those engineers report to you?" → "No — they reported to their engineering leads. My role was product: scope, priorities, cross-team alignment."

---

## story-011 — UX Research Community

**Status:** ✅ Clean. Early career role with no hard metrics to probe. No accuracy concerns.

---

## story-012 — Mobile SDK Strategy

**Status:** Weak on measurable outcomes (process claims only). Not an accuracy issue — a completeness gap. Use for technical judgment dimension, not impact.
**If asked about impact:** "This was foundational platform work — the impact was in what it unlocked rather than a single number."

---

## story-013 — React Migration: 26% Page Load

**Status:** ✅ Clean. p50 metric is specific and credible. Honest dissent note is already in the story.

---

## story-014 — Franchise Business Model: ICA Sweden

**Profile says:** "Led development of new login and onboarding flow supporting multi-tenant architecture" and references ICA Sweden onboarding "approximately 200 franchise stores"
**Issue ✅ (confirmed by Jack):** Jack specifically led the mobile app store selection and login/onboarding flow that enabled the franchise model. This was the mobile app experience layer — the store selector mechanism, the multi-tenant login flow — NOT the full franchise platform architecture.
**Conservative framing:** "Led the mobile app login, onboarding, and store selector experience that enabled ICA Sweden's franchise model on OSP — Scandinavia's leading grocery retailer onboarding approximately 200 franchise stores."
**Full framing:** Same — accurate as-is when scoped to the mobile app experience layer.
**Red line:** Never say "led the ICA Sweden franchise expansion" or "architected the franchise platform" — Jack owned the mobile app experience layer, not the full franchise system.
**Probe question:** "What was your specific contribution to the ICA expansion?"

---

## story-015 — Multi-Agent Systems: GDPR Research Acceleration

**Profile says:** "Reduced GDPR and EU AI Act compliance research from 1 week to 1 hour"
**Issue ✅ (confirmed):** The 1-week baseline was hypothetical — an estimate of what manual research would take, not a measured prior workflow. The 1-hour output time is real. The comparison is legitimate in spirit but the baseline is estimated.
**Conservative framing:** "Built a multi-agent research framework that compressed what we estimated as week-long manual compliance research cycles to approximately one hour of agent-assisted output. Applied across 3-4 client engagements. Outputs at 60-80% completion, requiring human review before client delivery."
**Full framing:** Same — no separate inflated version. The framework and GitHub repo (AI Workflow Starter) are the primary signal; the time comparison is supporting evidence.
**What to lead with:** "Built a reusable multi-agent framework for complex research-to-delivery workflows. Deployed across 3-4 client projects. Open-sourced as AI Workflow Starter on GitHub."
**Red line:** Never present "1 week → 1 hour" as a controlled before/after measurement. If asked: "The one-hour output time is real and repeatable. The one-week baseline is our estimate of equivalent manual work — we hadn't done it manually, so it's a structured estimate, not a measured comparison."
**Probe question:** "How did you measure the 1-week baseline?" → Honest answer: "We estimated it — we hadn't run the same research manually before, so we modelled what it would take. The one-hour output is real. The comparison is directionally accurate but the baseline is an estimate."

---

## story-016 — AI Evaluation Framework

**Status:** ✅ Clean. Best-calibrated technical story in the bank. Methodology is specific and defensible. Use freely for AI-native roles.
**Note:** "Prevented PII leakage" — confirm this was validated through pre-processing guardrails and test runs, not just an absence of incidents.

---

## story-017 — Aireo Launch: Testing Gate Failure

**Status:** ✅ Clean. Already a calibrated failure-and-recovery story with honest retrospective.

---

## story-018 — French Client Checkout: Platform Integrity

**Status:** ✅ Clean. Data point (30% of French users wanted to save their card) should be confirmable from analytics. Resolution is specific and believable.

---

## story-019 — NPS/CSAT: iOS 1.5 to 4 Stars

**Profile says:** "iOS App Store rating improved from 1.5 stars to 4 stars over the three years this process was active"
**Issue 🔴 (confirmed by Jack):**
1. Primarily the UX lead's domain — Jack contributed to but did not own the NPS/CSAT work
2. Platform migration occurred during this period (Jack was not part of it) — also contributed to the rating improvement
3. Jack's specific contribution: established the measurement framework and detractor-to-backlog process
4. Ricardo was Jack's direct manager in this role and knows the division of ownership
**Conservative framing:** "Collaborated with UX lead to establish NPS and CSAT measurement cycles, building a systematic detractor-to-backlog process that connected customer feedback directly to product prioritisation."
**Full framing:** "Co-established customer satisfaction measurement framework — NPS/CSAT review cadence, quarterly detractor theming, and feedback-to-backlog process — alongside the UX lead. Over three years of this process being active, the iOS App Store rating improved from 1.5 to 4 stars, driven by the broader product and UX team acting on themed feedback."
**Red line:** Never say "I drove the iOS rating from 1.5 to 4 stars" — this attributes the full improvement to Jack personally. Never claim solo ownership of this story with Ricardo in the room.
**Probe question:** "Walk me through what you personally did on that NPS programme."

---

## story-020 — Platform Re-org: Disagreeing with VP

**Status:** ✅ Clean. Honest disagree-and-commit story with accurate outcome (VP won, Jack committed, struggled as predicted).

---

## story-021 — Aireo Payments: Influencing Resistant Engineer

**Status:** ✅ Clean. Result is appropriately calibrated — acknowledges UX rework needed. No overclaiming.

---

## story-022 — Voice Agent Language Failure: Dutch Tool Calling

**Status:** ✅ Clean. Specific root cause, specific fix, honest retrospective. One of the strongest technical stories in the bank.

---

## Priority Fix Queue

All items confirmed. Ready to update professional-profile.json pending Jack's explicit sign-off.

| Priority | Story | What changes | Confirmed |
|----------|-------|-------------|-----------|
| 🔴 1 | basics.summary | "architecting a £100M/year eCommerce monetisation platform" → "leading product across Ocado's eCommerce platform, including the £100M/year monetisation function" | ✅ |
| 🔴 2 | story-005 (+ work experience highlights) | "Architected £100M revenue stream" → "Led advertising product roadmap within Ocado's £100M/year eCommerce platform, delivering £1M+ in new advertising revenue" | ✅ |
| 🔴 3 | story-008 | Remove "designed ML recommendations" → "integrated with existing engine, owned product experience layer"; remove "A/B tested" → "observed improvement"; "six months" → "twelve months" | ✅ |
| 🔴 4 | story-009 (+ work experience) | Full reframe: NOT a GTM/launch story. Product was deprioritized. Jack led analysis + de-risking that informed senior leadership's decision to focus on existing clients. Strip "accelerated time-to-market", "established foundation", "grow market by 30%" | ✅ |
| 🔴 5 | story-019 | Remove solo attribution of iOS rating; credit UX lead collaboration; note team effort on outcome; platform migration also contributed | ✅ |
| ⚠️ 6 | story-014 | Scope explicitly to mobile app login/onboarding/store selector experience — not full franchise architecture | ✅ |
| ⚠️ 7 | story-001 | "2-3x faster" → "client reported approximately 2x throughput improvement (self-reported)" | ✅ |
| ⚠️ 8 | story-003 (+ work experience) | "eliminated pricing errors" → "pricing errors eliminated on automated quotes; ambiguous matches routed to human review". 60% = client-reported estimate | ✅ |
| ⚠️ 9 | story-007 | Add `~` to 80% and 60% metrics; note measurement basis (ticket-volume tracking + throughput/self-report respectively) | ✅ |
| ⚠️ 10 | story-010 | "Led 25 engineers" → "coordinated product delivery across 3 engineering team leads and ~25 engineers" | ✅ |
| ⚠️ 11 | story-015 | "1 week to 1 hour" — add: baseline was estimated, not measured. Output time is real. | ✅ |

---

## On Multiple Versions

The existing `company_modes` entries (Amazon, Meta, Google) handle tone and LP framing. This document handles accuracy.

**Recommendation: Two framing tiers, not full duplicate stories.**

- **Conservative** — for referred applications, former colleague reviewers, or FAANG bar raiser panels. Uses precise scope language, no round causation claims, explicit collaboration attribution.
- **Full** — for anonymous applications. Uses the strongest defensible framing. Still accurate, but not volunteering caveats.

**Audience-specific vocabulary notes (to be applied via CV tailoring, not story rewrites):**
- Consumer PM roles (Monzo, Back Market): lead with EU market launches, customer research, cross-functional delivery. De-emphasise AI architecture.
- AI-native roles (Anthropic, Feedzai, Cohere): lead with story-015, story-016, story-022. Use ML/agentic vocabulary.
- FAANG LP-heavy (Amazon): apply company_modes.amazon for each story. "I" language throughout. 80% I / 20% we.
- Platform/Internal tools: lead with story-006, story-007, story-014 (configurable systems angle).
