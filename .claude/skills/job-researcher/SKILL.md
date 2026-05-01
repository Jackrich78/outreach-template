---
name: job-researcher
description: Research methodology for job applications — company intelligence, role signals, network context, and salary intelligence. Use at Stage 2 of /apply to research the company, role, and people before the strategy brief is drafted. Runs 3 sequential WebSearch batches in main thread: Batch A (company deep-dive including Glassdoor), Batch B (role intelligence and compensation), Batch C (network and people signals). Batch D (salary intelligence) is delegated to the salary-researcher agent (foreground invocation). Also handles company identity resolution when the JD arrives from a recruitment agency.
---

# Job Researcher

> Authority for Stage 2 of `/apply` — systematic web research that feeds `applications/[slug]/research-brief.md` before the strategy brief is drafted.

## When to Invoke

- Stage 2 of `/apply`, immediately after JD is parsed (Stage 1)
- Only run Batch A for KNOWN companies — if company identity is unresolved (agency posting), skip Batch A, proceed with B/C, flag clearly at the top of research-brief.md

## Company Identity Resolution

Run before any research batch when the JD appears to come from a recruitment agency.

**Agency posting signals:**
- No company name in the JD
- Generic "our client" language
- Consultant or agency firm name in JD header or footer

**Resolution steps:**
1. Search for job title + agency name + location
2. Look for identical JDs on LinkedIn or public careers pages
3. Cross-reference any clues in the JD (sector, team size, tech stack described)

If unresolved after 2 searches: proceed with Batch B/C only.
Flag at top of research-brief.md: **"Real employer unknown — Batch A company research skipped."**

## Research Batches

Run sequentially (not in parallel) — each batch informs the next.

For exact query patterns, read `references/query-sets.md`.

### Batch A — Company Deep-Dive (4–6 searches)

Targets: company news, strategic direction, product positioning, Glassdoor, tech stack, PM culture

**Gap-flagging language — use EXACTLY these phrases when searches return thin results:**
- "Limited public information found for [topic]. Proceeding without."
- "Glassdoor data unavailable for [company]. Interview timeline signals not available."

**Output sections to populate:**
- Company basics (HQ, headcount, funding stage, sector, key investors)
- Leadership and recent milestones (last 12–18 months)
- Glassdoor signals: interview experience reports, hiring timeline (weeks from screen to offer), culture reviews, any interview questions visible in reviews
- Tech stack and engineering culture
- Product positioning vs. competitors
- What the strategic direction signals about this role's mandate

### Batch B — Role Intelligence (3–4 searches)

Targets: what this role type requires at this seniority, compensation signals, PM org structure, recent hires

**Output sections:**
- What the role type actually means at this seniority (inferred mandate beyond the JD)
- Compensation benchmarks (Levels.fyi, Glassdoor, industry signals)
- How this company structures its PM org (if discoverable)
- Recently hired PMs at this company (if public)

### Batch C — Network and People Signals (2–3 searches)

Targets: hiring manager background, recruiter signals, process notes

**Output sections:**
- Hiring manager background and LinkedIn signals (if name is identifiable from JD or referral context)
- Recruiter background (if external agency is involved)
- Any process notes from candidates who've gone through this company's hiring recently

**Note:** Direct LinkedIn network scan (the user's 1st/2nd-degree connections at this company) requires manual input from the user — flag this as: "the user's LinkedIn network connections at [company] require manual check — not automated."

### Batch D — Salary Intelligence (delegated to salary-researcher agent)

Not run in the main thread. After Batch C completes, `/apply` spawns the `salary-researcher` agent (foreground) with role context. The agent writes `applications/[slug]/salary-intel.md`.

Main thread reads this file and incorporates findings into research-brief.md §7 (SALARY INTELLIGENCE).

See `.claude/agents/salary-researcher.md` for agent definition and output format.
See `references/query-sets.md` for D1–D4 query patterns.

## Output

Write to `applications/[slug]/research-brief.md` using `templates/research-brief-template.md`.

Section headers in the output file must match the template exactly — do not rename or reorder sections.

Update `applications/applications.json` status → `researched` after writing.

## Quality Rules

- NEVER hallucinate company data — every factual claim must trace to a search result
- ALWAYS cite sources with URLs in Section 8 (Sources) of research-brief.md
- ALWAYS state what was NOT found — gaps are as useful as findings
- If a search returns no usable results: note it explicitly and move on — never pad with speculation
- Glassdoor-specific: extract interview experience reports, hiring timeline, culture reviews, and any interview questions visible in reviews (these are the highest-value signals for interview prep)
- Never research the recruitment agency instead of the real employer — agency intelligence has no value here
