---
name: recruitment-panel
description: "Multi-persona critique engine for recruitment artifacts. Spawns parallel expert sub-agents (Career Coach, Hiring Manager, Devil's Advocate, Recruiter, SME) to independently evaluate STAR stories, CVs, cover letters, and cold outreach against FAANG/McKinsey-quality standards. Use when reviewing any recruitment artifact, running /panel, auditing story bank, or stress-testing application materials. Also triggers when user asks for multi-perspective feedback on interview stories or job application content."
---

# Recruitment Panel — Orchestration Skill

This skill orchestrates a panel of independent expert sub-agents that evaluate recruitment artifacts from different professional lenses. Each persona runs in isolation — no cross-contamination of verdicts. The synthesis pass surfaces consensus, conflicts, and priority actions.

The quality bar is elite-level hiring: McKinsey PEI durability (survives 20 minutes of probing), FAANG behavioral interview standards, and world-class career coaching. Not "acceptable" — world-class.

---

## When to Invoke

- `/panel` command (primary entry point)
- When the user asks for multi-perspective feedback on a STAR story, CV, cover letter, or outreach message
- When auditing the story bank for quality or dimension coverage
- When stress-testing application materials before submission
- When preparing for interviews and wanting stories critiqued

**Do NOT invoke for:** JD fit scoring (use `/apply` Stage 1), CV generation (use `/apply` Stage 4), interview brief generation (use `/prep`).

---

## Step 1: Gather Context

Prompt the user interactively for what's missing:

1. **Artifact** — paste text, file path, or story ID (e.g., "story-015"). For story-audit mode, can be "all stories" or a list of IDs.
2. **Mode** — `star-story` | `cv` | `outreach` | `cover-letter` | `story-audit`
   - If obvious from the artifact type, infer it. If ambiguous, ask.
3. **Target role + seniority** — e.g., "Senior PM (L6)" or "AI Product Lead, IC5"
   - If a JD or slug is provided, extract from there.
4. **Company/sector context** — FAANG | AI-native | startup | enterprise | consulting
   - Company name if known (enables company-mode interpretation per persona).
5. **JD text or application slug** — optional but strongly preferred.
   - If slug provided, load: `applications/[slug]/jd.md`, `applications/[slug]/strategy-brief.md`, `applications/[slug]/research-brief.md`

### Mode Detection

- **Slug or JD provided** → Application Mode (full context from application folder)
- **No slug, no JD** → General Mode (story bank calibration, general improvement)

---

## Step 2: Load Context Files

### General Mode
- Read `data/professional-profile.json` — extract the relevant story/stories
- No application-specific files loaded

### Application Mode
- Read `applications/[slug]/jd.md`
- Read `applications/[slug]/strategy-brief.md` (if exists)
- Read `applications/[slug]/research-brief.md` (if exists)
- Read relevant stories from `data/professional-profile.json`

### Story-Audit Mode
- Read `data/professional-profile.json` — all stories or specified subset
- Check `faang_dimensions` coverage across the bank
- Identify thin dimensions (failure/recovery: story-017 only, conflict: story-018 only)

---

## Step 3: Determine Persona Roster

Select personas based on mode. the user can override to request all 5.

| Mode | Personas |
|---|---|
| **star-story** | Career Coach, Hiring Manager, Devil's Advocate. Add SME if target role is technical. |
| **cv** | Recruiter, Hiring Manager, Career Coach, Devil's Advocate |
| **outreach** | Recruiter, Devil's Advocate, Career Coach |
| **cover-letter** | Career Coach, Hiring Manager, Devil's Advocate |
| **story-audit** | Career Coach, Hiring Manager, Devil's Advocate, SME |

---

## Step 4: Construct and Fan Out Agent Tasks

Spawn all selected personas **in parallel** using the Agent tool. Each Agent invocation uses:
- `subagent_type`: the panel persona agent name (e.g., `"panel-career-coach"`)
- `model`: `"sonnet"` (default; configurable per persona if quality insufficient)
- `description`: short label (e.g., "Career Coach reviews story-015")

### Panel Framing (include in every persona prompt)

Every persona Task prompt MUST begin with this framing:

> You are one of several independent expert reviewers on an elite recruitment consulting panel. Your job is to evaluate this artifact exclusively through your professional lens. You will not see other panelists' feedback. Be specific, be honest, and evaluate against world-class standards — FAANG behavioural bar and McKinsey PEI durability, not just "acceptable." Your output will be synthesised with other perspectives, so focus only on what your expertise uniquely surfaces. Do not try to be comprehensive — focus on your lens.

### Context Injection (include in every persona prompt after framing)

```
**Artifact to review:**
[paste the full artifact text]

**Mode:** [star-story | cv | outreach | cover-letter | story-audit]
**Target role:** [role title + seniority level]
**Company context:** [company name, type, sector]
**Company-specific notes:** [e.g., "Amazon L6 — enforce LP mapping and I-language" or "AI-native startup — emphasise technical depth"]

[If application mode:]
**JD summary:** [key requirements extracted from jd.md]
**Strategy brief positioning:** [positioning angle from strategy-brief.md]
```

### Mode Rubric Injection

Include the relevant mode rubric (from Step 5 below) in each persona's prompt so they know what "good" looks like for this artifact type.

### Required Output Format (include in every persona prompt)

Instruct each persona to respond in exactly this format:

```
## [Persona Name]
**Verdict:** Strong / Developing / Needs Revision
**Top issues:** (max 3, each 1-2 sentences — specific and actionable)
**What works:** (max 2, each 1 sentence — specific, not generic praise)
**Priority rewrite:** (one concrete suggestion — show the fix, not just the problem)
```

Target: ~150 words per persona. No essays.

---

## Step 5: Mode Rubrics

Include the relevant rubric in every persona's prompt for the active mode.

### star-story rubric

Evaluate this STAR/SOAR story against these criteria:
- **SOAR framing:** For senior roles, the story should foreground the Obstacle (what made this hard) not just the Task (what was assigned). If the story uses Task framing, flag whether reframing around the Obstacle would strengthen it.
- **Proportionality:** Situation/Obstacle should be 30-40% max. Action should be 50-60% (this IS the interview). Result should be 10-20%.
- **Two-layer results:** Layer 1 = immediate quantified metric. Layer 2 = business consequence (what it unlocked commercially). Both required for senior roles.
- **Personal ownership:** "I" language throughout action blocks. Flag any "we" that obscures individual contribution.
- **Decision reasoning:** The story should explain WHY this approach over alternatives, with trade-offs acknowledged.
- **Probing durability:** Would this story survive 10-20 minutes of McKinsey PEI-style follow-up? ("What exactly did you say?" "Why not X?" "What would you do differently?")
- **Verbal delivery:** Can this be told in under 3 minutes without losing substance? Does it sound natural, not rehearsed?

### cv rubric

Evaluate this CV against these criteria:
- **Signal density:** Each bullet should contain 2-3 concrete signals (skill + metric + outcome). Flag bullets that are pure responsibility descriptions.
- **ATS keyword alignment:** Do the top 3 JD requirements appear in experience bullets (not just skills section)?
- **30-second skim test:** Read only the job titles, company names, and first bullet of each role. What impression forms? Is seniority signal clear?
- **Keyword placement:** Are critical keywords in high-weight positions (title, skills, experience bullets) or buried?
- **Quantification:** Every bullet should have at least one metric (%, revenue, team size, timeline, user count).
- **Seniority match:** Does the language, scope, and complexity signal the target level?

### outreach rubric

Evaluate this outreach message against these criteria:
- **Hook (line 1):** Does it earn line 2? Is it specific to THIS person/company? Could it have been sent to 100 people unchanged? If yes, it fails.
- **Claim-to-proof ratio:** Every claim must have immediate proof (link, metric, specific reference). Unanchored assertions fail.
- **CTA:** Is the ask low-friction and specific? ("15 minutes next Tuesday" not "let's chat sometime")
- **Length:** Short enough to read on mobile without scrolling?
- **Voice:** Does it sound like the user — direct, specific, grounded? Not template language.
- **Personalisation depth:** References specific activity, decision, or challenge of the recipient?

### cover-letter rubric

Evaluate this cover letter against these criteria:
- **Argument structure:** This should make an argument the CV cannot make — not repeat the CV in prose.
- **Specificity:** References the company, role, and why NOW. Not generic.
- **Voice:** Must follow brand voice rules. Zero em dashes. No hedging phrases. Direct, confident, grounded.
- **Credibility anchoring:** Every claim grounded in evidence (specific project, metric, outcome).
- **Length discipline:** Every sentence earns its place. Cut anything that doesn't advance the argument.

### story-audit rubric

Evaluate this set of stories against these criteria:
- **FAANG dimension coverage:** Check coverage across: Ownership, Technical Judgment, Ambiguity, Customer Impact, Failure/Recovery, Conflict/Disagree & Commit, Influence Without Authority, Scale & Systems.
- **Thin dimensions:** Flag any dimension with only one story (especially failure/recovery and conflict).
- **Cross-story consistency:** Do stories contradict each other? Do they paint a coherent career arc?
- **Seniority calibration:** Do the stories collectively demonstrate L5+/IC5+ scope?
- **Gap identification:** What dimensions lack any story coverage?

---

## Step 6: Synthesis Pass

After all persona outputs are collected, the main agent produces the synthesis.

### Reading the Outputs

Read all persona outputs. Look for:
1. **Consensus issues** — flagged by 2 or more personas. These are high-confidence problems.
2. **Conflicts** — where personas disagree. These need the user's judgment. Example: Recruiter says "signal density is strong" but Devil's Advocate says "the [PLATFORM_METRIC] claim won't survive probing." Both can be true — flag it.
3. **Unique insights** — something only one persona caught that others missed. These are why the panel exists.

### Synthesis Output Format

```
## Panel Synthesis

**Consensus issues:** (problems flagged by 2+ personas — highest priority)
- [issue 1]
- [issue 2]

**Conflicts:** (where personas disagree — the user decides)
- [Persona A] says X, [Persona B] says Y. The tension is: [explanation]

**Priority actions:** (max 5, ranked by impact)
1. [most impactful change]
2. ...

**SOAR upgrade:** Yes / No — [if yes: which part of the story would benefit from obstacle-first framing, and why]

**Overall strength:** Weak / Developing / Strong / Elite
- Weak: Multiple structural issues; needs significant rework
- Developing: Foundation is solid but 2-3 specific improvements needed
- Strong: Ready for use with minor polish
- Elite: Would impress a McKinsey interviewer or FAANG bar raiser as-is
```

### Confidence Weighting

- **3+ personas agree on an issue:** High confidence. Prioritise this.
- **2 personas agree:** Medium confidence. Surface the dissent.
- **1 persona flags something unique:** Note it but don't over-weight. The value might be in the outlier perspective.

---

## Step 7: Post-Synthesis

After presenting the synthesis to the user:

1. **Ask what to do next.** Options:
   - Revise the artifact based on panel feedback (main agent does this)
   - Re-run panel on the revised version
   - Save the panel output as a report
   - Move on

2. **If story bank edits are needed:** Propose specific JSON edits to `professional-profile.json`. DO NOT apply automatically. Present each edit and wait for the user's explicit approval. This is a confirmation gate — the story bank is normally READ-ONLY.

3. **If CV edits are needed:** Apply directly to `applications/[slug]/cv-data.json` (mutable).

---

## Error Handling

- **1 persona Task fails or times out:** Synthesise from the remaining personas. Note in synthesis: "[Persona] did not complete — [their lens] was not evaluated in this pass. Consider re-running if that perspective matters."
- **2+ persona Tasks fail:** Report the error. Do not synthesise from a thin panel. Suggest re-running.
- **No artifact provided:** Ask the user to paste or specify the artifact.
- **Story ID not found in professional-profile.json:** List available story IDs and ask the user to clarify.
- **Slug not found in applications.json:** Report error, suggest checking the slug.

---

## User-Specific Context (available to all personas)

These facts are always true and should inform evaluation:

- **[YOUR_COMPANY]:** 3-person specialist AI consultancy, regulated industries (healthcare, insurance). Never "freelancer." Never "consultant" without the qualifier.
- **[YOUR_PREVIOUS_ROLE]:** Led advertising product roadmap within [PREVIOUS_COMPANY]'s [PLATFORM_METRIC]/year eCommerce monetisation platform. Delivered [REVENUE_IMPACT] in new advertising revenue. NOT "architected [PLATFORM_METRIC] revenue stream."
- **Career arc thread:** "[YOUR NAME] consistently builds the product infrastructure others couldn't figure out, by deeply understanding both the system and the people it serves."
- **External validation:** AI Workflow Starter repo (github.com/[YOUR_GITHUB_HANDLE]/project-starter) is the #1 signal.
- **Thin dimensions:** Failure/recovery (story-017 only) and Conflict (story-018 only) — zero margin at FAANG panel stage.
- **"I" not "we":** Mandatory for all action blocks, especially Amazon applications.
