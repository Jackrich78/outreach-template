# Candidacy Brief: [Company] — [Role Title]
*Created: [YYYY-MM-DD] | Generated during: /apply*

> **What this document is:** The fully-formed argument for why the user is the right hire for this
> specific role. Generated at application time. Re-read before recruiter screens and HM
> interviews. This is an externalised memory of the bet made when the application was sent.
>
> **What it is not:** A drill script. Do not fill STAR answers in full — that's day-before
> territory. The job here is to surface the right stories and arguments, not perfect the
> delivery.
>
> **Foundation:** When an interview stage is confirmed, run `/prep [slug] --stage [type]`
> to generate the day-before brief. Update this document, don't rebuild from scratch.

---

## AI Agent Instructions

**Required inputs:**
- `jd.md` → role requirements, key competencies, stated challenges
- `research-brief.md` → company context, recent milestones, technical details, interview
  process intel if available
- `strategy-brief.md` → narrative angle, star_stories_selected, gaps_to_bridge
- `data/professional-profile.json` → full STAR story bank with faang_dimensions, relevance_tags,
  keywords, company_modes

**Story selection rules (apply in order):**

1. **FAANG dimension coverage first.** The selection must cover at minimum: Ownership,
   Technical Judgment, Customer Impact, and Ambiguity. If the story bank includes a
   Failure/Recovery story (story-017) and a Conflict/Disagree story (story-018), include both
   — interviewers ask for them explicitly and candidates who haven't prepared visibly stumble.

2. **Role-relevance scoring.** For remaining slots, compute overlap between each story's
   `relevance_tags` and JD keyword categories. Prioritise stories where overlap is 3+ tags.

3. **Company mode override.** If the company has a `company_modes` entry in any story's
   schema, those stories get priority. Amazon: LP-tagged stories surface. AI-native companies
   (Anthropic, Cohere, Feedzai): [YOUR_COMPANY] production AI stories lead.

4. **Diversity constraint.** No two stories from the same company/role unless the JD
   specifically requires depth in that area. Max 2 [PREVIOUS_COMPANY] stories, max 2 [YOUR_COMPANY]
   stories, max 1 Aireo story per selection.

5. **Gap flagging is mandatory.** If any required FAANG dimension is uncovered by the
   selected stories, output a bold warning. Never silently omit a gap.

---

## 1. The Candidacy Argument

[One sentence. This is a claim a hiring manager could repeat to a hiring committee — not a
summary of the user's career, but a falsifiable argument for why he is the right person for this
specific role at this specific company.]

[Formula: "The user is the right hire for [Role] at [Company] because [specific intersection of
the user's differentiated capability] directly addresses [specific company challenge or strategic
moment], and [brief evidence of delivery at this level]."]

[If you cannot write this sentence with specificity, the application may not be ready to
proceed. Flag it.]

**Candidacy argument:**
> [One sentence here]

---

## 2. Positioning Narrative (Recruiter Screen Version)

[90 seconds when spoken aloud. Written in natural, spoken English — not CV bullet prose.
A recruiter screen lives or dies on the opening 90 seconds. This must be scripted and
rehearsed, not improvised.]

[Three paragraphs. 4–5 sentences each. Adapt from strategy-brief's narrative angle but write
it as the user would say it, not as a document.]

**Para 1 — Who I am and what I've built:**
[the user's current identity and most differentiating recent work. Start with what he does now,
not a chronological history. [YOUR_COMPANY] context rule: if mentioned, immediately add
"(3-person specialist consultancy, regulated industries: healthcare, insurance)".]

**Para 2 — Why this role, not just any AI PM role:**
[Something specific about why this company, this challenge, this moment. Must draw from
research-brief. Generic "I'm excited about the AI space" signals the candidate hasn't done
the work.]

**Para 3 — What I bring that's hard to replace:**
[The 1–2 things the user uniquely offers that most candidates at this level cannot. From
strategy-brief's narrative angle. The last sentence should be a confident forward reference:
"That's the gap I bridge." or equivalent in the user's voice.]

---

## 3. Recommended Stories

*Pre-selected from `data/professional-profile.json`. 5–7 stories. Identified and tagged here,
not scripted — full delivery work belongs in the day-before brief.*

### Mandatory Inclusions (FAANG Dimension Coverage)

| Story ID | Title | Dimension | Why Include | Company-Specific Framing |
|----------|-------|-----------|-------------|--------------------------|
| story-017 | [Title] | Failure & Recovery | Every senior interview asks for a failure story explicitly. Only one in the bank — always include. | [Any company-mode note, e.g., Amazon: use "I" not "we" in action block] |
| story-018 | [Title] | Conflict / Disagree & Commit | Maps to Amazon LP "Have Backbone." Demonstrates holding a position with evidence. Only conflict story in bank — always include. | [Company-mode note] |

> **STORY BANK GAP — ACTION REQUIRED:** Only one Failure/Recovery story and one Conflict
> story exist in the bank. For FAANG and FAANG-adjacent panel interviews, two of each are
> the minimum for confidence. If this role reaches panel stage, prepare a backup story for
> both dimensions before that stage.

### Role-Specific Selections (Highest JD Relevance)

| Story ID | Title | Dimension | Why Lead With This | Key Metric / Talking Point |
|----------|-------|-----------|-------------------|---------------------------|
| [story-XXX] | [Title from professional-profile.json] | [Dimension] | [Why this story for this JD — 1 sentence] | [Metric or phrase to lead with] |
| [story-XXX] | [Title] | [Dimension] | [Relevance] | [Metric] |
| [story-XXX] | [Title] | [Dimension] | [Relevance] | [Metric] |
| [story-XXX] | [Title] | [Dimension] | [Relevance] | [Metric] |
| [story-XXX] | [Title] | [Dimension] | [Relevance] | [Metric] |

### FAANG Dimension Coverage Check

- [ ] Ownership
- [ ] Technical Judgment
- [ ] Ambiguity
- [ ] Customer Impact
- [ ] Failure & Recovery (story-017 — mandatory)
- [ ] Conflict / Disagree & Commit (story-018 — mandatory)
- [ ] Influence Without Authority
- [ ] Scale & Systems

> **UNCOVERED DIMENSIONS:** [List any dimensions not covered by selected stories. Never
> leave this blank. If all covered, write "All eight dimensions covered."]

---

## 4. Gap-Handling Scripts

*For each gap from strategy-brief's `gaps_to_bridge`. Written as spoken bridges in the user's
voice — not bullet points, not formal prose.*

*These are the highest-anxiety moments in interviews. Having a rehearsed, confident bridge
eliminates the hesitation that signals the gap is a real weakness.*

### Gap: [Label — e.g., "No [Domain] experience"]

**Bridge script:**
> "[Exact language written as the user would say it in conversation. Should sound human, direct,
> and honest — not defensive. 3–4 sentences. Reference a specific analogous experience.]"

**Trigger questions:**
- "[Most likely question that surfaces this gap]"
- "[Second most likely question]"

---

[Repeat for each gap. If strategy-brief identifies no gaps, write:]
> No significant gaps identified for this role. Proceed with confidence.

---

## 5. Company-Specific Technical Depth

*2–3 topics specific to this company's product or technology context. Derived entirely from
research-brief. Not generic PM frameworks — this company's specific domain territory.*

*These are the talking points that separate candidates who did their homework from candidates
who read the Wikipedia page.*

### Topic 1: [Topic Name — e.g., "Three-Phase Agent Autonomy"]

**What it is:**
[1–2 sentences. The specific product, technology challenge, or market dynamic at this company.]

**the user's angle:**
[Which story or experience connects to this topic, and how to frame the connection without
overclaiming expertise the user doesn't have.]

**Prepared talking points:**
- [Specific claim that shows depth without overclaiming — grounded in the user's actual experience]
- [Specific claim]
- [Specific claim]

---

### Topic 2: [Topic Name]

**What it is:**
[1–2 sentences.]

**the user's angle:**
[Connection to the user's background.]

**Prepared talking points:**
- [Claim]
- [Claim]
- [Claim]

---

### Topic 3: [Topic Name — optional, omit if research-brief only supports two strong topics]

[Same structure, or note: "Research brief does not support a third distinct topic. Focus depth
on Topics 1 and 2."]

---

## 6. Questions to Ask

*Tiered by interview stage. Match the tier to the audience — asking a CEO-level strategic
question to a recruiter signals poor judgment. Asking "what does success look like?" in a
final-round panel signals you weren't listening in the recruiter screen.*

### Tier 1: Recruiter Screen
- [Process question — timeline, format of interview loop, why the role is open now]
- [Role-scoping question — what gap are they trying to fill with this hire?]
- [Logistics question — team location, remote/hybrid setup if not clear from JD]

### Tier 2: Hiring Manager / First-Round Panel
- [Success definition — "What does good look like in 6 months? 12 months?"]
- [Company-specific question from research-brief — something about a recent product move,
  technical decision, or strategic bet. Must be specific to this company, not generic.]
- [Team dynamics — tenure of PM team, how decisions get made between product and engineering]
- [Real challenges question — "What's the biggest thing you're getting wrong right now that
  this hire needs to help fix?"]

### Tier 3: Late Stage / Offer Stage
- [Org structure — who the user would report to and how long they've been in that role]
- [Red flag probe — one question from Section 7 that hasn't been asked yet]
- [Timeline and next steps — direct ask on decision process]

---

## 7. Red Flags to Probe

*3–5 specific concerns about this role, company, or team. What answer would cause the user to
decline or significantly deprioritise this opportunity?*

*Candidates who have a clear "no" condition ask sharper questions and come across as more
credible. This is what makes the interview bilateral.*

| Concern | Question to Surface It | Good Answer | Red Flag Answer |
|---------|----------------------|-------------|-----------------|
| [Concern — e.g., "Unclear product strategy for the role"] | [Exact question to ask] | [What a confident, clear answer looks like] | [What an evasive or concerning answer reveals] |
| [Concern] | [Question] | [Good answer] | [Red flag] |
| [Concern] | [Question] | [Good answer] | [Red flag] |

---

*When an interview stage is confirmed: run `/prep [slug] --stage [type]` to generate
the day-before interview brief. This document is the foundation — update it, don't rebuild.*
