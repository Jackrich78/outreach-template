# Story Bank Review — New & Updated Stories
*Generated: 2026-03-30 | Draft for Jack's review before writing to professional-profile.json*

> **Purpose:** All new stories written in full STAR format, plus updates to existing stories. Review each one, correct anything wrong, confirm, and I'll write them into the JSON.
>
> **Not included here:** stories confirmed clean and requiring no changes — story-002, story-003, story-004, story-006, story-009, story-011, story-015, story-016, story-017, story-019, story-020, story-021.

---

## Summary of changes

| Action | Stories |
|--------|---------|
| **Add new** (10) | Catalan Kill, Browser Policy, Cassidy Build, EU Rebuild, Passed-Over PM, Coaching PM, LiDAR, Mobile Release, Monolith/DORA, Criteo Evaluation |
| **Update** (3) | story-005 (Citrus Ad correction), story-008 (testing enrichment), story-014 (+ deep linking) |
| **Enrich / minor** (3) | story-007 (metric precision), story-013 (retrospective note), story-022 (action polish) |
| **Date correction** | story-018 → Mobile Apps PM period |
| **Retire** | story-012 (covered by newer stories) |
| **Bank (lower-tier)** | ICA Franchise Theming |
| **Confirm period** | story-008 (Shopping Experience PM or Mobile Apps PM?) |

---

## Part 1 — New Stories

---

### NEW-A: Catalan Language Support — Kill Story
**Suggested title:** Catalan Language Support — Data-Backed Kill Decision
**Career period:** PM - Shopping Experience, Ocado UK (2019–2020)
**Tags:** Data-driven decisions, stakeholder management, platform thinking, kill story

**Situation**
A grocery retailer on the platform pushed for Catalan language support in the mobile app — a culturally and politically significant request in a market where language is a live political issue.

**Obstacle** *(SOAR upgrade — replaces Task for senior-level telling)*
The real challenge wasn't the technical constraint. It was this: in a B2B2C platform serving 10+ international retailers, any decision on a single-retailer local market request sets a precedent for every future request of the same type. A 'yes' would mean committing to comparable requests from every other retailer with local market requirements. A 'no' had to be data-backed, commercially sensitive, and structured to preserve the relationship rather than just close the door — and in a market where cultural identity is politically charged, the risk of being seen as dismissing the request was real.

**Task** *(for STAR telling)*
Evaluate whether to build custom Catalan language support for a single retailer. Make a principled platform decision on whether the investment was justified.

**Action**
I ran a device market share analysis top-down for the Catalonia market to understand what proportion of users would actually benefit given the Motorola constraint. I modelled the build cost: custom Catalan language library, ongoing maintenance overhead, single-retailer scope with no platform reuse. I calculated the TAM impact: approximately 3% of the Catalan addressable market could access the feature given device constraints — building it wouldn't solve the problem for most users who wanted it. I built the data case and aligned the account manager on the recommendation before taking it to the retailer. I delivered the decision directly, with a constructive path: the right resolution was for Motorola and the Play Store to add native Catalan support, not for us to build a one-off workaround that would age badly.

**Result**
Decision not to build upheld. Retailer accepted the recommendation with the data rationale. The Motorola/Play Store escalation path gave them forward motion rather than a closed door. **[Layer 2]** By grounding the refusal in data — 3% TAM accessibility given device constraints — rather than policy, I preserved the commercial relationship while establishing the precedent that single-retailer feature requests require platform-level justification. That precedent is the lasting outcome: every future local market request across 10+ retailers points to the same analytical framework rather than requiring a fresh political negotiation each time.

**Calibration notes**
- Ownership: Jack's recommendation, aligned with account manager ✅. Jack delivered the decision directly to the retailer — the decision authority was his, not a recommendation ratified above him.
- ~3% TAM figure: derived from top-down device market share analysis ✅
- Probe: "Why not just build it if the retailer wanted it?" → One workaround for one retailer creates the precedent. Every future local market request points to this decision. The cost/benefit and platform integrity argument are clear.
- **Sensitivity note:** Jack is based in Barcelona. Use judgment — deprioritise for roles at Catalan-identity companies or any context where this story could read as dismissive of Catalan cultural identity.

---

### NEW-B: Browser Support Policy
**Suggested title:** Browser Support Policy — Engineering Clarity from Data
**Career period:** PM - Shopping Experience, Ocado UK (2019–2020); maintained for ~3 years
**Tags:** Data-driven decisions, technical credibility, engineering partnership

**Situation / Obstacle** *(SOAR framing — foregrounds what made this genuinely hard)*
Engineering teams were resolving identical browser compatibility bugs with no consistent standard — some fixing edge-case browsers affecting under 1% of users, others refusing mainstream browsers claiming out-of-scope. The hidden cost was QA duplication and unresolvable debt across multiple product teams and web/mobile properties. The political cost was sharper: any policy I set would create winners and losers across teams who each had valid reasons to prefer different thresholds, and would need to hold up to challenge from engineers, call centre leads, and retailer account managers simultaneously — with no mandate to force compliance.

**Task** *(for STAR telling)*
Define a principled, data-backed browser support policy that gave engineering a clear mandate and reduced unnecessary QA scope and tech debt.

**Action**
I pulled both top-down data (industry browser market share benchmarks) and bottom-up data (actual browser usage across Ocado's web and mobile properties). I modelled coverage vs support cost trade-offs with engineering — identifying the 80/20 point where we covered the vast majority of users at the least ongoing maintenance cost. I built a clear recommendation, facilitated stakeholder sign-off, and communicated the policy to both engineering and the call centre so each had a concrete reference.

**Result**
Policy adopted as company standard. Engineering had a clear in/out mandate for bug triage — reduced QA scope, faster resolution on in-scope issues, no more ambiguous decisions. **[Layer 2]** By setting the 80/20 threshold, engineering could stop spending cycles on edge-case browsers affecting under 1% of users and redirect that capacity to higher-value work. The call centre gained a practical reference for browser complaint escalation. The three-year durability — maintained and updated across multiple product teams, products, and two role transitions — is the outcome signal that matters: a policy that gets ignored after six months has no value; one that's still cited and updated three years later is infrastructure.

**Calibration notes**
- Process/infrastructure story — the impact is operational clarity and engineering capacity, not a revenue metric. That's appropriate for this story.
- Probe: "How did you measure the impact?" → Reduced QA scope and clearer triage; the three-year adoption track record is the durability signal.
- Scale context to add verbally: this applied across all Ocado web and mobile properties, multiple engineering teams — not a single-team policy.

---

### NEW-C: EVI Knowledge Base — Cassidy AI Build vs Buy
**Suggested title:** EVI Knowledge Base — Build vs Buy: Proving Value Fast
**Career period:** SherpasDurden (2024–2025)
**Tags:** AI strategy, build vs buy, delivery speed, commercial impact

**Situation**
A Dutch occupational health provider (EVI) needed staff to navigate complex employment rehabilitation guidance faster. Manual lookup was slow, inconsistent, and limiting caseload capacity. The challenge: deliver a working knowledge base solution quickly, within budget, and within compliance constraints as understood at the time.

**Task**
Architect and deploy a knowledge base solution that could demonstrate clear value to the client fast, without over-investing in infrastructure before the value case was established.

**Action**
I made a deliberate build vs buy decision in favour of Cassidy AI — a third-party RAG + agent platform. The rationale: fastest path to proving the value proposition with manageable upfront investment, and EU data residency requirements weren't yet a binding constraint. I built the data ingestion pipeline and refresh mechanics to keep government regulation content current as policy changed. Onboarded 5–10 staff users. The goal was value-first: demonstrate the concept works before investing in a ground-up build.

**Result**
Client reported handling approximately twice as many cases in the same time period following deployment, with the same headcount — attributing this to faster case advice delivery enabled by the AI agent. Staff were spending less time per case on information lookup and triage; the time freed went directly into handling more cases. The buy decision proved justified: value established quickly, lower upfront investment than a ground-up build, and a clear baseline for the next phase.

**Calibration notes**
- 2x throughput: client self-reported ✅ — use framing "client reported"
- Cassidy AI can be named — adds specificity to the build vs buy judgment
- This is Phase 1. Phase 2 (EU compliance rebuild) is the next story — best told together as a two-phase arc
- Probe: "Why Cassidy AI over building?" → Speed to value. The compliance requirements that later drove the rebuild weren't yet clear at the time of the initial decision. That's not a mistake — it's a deliberately staged approach.

---

### NEW-D: EVI Knowledge Base — EU Compliance Rebuild
**Suggested title:** EVI Knowledge Base — Rebuilding for EU Compliance
**Career period:** SherpasDurden (2024–2025)
**Tags:** AI strategy, technical credibility, EU compliance, build vs buy (stage two)

**Situation**
The Cassidy AI solution was working and the 2x caseload results were established. As EU data residency requirements became clearer, using a third-party US-hosted platform raised compliance concerns. Cost control and the ability to tune retrieval logic — adding custom evaluation, adjusting chunking, implementing hybrid search — were also factors the bought platform couldn't accommodate.

**Task**
Rebuild the knowledge base from scratch on EU-compliant infrastructure without disrupting the service the client was relying on daily.

**Action**
I rebuilt the system on EU-compliant infrastructure, this time designing the retrieval architecture from the ground up: chunking strategy using a chain-of-density approach — tiered document structure where the agent could call progressively deeper information layers based on question complexity. This made the retrieval agentic: rather than a flat document search, the agent navigated document tiers, which gave us more confidence in attribution (knowing which tier of source material the answer came from) at the cost of slightly slower retrieval. The chunking itself was driven by the document structure of the government rehabilitation guidance — each tier reflecting a natural structural unit of the source material — hybrid search combining semantic similarity with keyword matching (keyword matching for exact statutory references; semantic similarity for interpretive and contextual queries), and a dedicated agent retrieval layer where the AI could decide which sources to query based on question type. Implemented the evaluation framework (formalized as a separate story — AI Evaluation Framework) to ensure quality was maintained through the transition. Managed the migration to preserve service continuity.

**Result**
Full technical ownership and EU compliance achieved. Third-party subscription cost eliminated. The 2x caseload throughput was maintained through the rebuild. The two-phase arc demonstrates a deliberate approach to AI product decisions: buy to prove value fast, rebuild for compliance and control when requirements change — not a mistake corrected, but a strategy executed in stages.

**Calibration notes**
- Phase 2 result is about compliance, control, and cost — not new throughput improvements (those came from Phase 1)
- Probe: "Was the original Cassidy decision a mistake?" → No. Compliance requirements weren't binding at the time. The staged approach was deliberate: prove value, then invest in the right infrastructure.
- This story is strongest told together with Phase 1 — shows AI product maturity and judgment about when to buy vs build

---

### NEW-E: Managing the Passed-Over Senior PM
**Suggested title:** Managing a Passed-Over Senior PM — Building Trust After Promotion
**Career period:** GPM Platform, Ocado Spain (2021–2023)
**Tags:** Team leadership, emotional intelligence, org design

**Situation**
I was promoted to Group Product Manager. An experienced Senior PM on the team had also competed for the role and wasn't selected. From day one, the tension was visible — he was clearly uncomfortable reporting to someone who had beaten him to the promotion.

**Task**
Build a functional, professional working relationship and create conditions for him to continue growing — without forcing the issue or making the discomfort worse.

**Action**
I didn't force the relationship early. Managers who rush to "fix" this kind of tension usually amplify it. I gave him time to adjust without pressure, and in our 1:1s I leaned into his experience and knowledge rather than asserting authority. I made his development goals explicit and visible, so there was no ambiguity about where he could grow. I set clear ownership boundaries across the team so there was no confusion about decision rights or remit — removing a potential source of ongoing friction.

**Result**
Trust rebuilt over 1–2 months. The shift was visible in cross-functional settings — there was a moment in a broader meeting where he publicly backed my direction and bought into my decision, having come round through the collaborative process of working together rather than being managed into it. He continued to grow in his role with clear expectations in place. The initial tension didn't affect team output or team dynamics.

**Calibration notes**
- No hard metrics — this is a leadership/EQ story; that's appropriate for the dimension
- This is a different individual from the PM coached to Senior PM (NEW-F below)
- Probe: "What would you do differently?" → Possibly communicated the development path more explicitly from day one rather than waiting for trust to build — could have shortened the adjustment period

---

### NEW-F: Coaching a PM to Senior PM
**Suggested title:** Coaching a PM to Senior PM — Creating the Evidence Through Delegation
**Career period:** GPM Platform, Ocado Spain (2021–2023)
**Tags:** Coaching, talent development, team leadership

**Situation**
A PM on the platform team had the capability for Senior PM level but lacked the track record — specifically around cross-functional influence and taking ownership beyond their immediate product area. The promotion path required demonstrating impact at a team level, not just delivery in their own lane.

**Task**
Develop the PM to the point where they could make a credible case for Senior PM within the year, with a concrete track record of cross-functional leadership as the evidence.

**Action**
I ran a gap analysis against the career framework. Influence and cross-functional ownership were the gaps. I created a concrete opportunity: I had started the design system initiative and established its strategic direction — I delegated ongoing leadership of the initiative to this PM. This gave them a real mandate: influencing front-end engineers, UX designers, and product teams across the organisation without formal authority, in a context where results were visible to senior leadership. Weekly 1:1s over nine months, monthly structured development sessions to work through the decisions they were making, challenges they were navigating, and their confidence in senior stakeholder situations.

**Result**
The design system initiative reached 70% adoption across product teams, an approximately 80% reduction in UI consistency bugs in areas using it, and approximately 60% faster front-end component build time — all delivered under this PM's leadership of the initiative. Promoted to Senior PM.

**Calibration notes**
- The adoption metrics are the PM's achievement — accurate framing: "I created the opportunity and coached through it; they drove the adoption numbers"
- story-007 (Design System) and this story cover the same initiative from two perspectives. Both are valid. story-007 is Jack's story (initiated and established the direction); this story is the coaching story (delegated ownership to develop the PM).
- ✅ Confirmed: 70% adoption metric landed while Jack was still in the GPM Platform role
- Probe: "What did you do when they struggled?" → Worked through specific stakeholder situations in 1:1s — helped them identify where they were being too deferential, role-played conversations to build confidence.

---

### NEW-G: LiDAR Experiment — Resource Allocation Under Uncertainty
**Suggested title:** LiDAR vs Room Builder — Data-Driven Resource Allocation
**Career period:** Product Management Consultant, Panda/Correla (Aireo) (2024–2025)
**Tags:** Data-driven decisions, resource allocation, go-to-market judgment, retrospective

**Situation**
Heat pump installers needed accurate property dimensions for system specification. LiDAR technology was a candidate solution — fast, accurate, and potentially a premium UX signal that could drive sign-ups. The question was whether it was technically ready and whether the target market could actually use it.

**Task**
Evaluate LiDAR feasibility and contribute to a resource allocation decision that would determine the primary product direction for the property survey feature.

**Action**
I commissioned a technical spike — engineering verdict: LiDAR unreliable at its current maturity level. I ran a top-down device penetration analysis to quantify what proportion of the target heat pump installer market had LiDAR-capable devices. Data showed low penetration — if LiDAR were the only solution, the addressable market would be significantly constrained before the product had proven itself. I presented the analysis to the product director, clients, and tech lead, making the case that building LiDAR-primary would structurally cap the addressable market at a critical early stage. My recommendation: build the manual room builder as the primary solution, with LiDAR as a secondary track to revisit once device penetration improved. The team cycled back to LiDAR partway through; reconfirming the room builder as the right priority was the decision that held.

**Result**
Room builder shipped and entered pilot with early companies. The app could serve the full installer base regardless of device. Continued to be iterated post-handoff.

**Retrospective:** The device penetration data correctly identified the TAM constraint. In hindsight, LiDAR might have been the stronger go-to-market differentiator — a delighter that drove sign-ups — and the data-led framing may have underweighted that strategic value. The tension between data (wider TAM) and product instinct (differentiation) was real. A time-boxed LiDAR pilot with one willing retailer — running in parallel with the room builder rather than as a competing track — would have stress-tested the differentiation assumption without delaying the primary path. That's the experiment I'd run earlier next time.

**Calibration notes**
- Ownership: Jack had influence, not sole decision authority. Product director, client subject matter experts, and the tech lead all contributed. Correct framing: "I contributed to the resource allocation decision" — not "I made the call"
- The retrospective is the strongest part of this story at senior level — shows the ability to question your own data-led decisions
- Probe: "Do you regret the decision?" → Honest answer: I followed the data. The data was right about TAM. But I may have underweighted the value of a differentiator — a room builder is table stakes, LiDAR could have been a competitive moat.

---

### NEW-H: Mobile Release Process — Retailer Trust
**Suggested title:** Mobile Release Process — Building Fail-Forward Trust in B2B2C
**Career period:** GPM Platform, Ocado Spain (2021–2023)
**Tags:** Stakeholder management, B2B2C, change management, release management

**Situation**
In a B2B2C platform model, retailers controlled whether to accept app updates. Some were reluctant, others lacked the technical operations to manage version updates comfortably. The consequence: bug fixes couldn't reach end users unless the retailer pushed the update. Platform velocity was constrained not by engineering but by partner risk tolerance.

**Task**
Build enough trust with retailers to adopt a fail-forward release approach — more frequent releases, faster fixes, less friction at version acceptance.

**Action**
I focused on two things: transparency and recovery speed. When bugs occurred, I pushed for same-day or 1–2 day hotfixes — consistently. I used that track record to make the case: the risk isn't in releasing frequently, it's in slow recovery, and we'd demonstrated we could recover fast. I communicated proactively ahead of each release — what was changing, what the risk was, what to do if something surfaced. For retailers who simply wouldn't push new versions due to internal approval cycles or low-tech operations, I accepted that as a structural constraint rather than a failure to persuade.

**Result**
1–2 retailers adopted the fail-forward model. Others didn't. Partial win — and the honest outcome. The B2B2C lesson: platform velocity isn't just an engineering problem. You can only move as fast as your partners' risk tolerance allows, and building that tolerance takes time and a demonstrated track record.

**Calibration notes**
- Partial success is the honest and more credible result — overclaiming full adoption would invite immediate challenge
- Probe: "Why didn't all retailers adopt it?" → Structural: some had internal approval cycles that made accepting updates slow regardless of quality. It wasn't about trust — it was about procurement process.
- Best used as a B2B2C complexity / change management story, not a delivery story with a hard metric

---

### NEW-I: Breaking the Monolith — Platform Architecture and Measurement
**Suggested title:** Breaking the Monolith — DORA Metrics and SLO Guardrails
**Career period:** GPM Platform, Ocado Spain (2021–2023)
**Tags:** Technical credibility, platform thinking, engineering partnership, data-driven decisions

**Situation**
As GPM for the Platform team, the front-end had become monolithic despite a microservice backend. Feature teams were blocked waiting on shared components, engineering velocity was low, and ownership was fragmented. There was no shared measurement framework to track delivery health or surface where the platform was slowing teams down.

**Task**
Define an architectural direction enabling teams to move faster with clearer ownership, and establish a measurement framework to track progress — without waiting for a perfect definition before starting.

**Action**
I worked closely with software architects to evaluate front-end architectural options, optimising for maintainability, scalability, and extensibility. I introduced DORA metrics as the measurement framework. The defining moment: architects became absorbed in debating the perfect definition of "lead time" — when does work actually start? Rather than let the debate stall instrumentation, I redirected: "What can we start measuring now so we can learn?" The pragmatic subset we could instrument immediately was worth more than a theoretically perfect framework we'd never ship. I built an SLO dashboard with engineering for key user journey interactions — first meaningful paint, time to interactivity — with per-journey benchmarks as guardrails.

**Result**
Measurement framework established and operational. Before: deployment frequency was untracked — roughly consistent but no baseline. After: approximately 4–5 deployments per week instrumented and visible. MTTR: the team was already recovering well, and we established that most production issues were resolved within 12 hours — a baseline the team could now track and improve against. Lead time remained in progress at handoff — defining when work "starts" was the hardest problem and we agreed on an approach but needed more data to establish trends. The SLO dashboard worked as designed: a feature shipped by another PM later caused a categories page SLO breach — the dashboard surfaced it, the team refactored quickly.

**Calibration notes**
- ✅ DORA data confirmed: ~4–5 deployments/week; MTTR within 12 hours for most production issues; lead time approach agreed but still in progress at handoff
- Honest framing: "we went from not knowing to knowing" — the before/after is visibility, not performance transformation
- The strongest signal is the judgment call — redirecting architects from perfect to pragmatic. That's the CPO/VP-level moment.
- Probe: "What did DORA data show you?" → Before: we knew deployments were happening but had no consistent baseline. After: ~4–5/week tracked, MTTR within 12 hours confirmed, lead time definition agreed. Not enough data for trend decisions at handoff, but the measurement habit was established.

---

### NEW-J: Criteo Strategic Evaluation — Long-Term Advertising Platform
**Suggested title:** Criteo Strategic Evaluation — Long-Term Advertising Platform Direction
**Career period:** GPM Monetisation, Ocado Spain (2023)
**Tags:** Commercial strategy, vendor selection, strategic partnerships, platform thinking

**Situation**
The Citrus Ad integration was live and delivering advertising revenue. The question of long-term platform direction was open: was Citrus Ad the right foundation for future retail media growth, or should the platform commit to a different vendor? Three options were in play: Citrus Ad (current), Criteo, and Promote IQ (Microsoft's retail media offering).

**Task**
Lead the vendor evaluation to establish the long-term advertising platform strategy — and build the commercial and technical case to commit to a direction.

**Action**
I led the vendor evaluation end-to-end. I worked directly with strategy managers and senior leadership at the grocery retail client teams to gather the intelligence I needed on each platform's real-world proposition — not just the vendor pitch: auction mechanics, pricing economics, technical integration requirements, and how each was positioned for the grocery eCommerce vertical specifically. I ran the structured comparison across Criteo, Citrus Ad, and Promote IQ. I built the commercial and technical case to commit to Criteo as the strategic platform: better pricing economics for both Ocado and retail partners, more mature auction capabilities for grocery, and a stronger product roadmap for where retail media was heading.

**Result**
Criteo contract signed during my tenure. First features of the Criteo SDK integration were being scoped and initial implementation was underway as I transitioned out of the role. **[Layer 2]** Citrus Ad had proven the advertising concept and delivered the first £1M+, but its auction capabilities weren't built for where retail media was heading — closed-loop measurement, audience segment targeting, cross-retailer attribution. Committing to Criteo positioned the advertising function for the next generation of retail media capabilities, not just the current revenue stream. The contract gave the function a platform capable of growing with the market rather than one optimised for its current maturity.

**Calibration notes**
- This is a strategy and commercial deal story, not a full delivery story — contract signed, integration starting. The delivery story is the Citrus Ad story (story-005).
- Probe: "What happened after you left?" → Honest: early integration was in progress; I don't have visibility on what was delivered post-handoff.
- Probe: "Who made the final call on Criteo?" → Jack led the evaluation and built the commercial/technical case; the contract signing was the output of that case.
- These two stories (Citrus Ad delivery + Criteo strategic evaluation) pair well: delivered revenue now, positioned for the future.

---

## Part 2 — Updated Stories

---

### story-005 UPDATED: Retail Media Auction Platform — Citrus Ad
**Changes from current:** Remove Criteo as the delivery platform. Citrus Ad delivered the £1M+. Add: 7–8 auction placements, 3 retailers, deal-based revenue share, monitoring visibility constraint. Criteo evaluation is now a separate story (NEW-J).

**Key corrections to apply:**
- Action block: replace "selected Criteo" with "selected Citrus Ad as the delivery platform"
- Remove Microsoft/Criteo comparison framing from this story — belongs in NEW-J
- Add: deal-based revenue share model as the commercial mechanism
- Add: monitoring visibility was limited due to operating within retailer environments — honest constraint
- Stat to confirm: "7–8 auction placements across 3 retailers" — is this the right figure?

---

### story-008 ENRICHED: Checkout Optimisation + Structured Testing Discipline
**Changes from current:** Add three supporting A/B testing examples to the action block. Reframe testing methodology. Clarify HYRO. Confirm role period.

**New action block additions:**
- HYRO ("Have You Run Out Of") replenishment prompts were the largest single contributor to the £3.50 basket improvement. The product count optimisation (how many HYRO items to surface) was itself tested: increased from default to 10–15, basket value increased, then continued testing found the point of diminishing returns — too many products hurt conversion. The optimal number varied by retailer goal. Communicated the trade-off to each retailer rather than setting a single platform default.
- Checkout summary redesign: I categorised this test upfront as a regression monitor, not an uplift experiment — because the goal was to confirm the redesign didn't harm existing baseline metrics, not to prove a lift. I had high design confidence it would perform; the test existed to protect, not to discover. Two months, statistical significance confirmed, no harm. Rolled out. **[Panel note: this distinction needs to be stated as deliberate upfront categorisation, not retrospective framing — the SME flagged that "I categorised tests by purpose before running them, applying different success criteria to each" is what makes this a PM judgment signal rather than rationalisation after the fact.]**
- T&Cs link: a call centre complaint about confusion with pre-checked terms flagged a UX issue. I used call centre complaint data as the product signal — not just analytics — to trigger a fix and test. Clarified the pre-checked state, tested for no regression in conversion or complaint volume. Confirmed. Shipped.

**Reframe:** "Brought structured testing discipline — categorising tests by purpose upfront, applying different success criteria to regression monitors vs uplift experiments, and using non-obvious signals like call centre complaint data as triggers for product investigation."

**✅ Period confirmed:** Primary work was Shopping Experience PM (2019–2020). Some overlap into the Mobile Apps PM period but the core configurable checkout and recommendation work was done in the Shopping Experience PM role. story-008 company and date fields need updating: Ocado Technology UK, 2019–2020. Work experience bullets for Mobile Apps PM should be reviewed — the configurable checkout highlight may need to move or be reframed.

---

### story-014 UPDATED: ICA Franchise — Login, Onboarding, Store Selector + Deep Linking
**Changes from current:** Merge deep linking content into this story. Add ownership boundary negotiation.

**New content to add to action block:**
Also built deep linking on iOS and Android to enable seamless navigation between the new shopping app and ICA's legacy system — across approximately 100 stores. The ownership boundary was a deliberate negotiation: I delivered the linking mechanism itself, but negotiated that ICA owned the front-end widget managing the store list. Their store count was dynamic and would grow; maintaining it on our side would have created an ongoing operational dependency with no strategic value. Clean ownership boundary protected the platform team from being in the critical path of ICA's store operations.

**Result update:** ICA Sweden onboarded approximately 200 franchise stores overall; deep linking live across approximately 100 stores.

---

## Part 3 — Enrichment Notes

---

### story-007: Metric precision update
**Three changes to apply to the result block:**
1. 70% adoption definition: currently vague. Add: "measured as at least one component used in the feature" — more specific and defensible
2. 60% metric: clarify as "front-end **component** build time" specifically, not general build time
3. Action block note: add "influencing front-end engineers and UX designers alike — when a new component was coming onto the roadmap, I pushed to have it built as a reusable component rather than a one-off from the start"

---

### story-013: React customization debt — retrospective note
**Proposed addition at end of result/retrospective:**
"Retrospective: The same architectural choices that enabled a fast, clean migration later created constraints when multi-retailer customisation requirements emerged — ICA franchise theming and future B2B2C flexibility required significant work to accommodate within the React architecture. Designed for performance and consistency; should have designed for extensibility in a multi-tenant platform context."

**Note on format:** recommend adding this as a brief retrospective within story-013 rather than creating a separate story. The React migration is the main story; the customisation debt is the honest "what I'd do differently" — which interviewers respond well to.

---

### story-022: Action block — mechanism clarification
The current action correctly describes the "section complete" English phrase fix, but the underlying mechanism is more precise and should be reflected:

- The agent's **decision** to call the tool is generative — the LLM decides based on the conversation context when the stage questions are complete
- But the **conditions** under which it should call were made explicit through prompt hardening: "after completing all questions in this stage, call the tool to save the data and advance the conversation"
- The tool **execution** (saving data, passing to the next agent) is deterministic — no ambiguity once the call is made
- This lets you build a reliable conversational experience: the agent knows where it sits in the sequence, the transition is predictable, and the Dutch conversational naturalness is preserved up to the moment of tool call

**Updated framing for action block:** "I hardened the prompt for each stage transition — defining precisely when the sub-agent should call the tool rather than leaving it to contextual interpretation. The agent's decision to call remained generative, but the conditions were explicit enough to make the execution deterministic. The 'section complete' English trigger phrase in Dutch conversations was one expression of this: a semantically unambiguous marker that the current stage was complete, regardless of what the surrounding Dutch dialogue looked like."

---

## Part 4 — Date / Period Corrections

| Story | Current period in JSON | Correction |
|-------|----------------------|------------|
| story-018 (French Client Checkout) | GPM Platform (2021-2023) | ✅ Confirmed by Jack: **Mobile Apps PM (2020–2021)** |
| story-008 (Checkout Optimisation) | Mobile Apps PM (2020–2021) | ⚠️ Jack indicated Shopping Experience PM — **needs confirmation** |

---

## Part 5 — Retire Recommendation

### story-012 — Mobile SDK Strategy
**Current state:** Weak story. Process claims only, no metrics. Flagged in calibration notes as "usable only for technical judgment dimension."

**Why retire:** Its two meaningful components are now covered better elsewhere:
- The "streamlined release process" element → story-014 updated (deep linking), NEW-H (Mobile Release Process)
- The "deep links" element → story-014 updated

**Recommendation:** Remove from active use. Keep as archived reference. If ever asked specifically about SDK strategy, this exists as a thin supporting example.

---

## Part 6 — Lower-Tier / Bank

### ICA Franchise Store Theming
~50 franchisees using theming capability at point of handoff. Retailer was asking for more customisation (honest outcome reflecting platform maturity at the time). Connects to the React customisation debt note in story-013.

**Not a primary interview story.** Useful supporting context for "tell me about a complex B2B2C platform environment" or "tell me about a time you had to deliver within architectural constraints."

---

## CV Update Note

Once the JSON is confirmed and updated, the following work experience bullets should also be reviewed for consistency:

| Role | What to check |
|------|--------------|
| GPM Monetisation | Remove Criteo from the £1M revenue bullet — update to Citrus Ad |
| GPM Monetisation | Consider adding a bullet referencing the Criteo strategic evaluation (contract signed) |
| Mobile Apps PM | If story-008 moves to Shopping Experience PM, the configurable checkout highlight may need to move with it |
| PM - Shopping Experience | story-018 (French Client Checkout) date — confirm this doesn't need a work experience bullet adjustment |

---

## Open Flags

| # | Flag | Status |
|---|------|--------|
| 1 | story-008 period | ✅ Confirmed Shopping Experience PM (2019–2020) |
| 2 | NEW-I DORA data | ✅ Confirmed: ~4–5 deployments/week; MTTR within 12 hours |
| 3 | NEW-F adoption metric timing | ✅ Confirmed: 70% landed during Jack's GPM Platform tenure |
| 4 | story-012 retire | ✅ Confirmed |
| 5 | **NEW-D chunking rationale** | ⚠️ Needs Jack's input — what drove the chunking decision? (e.g., document structure, observed retrieval failures, query length distribution?) One sentence on this makes the technical claim defensible to Anthropic/Cohere interviewers. |
| 6 | **NEW-E observable evidence** | ⚠️ Needs Jack's input — one specific behavioural signal showing the SPM relationship stabilised (e.g., a project shipped together, a cross-functional moment where he backed Jack's direction, a development goal achieved). Needed for committee durability. |

---

## Panel Review — Applied Improvements
*Panel critique run: 2026-03-31 | Career Coach, Hiring Manager, Devil's Advocate, SME — story-audit mode*

### Changes applied to story-bank-review.md

| Story | Improvement |
|-------|-------------|
| NEW-A | SOAR obstacle framing added (Situation + Obstacle split). Layer 2 result added: precedent-setting value across 20+ retailers. Decision authority clarified. |
| NEW-B | SOAR obstacle framing replaces flat Situation. Layer 2 result added: engineering capacity freed from edge-case work; 3-year durability reframed as infrastructure signal. |
| NEW-C | Result causal chain fixed: explicit that headcount stayed same; outcome attributed to reduced triage time per case, not vague throughput claim. |
| NEW-D | Chunking rationale placeholder added to Action — Jack to confirm specific rationale. Hybrid search keyword/semantic split clarified (statutory references vs interpretive queries). |
| NEW-E | Observable evidence flag added to Result — Jack to provide one concrete behavioural signal. |
| NEW-G | Agency sharpened in Action: "I presented the analysis... My recommendation: build the room builder..." Retrospective resolution beat added: time-boxed parallel pilot framing. |
| NEW-J | Agency sharpened in Action: "I led the vendor evaluation end-to-end." Layer 2 result added: Criteo's auction capabilities positioned for next-gen retail media (closed-loop measurement, audience targeting). |
| story-008 | Regression monitor reasoning chain added: deliberate upfront categorisation vs retroactive framing. Different success criteria (protect vs discover) made explicit. |

### Stories cleared by panel (no structural changes needed)
NEW-D (structurally strong), NEW-F (clean delegation arc, metric attribution correct), NEW-H (honest partial win — do not inflate), NEW-I (DORA pivot moment strong — keep verbatim), story-014 update (ownership boundary negotiation is a practitioner signal — keep as-is), story-005 update (monitoring limitation framing adds credibility, not subtracts).
