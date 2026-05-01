---
updated: 2026-03-13T00:00:00Z
description: Interview preparation brief generator. Parses slug and stage, validates the application exists in the tracker, and generates a tailored interview brief. Phase 1 supports phone-screen only — other stages output a Phase 2 stub.
argument-hint: [slug] --stage [phone-screen|interview-1|interview-2|offer]
---

# /prep — Interview Brief Generator

Generating interview prep for: **$ARGUMENTS**

Parse `$ARGUMENTS`:
- `slug` — application slug (e.g., `2026-03-16-stripe-senior-ai-pm`)
- `--stage` — interview stage

---

## Stage routing

### Unsupported stages (Phase 2 — not yet implemented)

If `--stage` is `interview-1`, `interview-2`, or `offer`, output the following and stop:

> "Stage [X] prep is not yet implemented. Phone-screen is the only supported stage in Phase 1.
>
> To track this for Phase 2 development: the feature would generate a tailored brief for a technical or hiring manager interview, including deeper FAANG dimension story mapping, a panel-prep section, and domain-specific technical questions.
>
> For now: use `/prep [slug] --stage phone-screen` as your starting point, then manually build on it for deeper rounds."

---

## Phone-Screen Prep

### 1. Validate slug

Read `applications/applications.json`. If the slug is not found:

> "Application '[slug]' not found in applications.json. Check the slug with `/logs` or review applications/applications.md, then try again."

Stop.

If status is `skipped`:

> "Application '[slug]' was evaluated and skipped (not pursued). Research is archived in `applications/archived/[slug]/`. To revisit, move the folder back to `applications/[slug]/` and update status in applications.json."

Stop.

Confirm the application has status `strategy-approved` or later. If status is `discovered` or `researched`:

> "Application '[slug]' hasn't completed the /apply pipeline yet (status: [status]). Run `/apply` first to generate candidacy-brief.md, which this command depends on."

Stop.

### 2. Load context

Read in this order — each file informs the next:

1. `applications/[slug]/candidacy-brief.md` — positioning angle, STAR story selection, gaps
2. `applications/[slug]/research-brief.md` — company intelligence, Glassdoor interview signals
3. `data/professional-profile.json` — full story bank; filter by `relevance_tags` matching the role type and `faang_dimensions` relevant to recruiter phone screens (typically: `motivation`, `trajectory`, `leadership_scope`, `impact`)

**Load:** `@.claude/agents/interview-drill-sergeant.md` for coaching framing, scoring approach, and gap-handling style.

### 3. Generate the brief

Write `applications/[slug]/interview-brief-phone-screen-[YYYY-MM-DD].md`

Use `templates/interview-brief-template.md` as the structural guide.

---

#### Section 1: Company and Role Summary

**5 facts the user must know cold** — drawn from research-brief.md, prioritised by what a recruiter is most likely to probe or be impressed by:

1. [Most important recent milestone or funding signal]
2. [What the company does and who it serves — one sentence]
3. [What the role's mandate signals about the team or company direction]
4. [Something specific from Glassdoor or process intelligence that shows the user did homework]
5. [One fact that connects the user's background to the company's situation]

---

#### Section 2: the user's Positioning Angle

From candidacy-brief.md — the one-sentence positioning, expanded into a 90-second opening the user can deliver smoothly.

Format:
- **Positioning sentence:** [one line]
- **90-second opening:** [Full text the user can practice verbatim — 120–140 words. Must include: current role/company, key career thread, specific signal of relevance to this role, and a forward-looking hook.]

**Coaching note:** What to emphasise. What to watch out for (hedging, over-explaining gaps, underselling seniority).

---

#### Section 3: 3 Top STAR Stories

Mapped to phone-screen question types most likely from a senior tech recruiter:

| Question type | Story ID | Story headline |
|---|---|---|
| Career narrative ("Tell me about yourself / your trajectory") | [story-XXX] | [one-line headline] |
| Motivation ("Why this company / why this role now?") | [story-XXX] | [one-line headline] |
| Scope ("Tell me about a complex product or initiative you led") | [story-XXX] | [one-line headline] |

For each story:
- **S:** [Situation — 1–2 sentences]
- **A:** [Action — what the user specifically did, using "I" not "we"]
- **R:** [Result — quantified outcome]
- **Coaching note:** [What to foreground, what to compress, gap-bridging if relevant]

---

#### Section 4: Gap-Handling Scripts

Top 2 gaps identified in jd.md and strategy-brief.md, with scripted responses — not frameworks, actual sentences the user can practice:

**Gap 1: [Gap description]**

> "[Scripted response — 2–4 sentences that acknowledge the gap, pivot to a bridging story or evidence, and close with confidence. Avoid hedging.]"

**Gap 2: [Gap description]**

> "[Scripted response]"

---

#### Section 5: 5 Questions for the Interviewer

Tier 1 recruiter-level questions — specific enough to show preparation, open enough to learn useful signals:

1. [Question about the role's mandate or what success looks like at 6 months]
2. [Question about the team structure or who the user would work with most closely]
3. [Question about the hiring timeline and what the next steps look like]
4. [Question about a specific company challenge or initiative from research-brief.md]
5. [Question about the culture or how PM decisions are made at this company]

---

#### Section 6: Logistics Checklist

```
[ ] Time confirmed: [time, timezone]
[ ] Format: phone / video / in-person
[ ] Who's calling: [recruiter name and title if known from research-brief.md]
[ ] Duration: [X minutes — note if unknown]
[ ] Notes platform ready (Notion / doc)
[ ] CV sent: yes / pending
[ ] LinkedIn profile up to date: yes / check
```

---

### 4. Output confirmation

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PREP BRIEF READY — [slug]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Stage:    phone-screen
File:     applications/[slug]/interview-brief-phone-screen-[YYYY-MM-DD].md
Stories:  [N] mapped (filtered by relevance_tags + faang_dimensions)
Gaps:     [N] scripted responses

Next: Read the brief. Practice the 90-sec opening out loud.
      Use the drill-sergeant agent to simulate questions when ready.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```
