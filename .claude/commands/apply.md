---
updated: 2026-03-13T00:00:00Z
description: Full job application pipeline — JD parse, company research, consultant panel strategy brief (with review gate), CV generation, ATS scoring, and candidacy brief. Produces all 6 application artifacts in a single orchestrated session.
argument-hint: [JD URL or paste JD text]
---

# /apply — Job Application Pipeline

Running the full application pipeline for: **$ARGUMENTS**

**Critical constraint:** All research (WebSearch) and all file creation must run in the **main thread**. Never spawn background Task sub-agents. Exception: the `salary-researcher` agent is invoked as a **foreground Agent** (main thread waits for completion) — this is not a background process.

---

## Stage 0: Setup

### Input detection

- **URL provided:** `WebFetch` the page → extract JD text. Preserve: source URL, site name, any recruiter or poster name visible on the page.
  - **Thin JD check:** If the extracted JD has fewer than 150 words of requirements/responsibilities (common with LinkedIn), try to find the full posting on the company's careers page via `WebSearch` for `[Company] careers [role title]`. If found, `WebFetch` that page and merge any additional detail into `jd-raw.md` (cite both sources).
- **Text pasted:** Accept raw JD text directly from `$ARGUMENTS`.

### Slug generation

Format: `YYYY-MM-DD-[company-slug]-[role-slug]`

Rules:
- Use today's date for `YYYY-MM-DD` (the day the application is created)
- Slugify: lowercase, hyphens replace spaces, strip special characters and punctuation
- If company identity is unknown (agency posting with no clear employer name): `YYYY-MM-DD-unknown-co-[role-slug]`

Examples:
- Stripe / Senior AI PM / 16 March 2026 → `2026-03-16-stripe-senior-ai-pm`
- Agency post / Product Lead / 16 March 2026 → `2026-03-16-unknown-co-product-lead`

### Create folder and write raw JD

```bash
mkdir -p applications/[slug]
```

Write `applications/[slug]/jd-raw.md`:

```markdown
# JD Raw: [Role Title]
Source: [URL if provided, otherwise "pasted"]
Retrieved: [YYYY-MM-DD]

---

[Full raw JD text, unmodified]
```

### Add entry to tracker

Read `applications/applications.json`, append a new entry:

```json
{
  "slug": "[slug]",
  "company": "[company name or 'unknown']",
  "role": "[role title]",
  "status": "discovered",
  "dateDiscovered": "[YYYY-MM-DD]",
  "source": "[URL or 'paste']",
  "jdUrl": "[URL or null]",
  "fitScore": null,
  "atsScore": null,
  "recruiterContact": null,
  "referralNotes": null,
  "salary_range": null
}
```

Write the updated `applications/applications.json`.

---

## Stage 1: JD Parse + Fit Scoring

**Load:** `@.claude/agents/jd-fit-evaluator.md`

### Extract from JD

Work through these fields systematically:

- **Real employer:** Is the company clearly named? If the JD comes from a recruitment agency, flag and attempt to identify the real employer from clues (sector, stack, team description).
- **Role title:** Exact title as written. Note if it differs from the seniority implied.
- **Role type:** IC PM / Group PM / Director / VP / Other
- **Seniority level:** Junior / Mid / Senior / Staff / Director
- **Location:** Remote / Hybrid / Office — city and country
- **Salary range:** Note if stated. If not stated, note "not stated".
- **Keywords — required (must-have):** 10–15 terms that appear as explicit requirements in the JD
- **Keywords — preferred (good-to-have):** 5–10 secondary terms
- **Implied requirements:** Read between the lines — what's signalled but not explicitly stated (e.g., "ability to influence without authority" often implies a highly matrixed org)
- **Cover letter required:** Yes / No / Not stated — note explicitly. This flag is used at Stage 3 and Stage 4.

### Fit scoring

Score the user's candidacy against this role using `data/professional-profile.json`:

- **Fit score:** 0–100 (consider: domain match, seniority match, keyword coverage, story relevance)
- **Strengths:** Direct hits — where the user's profile directly matches stated requirements
- **Gaps — critical:** Missing requirements that would likely cause rejection if unaddressed
- **Gaps — notable:** Areas where the user is weaker but bridgeable with the right framing
- **Gaps — minor:** Nice-to-haves the user doesn't have — low risk
- **Recommendation:** Apply / Tweak / Skip with rationale

**If Skip is recommended:** Surface the recommendation inline with reasoning, then gate:

```
1. "Override — proceed to research anyway"
2. "Skip — archive and move on"
```

- **Option 1 selected:** Continue to Stage 2 as normal.
- **Option 2 selected:** Execute skip procedure (see below).

### Skip procedure (used at Stage 1 and Stage 3)

When the user confirms a skip:

1. Update `applications/applications.json`: set `status` → `skipped`
2. Move folder: `mv applications/[slug] applications/archived/[slug]`
3. Regenerate `applications/applications.md`
4. Output:
```
APPLICATION SKIPPED — [slug]
Fit score:  [X]/100
Reason:     [1-line from recommendation]
Research:   preserved in applications/archived/[slug]/
Tracker:    applications.json updated (status: skipped)
```
5. Stop pipeline.

### Write `applications/[slug]/jd.md`

Use `templates/jd-template.md` structure. All sections required.

Update `applications/applications.json`: set `fitScore` to the numeric score.

---

## Stage 2: Research

**3 sequential WebSearch batches run in main thread. Salary intelligence (Batch D) is delegated to the `salary-researcher` agent (foreground invocation — main thread waits for completion).**

Reference: `@.claude/skills/job-researcher/SKILL.md` and `@.claude/skills/job-researcher/references/query-sets.md` for exact query patterns.

### Pre-research: Company identity resolution

If the JD appears to come from a recruitment agency (signals: "our client", generic JD language, no company name, agency name in header/footer):

1. Run 1–2 WebSearch queries to identify the real employer (job title + agency name + location, cross-reference LinkedIn or careers pages)
2. If resolved: treat as known company, run all 3 batches
3. If unresolved after 2 searches: **skip Batch A entirely**, proceed with B/C only

Flag unresolved identity at the top of research-brief.md: **"Real employer unknown — Batch A company research skipped."**

### Batch A — Company Deep-Dive (4–6 searches)

Skip if company unknown.

Use query patterns from `references/query-sets.md` (Batch A labels A1–A6).

Targets: recent news, funding, strategic direction, product positioning, Glassdoor interview experience + hiring timeline, tech stack, PM culture.

**Gap-flagging — use these exact phrases when searches return insufficient results:**
- "Limited public information found for [topic]. Proceeding without."
- "Glassdoor data unavailable for [company]. Interview timeline signals not available."

Never pad thin research with speculation.

### Batch B — Role Intelligence (3–4 searches)

Run for all applications (known and unknown company).

Use query patterns from `references/query-sets.md` (Batch B labels B1–B4).

Targets: what this role type requires at this seniority, compensation benchmarks (Levels.fyi + Glassdoor), PM org structure at this company, recently hired PMs.

### Batch C — Network and People Signals (2–3 searches)

Use query patterns from `references/query-sets.md` (Batch C labels C1–C3).

Targets: hiring manager background (if name identifiable), recruiter background (if external agency), candidate process reports.

**Always flag in research-brief.md:** "the user's LinkedIn network connections at [company] require manual check — not automated."

### Batch D — Salary Intelligence (salary-researcher agent)

Spawn `salary-researcher` agent (foreground — wait for completion before proceeding) with the following context:

```
- Company: [company name from Stage 1]
- Role: [role title] | Seniority: [seniority level]
- Location: [location / remote status from JD]
- Currency: [infer from location — GBP for UK, EUR for EU/[YOUR_CITY], USD for US]
- Sector: [sector from JD]
- JD salary range: [stated range from Stage 1 parse, or "not disclosed"]
- Output path: applications/[slug]/salary-intel.md
```

Wait for agent completion before writing research-brief.md.

### Write `applications/[slug]/research-brief.md`

Use `templates/research-brief-template.md`. Section headers must match template exactly — do not rename or reorder.

Read `applications/[slug]/salary-intel.md` and populate §7 SALARY INTELLIGENCE. If salary-intel.md is missing or empty, note "Salary research unavailable" in §7.

Cite all sources with URLs in Section 8 (Sources). Every factual claim must trace to a search result.

Update `applications/applications.json` status → `researched`.

---

## Stage 3: Consultant Panel Review + Strategy Brief

### Inline consultant panel synthesis

Before writing the strategy brief, synthesise three perspectives. This is a McKinsey-style panel — Claude holds all three chairs simultaneously, in the main thread, without sub-agents.

**Recruiter lens:**
"How does this candidacy look to a senior tech recruiter? What are the headline signals? What's the opening hook that makes them read on? What would give them pause?"

**Hiring Manager lens:**
"What does the HM care about in this role that the JD might not fully capture? What gaps concern them? What does the ideal candidate story sound like from their chair?"

**Domain Expert lens:**
"What domain-specific signals matter for this exact role type and company stage? What should be foregrounded that a generalist recruiter might miss?"

Panel synthesis produces the inputs for the strategy brief:
- Positioning angle (one-sentence framing of why the user is the right person for this specific role)
- Killer differentiator (what makes the user's candidacy genuinely different from the field)
- 25 target keywords (from JD analysis + semantic expansion — must include all JD must-haves + synonyms)
- Top 5–8 STAR stories from `data/professional-profile.json` matched by `relevance_tags` + `faang_dimensions`
- CV sections and bullets to update
- Gap-bridging strategy for each critical/notable gap
- Cover letter decision (if flagged at Stage 1)

### Write `applications/[slug]/strategy-brief.md`

Use `templates/strategy-brief-template.md`. Present the brief inline before gating.

### Strategy gate — AskUserQuestion

After presenting the strategy brief, gate with 3 options:

```
1. "Approved — proceed to CV generation"
2. "Request changes — [the user's feedback here]"
3. "Skip application — save research only"
```

- **Option 1 selected:** Proceed to Stage 4.
- **Option 2 selected:** Incorporate feedback, regenerate strategy-brief.md, re-present gate. Repeat until approved.
- **Option 3 selected:** Execute skip procedure (defined in Stage 1 above).

**Do not proceed to Stage 4 until Option 1 is explicitly selected.**

Update `applications/applications.json` status → `strategy-approved` once gate passes.

---

## Stage 4: CV Generation

### Copy base data file

```bash
cp data/cv-data.base.json applications/[slug]/cv-data.json
```

**Never edit `data/cv-data.base.json` directly.**

### Tailor cv-data.json

**Load:** `@.claude/agents/resume-optimizer.md`

Using the strategy brief as the guide, work through each tailorable field in cv-data.json:

| Field | Tailoring action |
|-------|-----------------|
| `title` | Pick from `_titleVariants` or write role-specific (ALL CAPS). Options: `ai_pm`, `ai_architect`, `fwd_deployed`, `technical_pm`, `product_ops`. |
| `aboutMe` | Pick from `_aboutMeVariants` or draft fresh (≤110 words). Must include: role title, differentiator, key metric ([PLATFORM_METRIC] or AI depth), what the user brings. |
| `coreSkills` | Reorder to front-load the most JD-relevant skills. 6 short phrases, 4–8 words each. |
| `additionalSkills` | Add JD target keywords not currently present. Remove least-relevant skills. Short phrases only — not sentences. |
| `experience[n].roles[m].bullets` | Reorder bullets to lead with most JD-relevant. Rewrite 1–2 bullets per role max — always with a concrete metric. |
| `experience[n].showByDefault` | Set `false` to hide roles that add no relevance for this application. |

The resume-optimizer will provide specific before/after bullet suggestions for the highest-impact rewrites.

**Never change:** company names, role titles, or dates. Factual accuracy is non-negotiable.

### Generate DOCX

Reference `.claude/skills/cv-generator/SKILL.md` for invocation rules and common errors.

```bash
node cv-generator/generate-cv.js cv-jack-[company]-[YYYY-MM] \
  --data applications/[slug]/cv-data.json \
  --output applications/[slug]/
```

Must invoke from **project root**. Never invoke from `cv-generator/` directory (breaks post_tool_use hook).

Output filename format: `cv-jack-[company-slug]-[YYYY-MM].docx`

### ATS check

Reference `.claude/skills/ats-checker/SKILL.md` for full evaluation procedure.

Run all 5 dimensions against the tailored cv-data.json:

1. Formatting compliance (binary pass/fail)
2. Semantic keyword match vs. JD must-haves (target ≥70%)
3. PM keyword library — load `references/pm-keywords.md` and check Required + AI PM tiers
4. Quantified impact — top 3 experience roles, ≥80% bullets should have metrics
5. Frequency analysis — stuffing and coverage flags

Write `applications/[slug]/ats-report.md`.

Update `applications/applications.json`: set `atsScore` to the numeric percentage.

**If keyword match <70%:** Surface the specific missing JD must-haves and their recommended cv-data.json placement. Fix and re-run ATS check before proceeding.

### Cover letter

If cover letter was flagged as required at Stage 1, or if the user requests one:

> "This JD explicitly requires a cover letter. Would you like me to draft one now?"

Do not draft unless the user confirms. (CLAUDE.md convention #6)

**When the user confirms**, load and follow `.claude/skills/cover-letter/SKILL.md`:

1. The skill's "Step 0" (application resolution) is already satisfied — the slug is known from this pipeline run.
2. Read the required inputs (strategy-brief.md, research-brief.md, jd.md, cv-data.json) — all already created by earlier stages.
3. Draft the cover letter following the skill's Five Elements, voice rules, and formatting spec.
4. Present the markdown draft to the user for review. Iterate if requested.
5. Save as `applications/[slug]/cover-letter.md`.
6. Convert to PDF:
   ```bash
   node .claude/skills/md-to-pdf/scripts/md-to-pdf.cjs \
     applications/[slug]/cover-letter.md \
     applications/[slug]/cover-letter-[company]-[YYYY-MM].pdf
   ```
7. Add `cover-letter-[company]-[YYYY-MM].pdf` to the Stage 5 summary output file list.

---

## Stage 5: Track + Candidacy Brief

### Write `applications/[slug]/candidacy-brief.md`

Use `templates/candidacy-brief-template.md`. This is the user's internal interview prep playbook — not a public document.

Required contents:

- **Positioning angle:** The one-sentence framing from the strategy brief
- **Company summary:** 5 key facts the user must know cold (from research-brief.md)
- **Top STAR stories:** 5–8 stories with trigger mapping — which interview question or topic surfaces each story
- **Gap-bridging narratives:** Scripted responses for the top 2 critical/notable gaps
- **Questions to ask:** Stage-appropriate question sets (recruiter / HM / technical)
- **Key vocabulary:** Terms to use frequently (from JD + PM library) and terms to avoid
- **Logistics:** Application method, referral context (if any), recruiter contact details

### Update tracker

Update `applications/applications.json`:
- `status` → `strategy-approved`
- Populate: recruiterContact, referralNotes (if applicable)
- Confirm: fitScore and atsScore are populated

Read `applications/[slug]/salary-intel.md` and populate `salary_range`:

```json
{
  "min": [numeric min from "What to Quote" range],
  "max": [numeric max from "What to Quote" range],
  "currency": "[GBP|EUR|USD]",
  "basis": "annual",
  "confidence": "[low|medium|high]",
  "sources": ["[source1]", "[source2]"],
  "ask": null,
  "notes": "[location/remote adjustment note, 1 sentence]"
}
```

If salary-intel.md was not written (e.g. agent failed or returned no results), set `salary_range: null`.

Regenerate `applications/applications.md` from the updated JSON. This file is auto-generated — regenerate completely, do not patch manually.

### Summary output

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
APPLICATION PREPARED — [slug]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Company:    [company]
Role:       [role title]
Fit score:  [X]/100 — [Apply / Tweak / Skip]
ATS score:  [X]% — [PASS / BELOW THRESHOLD]

Files created:
  ✓ applications/[slug]/jd-raw.md
  ✓ applications/[slug]/jd.md
  ✓ applications/[slug]/research-brief.md
  ✓ applications/[slug]/strategy-brief.md
  ✓ applications/[slug]/cv-data.json
  ✓ applications/[slug]/cv-jack-[company]-[YYYY-MM].docx
  ✓ applications/[slug]/salary-intel.md
  ✓ applications/[slug]/ats-report.md
  ✓ applications/[slug]/candidacy-brief.md

Next steps:
  → Submit application via [source / portal]
  → Update tracker: set status to 'applied' in applications/applications.json
  → Before any recruiter call: /prep [slug] --stage phone-screen
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```
