# Session Handover — FEAT-003 / Story Bank Calibration
*Generated: 2026-03-30*

## Current State

Two major things happened this session. First, a full job application was run for Monzo Senior PM EU (slug: `2026-03-26-monzo-senior-pm-eu`) — referred role via Ricardo, Jack's former Ocado manager. Second, and more significantly, that application surfaced systematic accuracy issues in `professional-profile.json` and `cv-data.base.json`. A comprehensive story calibration audit was completed, all confirmed fixes were applied to both files, and a companion calibration guide was created at `data/story-calibration-notes.md`.

The next session can use the Recruitment Panel (FEAT-003) with confidence that the story bank it works from is now calibrated to a FAANG-safe accuracy standard.

---

## Progress This Session

- [x] Completed full `/apply` pipeline for Monzo Senior PM EU (referral via Ricardo)
- [x] Generated `cv-jack-monzo-2026-03.docx` — ATS score 92%, fit score 77/100
- [x] Ran 3-round story calibration audit (Jack corrections → Challenger agent → McKinsey panel)
- [x] Applied 16 surgical edits to `data/professional-profile.json`
- [x] Applied 11 surgical edits to `data/cv-data.base.json`
- [x] Created `data/story-calibration-notes.md` — companion guide with conservative/full framing per story
- [x] Updated memory: `feedback_story_calibration_no_inflated_ab_testing.md`, `project_story_calibration.md`, `project_monzo_referral_context.md`

---

## The Core Calibration Learnings

This is the knowledge that must travel forward into every future session, panel critique, and application.

---

### Gotcha 1 — The £100M Attribution Problem 🔴

**What the profile said:** "Architected £100 million/year revenue stream"
**What actually happened:** Jack led the advertising/Martech product roadmap within Ocado's eCommerce platform. The £100M is total platform value across all clients. Jack's specific delivery: £1M+ in incremental advertising revenue over 7 months as GPM Monetisation.

**The rule going forward:** Never imply Jack created £100M in revenue. The scale signal (£100M platform) is legitimate context; the attribution claim is not. Correct framing: *"Led the advertising product roadmap within Ocado's £100M/year eCommerce monetisation platform, delivering £1M+ in new advertising revenue."*

**FAANG watch-out:** Amazon bar raisers will ask "walk me through how you drove £100M." If the honest answer is "I led one component of a platform that generates £100M," that's the answer — but it needs to be ready. The inflated version crumbles at the first probe question.

---

### Gotcha 2 — A/B Testing Rigour 🔴

**What story-008 said:** "Implemented A/B testing framework measuring basket size impact across variants" / "measured across A/B tests run over six months"
**What actually happened:** No holdout group. The decision to ship was already made. The £3.50 basket size improvement was observed in the twelve months following launch — a before/after measurement, not a controlled experiment.

**The rule going forward:** Only use "A/B test" or "A/B testing" if there was a genuine holdout group and the shipping decision was contingent on results. Otherwise: *"observed"*, *"measured following launch"*, *"we saw X improvement after shipping."*

**FAANG watch-out:** This is the highest-scrutiny claim in technical and data-oriented interviews. Meta, Google, and Amazon product sense interviewers will ask: "What was your hypothesis? How did you design the control? What sample size? What was your significance threshold?" If there was no control group, the honest answer is "we measured the impact after shipping across the full population — it wasn't a randomised holdout experiment." That answer is fine. "A/B tested" is not.

---

### Gotcha 3 — ML Ownership Inflation 🔴

**What story-008 said:** "Collaborated with the data science team to design cross-sell and upsell capabilities — 'frequently bought together' recommendations using machine learning algorithms trained on shopping behaviour data"
**What actually happened:** The ML recommendation engine already existed. Jack owned the product experience layer: which recommendation types to surface, at which checkout stages, configured per retailer. The data science team owned the model and training.

**The rule going forward:** The honest PM claim is "I owned the product decisions on top of the ML system." That IS the PM job — defining what to build and how to surface it, not training the model. The overclaim invites a probe Jack can't answer cleanly.

**Correct framing:** *"Worked with the data science team to integrate existing ML-powered recommendations — surfacing 'frequently bought together' and 'have you run out of' prompts. I owned the product layer: what to show, when, configured per retailer. The data science team owned the model."*

**FAANG watch-out:** At Google and Meta, ML PMs are expected to understand the systems they work with at a technical level. "Tell me about the ML system you built" will be followed by "what features did you use? how did you evaluate the model? what was the training approach?" If Jack didn't build it, say so — and explain what the PM contribution was instead.

---

### Gotcha 4 — The Ghost Product 🔴

**What story-009 said:** "Accelerated time-to-market through architectural reuse and established foundation for quick commerce product line" / work experience bullet: "Co-developed GTM strategy to grow market by 30%"
**What actually happened:** The same-day grocery initiative was deprioritised by approximately a year after Jack's analysis. Jack moved to the next role. The product did not launch. Jack's contribution was technical discovery and cost-impact analysis that informed senior leadership's decision to focus on existing client commitments.

**The rule going forward:** Story-009 is NOT a product launch story. It is a de-risking and executive influence story. Lead with: "My analysis identified a critical dependency on booking-slot infrastructure that served the core revenue stream — and made the delivery cost clear enough that senior leadership made an informed decision to deprioritise the initiative." That is good PM work. Claiming the product launched is not defensible.

**FAANG watch-out:** Amazon will ask "tell me about a product you shipped end-to-end" AND "tell me about a time a product was cancelled or deprioritised." These need different stories. Story-009 is the second type — and the honest version is still strong: Jack protected the core business by surfacing a risk others had missed.

---

### Gotcha 5 — Engineer Management vs. Coordination

**What story-010 said:** "Led distributed team of 25 engineers through MVP development"
**What actually happened:** Jack was the PM coordinating across 3 engineering team leads and approximately 25 engineers total. Engineers reported to their team leads, not to Jack. No direct reports.

**The rule going forward:** PM coordination across engineering teams is not people management. The honest language is *"coordinated product delivery across 3 engineering team leads and approximately 25 engineers — responsible for scope, prioritisation, and cross-workstream alignment."*

**Why the honest version is actually stronger:** Experienced hiring managers at senior levels know PMs don't manage engineers directly. Claiming "led 25 engineers" when there were 3 engineering team leads managing them will raise an immediate flag. "I coordinated across 3 team leads" is exactly what senior PMs do — it's credible and accurate.

**FAANG watch-out:** Amazon HR screens often ask "what was your team size?" followed by "did they report to you?" If the answer to the second question is "no," the first answer needs to be clear upfront.

---

### Gotcha 6 — Shared Attribution / The Ricardo Test

**What story-019 said:** "iOS App Store rating improved from 1.5 stars to 4 stars over the three years this process was active"
**What actually happened:** The NPS/CSAT process was primarily owned by the UX lead — Jack contributed but did not own it. A platform migration (which Jack was not part of) also contributed to the rating improvement during this period. The solo attribution implies personal causation Jack cannot fully support.

**The rule going forward:** When an outcome had multiple contributors, Jack's honest claim is the specific mechanism he owned — the measurement framework and feedback-to-backlog process. The rating improvement is context, not Jack's personal result.

**The Ricardo Test:** Ricardo was Jack's direct manager during this role. He is now at Monzo and shared this opportunity. Any story told in a Monzo application must survive "Ricardo reading it and knowing exactly what Jack did." This test applies to any referred application where a former colleague is in the process. When this flag is raised, use the `conservative_framing` from `data/story-calibration-notes.md` for every story.

---

### Gotcha 7 — Hypothetical Baselines

**What story-015 said:** "Reduced GDPR and EU AI Act compliance research from 1 week to 1 hour"
**What actually happened:** The 1-hour output time is real and repeatable. The 1-week baseline is an estimate of what manual research would take — not a measured prior workflow. Jack hadn't done the research manually before, so there's no controlled before/after comparison.

**The rule going forward:** If the baseline is an estimate, say so. *"Compressed what we estimated as week-long manual compliance research to approximately one hour of agent-assisted output."* The dramatic headline (40x improvement) still lands — it just needs the honest qualifier.

**FAANG watch-out:** Google specifically values systematic, evidence-based reasoning. Presenting an estimated baseline as a measured fact will be probed with "how did you measure the manual baseline?" If the honest answer is "we estimated it," that's fine — but it needs to be ready.

---

### Gotcha 8 — Client-Reported Metrics

**What story-001 said:** "2-3x faster case advice delivery"
**What actually happened:** The client reported back that they could handle approximately twice as many cases in the same time period. Self-reported; not independently instrumented. Also, "2-3x" is a range inflation — the client said "twice as many," which is 2x.

**The rule going forward:** Client-reported metrics are valid and common for PM work. Say so: *"client reported handling approximately twice as many cases in the same period."* Don't expand a client's specific "2x" statement into an undefendable "2-3x" range.

---

### Gotcha 9 — The "Eliminated" Trap

**What story-003 said:** "eliminated pricing errors"
**What actually happened:** Pricing errors were eliminated for fully automated quotes. Ambiguous product matches route to human review rather than being processed automatically. The system doesn't handle 100% of cases — it has a deliberate human fallback.

**The rule going forward:** *"Pricing errors eliminated on automated quotes; ambiguous product matches routed to human review."* The qualifier matters — but the honest version is actually the STRONGER PM story. The deliberate decision NOT to automate uncertain pricing shows production judgment: "I chose deterministic rules for pricing because errors were unacceptable, and accepted a human fallback for ambiguous cases." That is a sophisticated PM signal. The blanket "eliminated" claim is not.

---

### Gotcha 10 — Scope Precision for ICA Sweden

**What CV bullets implied:** "Enabled Ocado's franchise business model" / "enabled ICA Sweden to onboard 200 franchise stores"
**What actually happened:** Jack led the mobile app login, onboarding, and store selector experience — the consumer-facing mobile layer. The broader franchise platform architecture was not Jack's scope.

**The rule going forward:** *"Shipped the mobile app login, onboarding, and store selector experience enabling ICA Sweden's franchise model on OSP."* The 200 stores metric is still in the story; the scope attribution is accurate.

---

## FAANG Story Construction Principles

The calibration work surfaced a consistent pattern. These rules govern every future story:

**1. "I" not "we" in action blocks (Amazon-critical)**
Every STAR action block must lead with what Jack specifically did. "We built X" is not acceptable to an Amazon bar raiser. "I designed the system. I proposed the approach. I ran the analysis." Target: 80% I, 20% we.

**2. Causation must be traceable**
If you claim an outcome, describe the causal mechanism Jack owned. Multi-factor outcomes (like the iOS rating) need attribution broken down: "The broader team's product work drove the rating improvement. My specific contribution was building the feedback loop that surfaced which issues to prioritise."

**3. Methodology honesty**
If you say A/B test, be ready to describe: hypothesis, control group, treatment group, sample sizing, significance threshold. If you can't, use "observed" or "measured."

**4. The follow-up question test**
For every metric in a story, ask: "What's the follow-up question an interviewer will ask?" Prepare the honest answer. If the honest answer exposes an overclaim, fix the metric before it reaches an interviewer.

**5. The shipped/not-shipped distinction**
Amazon, Meta, and Google all distinguish sharply between "I shipped X" and "I worked on X." Deprioritised initiatives, strategy work that didn't result in a launched product, and analysis that informed a decision not to proceed — these are valuable PM evidence, but they are not "shipped product" stories.

**6. The honest version is often stronger**
Three calibrated stories are now demonstrably stronger than their overclaimed originals:
- story-003: "I chose NOT to automate pricing" shows production judgment
- story-009: "My analysis informed the decision to protect core revenue" shows executive influence and business instinct
- story-010: "I coordinated across 3 engineering team leads" shows senior PM cross-functional leadership without implying a management relationship that doesn't exist

---

## Files Modified This Session

| File | What changed |
|------|-------------|
| `data/professional-profile.json` | 16 edits: basics.summary, 10 story results/actions, 4 work experience highlights |
| `data/cv-data.base.json` | 11 edits: all 4 aboutMe variants, meta notes, 6 experience bullets |
| `data/story-calibration-notes.md` | Created — per-story scope notes, conservative/full framing, red lines, probe questions |
| `applications/2026-03-26-monzo-senior-pm-eu/` | Full application pipeline output (7 files) |
| Memory files | 3 new memory entries added |

---

## Remaining Open Items

These stories have minor open questions — not blockers, but worth confirming when convenient:

| Story | What's still open |
|---|---|
| story-003 | 60% time saving measurement basis: was it time-tracked samples or a client estimate? Jack was reminded what the story is but didn't confirm the specific measurement basis. |
| story-006 | "Sustaining for 5+ quarters" — confirm the OKR framework was still in use when Jack transitioned roles. If it lapsed, adjust. |
| story-012 | No measurable outcomes in the story. If Jack can recall any specific metrics (release cycle time, number of teams unblocked), add them. Currently usable only for technical judgment dimension. |

---

## How to Use Calibration Notes in Future Sessions

`data/story-calibration-notes.md` is the living companion to `professional-profile.json`. Load it alongside the profile when:

- Selecting stories for a strategy brief
- Reviewing candidacy brief story selections
- Running STAR story prep for an interview
- Any application where a former colleague is in the hiring process (trigger: **Ricardo test**)

The document has two framing tiers per story:
- **conservative_framing** — for referred applications where colleagues know the actual work
- **full_framing** — for anonymous applications (same accuracy, strongest defensible claim)

---

## Next Steps

1. Confirm the 3 open items above (story-003 measurement, story-006 OKR duration, story-012 metrics) — these are low-urgency quality improvements, not blockers
2. Submit the Monzo application at `https://job-boards.greenhouse.io/monzo/jobs/7622551` — mention Ricardo's referral in the application form. Update status to `applied` in `applications/applications.json` when done.
3. Run the Recruitment Panel (FEAT-003) against the calibrated story bank to assess which stories now rank highest for each role type and FAANG dimension
4. Consider building the panel's critique standard directly from the 10 calibration gotchas above — they define exactly what a FAANG bar raiser will probe

---

## Git State

- **Branch:** `main`
- **Modified:** `applications/applications.json`, `applications/applications.md`, `data/cv-data.base.json`
- **Last commit:** `6be6549` — "more applications (monzo, preply, skyscanner etc.) Updated stories to be more accurate and defendable"
- **professional-profile.json** changes appear to be in the last commit already — verify before next commit
