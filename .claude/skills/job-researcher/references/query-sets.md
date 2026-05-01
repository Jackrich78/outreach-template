# Job Researcher — Query Sets

Reference for Stage 2 of `/apply`. Use these patterns verbatim, substituting `[Company]`, `[role title]`, `[location]`, `[agency]`, and `[HM name]` with actual values from the JD.

---

## Batch A — Company Deep-Dive (4–6 searches)

Run only for **KNOWN companies**. Skip entirely if company identity is unresolved.

| Label | Query Pattern |
|-------|--------------|
| A1 — recent news | `[Company] news 2025 OR 2026 funding product launch strategy` |
| A2 — strategic direction | `[Company] product roadmap OR strategy OR AI 2025 OR 2026` |
| A3 — Glassdoor interview | `site:glassdoor.com "[Company]" interview questions OR process OR experience` |
| A4 — Glassdoor culture | `site:glassdoor.com "[Company]" reviews culture OR "hiring timeline" OR "time to offer"` |
| A5 — tech stack | `[Company] engineering blog OR tech stack OR architecture 2025 OR 2026` |
| A6 — PM culture | `[Company] product management culture OR "how we build" OR PM blog 2025` |

**Glassdoor notes:**
- Use exact company name in double quotes in Glassdoor queries
- Look for: interview experience reports, weeks from screen to offer, culture reviews, and any interview questions surfaced in reviews
- These are highest-value signals for Stage 3 consultant panel and interview prep

---

## Batch B — Role Intelligence (3–4 searches)

Run for **all applications** (known and unknown companies).

| Label | Query Pattern |
|-------|--------------|
| B1 — role mandate | `"[role title]" responsibilities skills 2025 OR 2026 seniority expectations` |
| B2 — compensation (Levels.fyi) | `[role title] [Company] salary site:levels.fyi 2025 OR 2026` |
| B3 — compensation (Glassdoor) | `[role title] [Company] salary OR compensation site:glassdoor.com` |
| B4 — PM org structure | `[Company] product team structure OR "how many product managers" OR PM org 2025` |

**Notes:**
- Run B2 and B3 as separate queries — Levels.fyi and Glassdoor have different data quality for different company types
- If company is unknown, use `[role title] [industry sector] salary` for B2/B3

---

## Batch C — Network and People Signals (2–3 searches)

| Label | Query Pattern |
|-------|--------------|
| C1 — hiring manager | `"[HM name]" [Company] LinkedIn OR background product manager` |
| C2 — recruiter signals | `[agency name] [Company] recruiting OR hiring process 2025 OR 2026` |
| C3 — candidate process notes | `[Company] interview process product manager experience 2025 OR 2026` |

**Notes:**
- C1: Only run if a hiring manager name is identifiable from the JD or referral context. Skip if unknown.
- C2: Only run if an external recruitment agency is involved. Skip for direct applications.
- C3: Always run — this surfaces process intelligence no JD will contain (timeline, format, number of rounds)
- the user's LinkedIn network connections at [company] require **manual check** — not automated. Flag this in research-brief.md.

---

## Batch D — Salary Intelligence (4 searches, run by salary-researcher agent)

Not run in the main thread. After Batch C, `/apply` spawns the `salary-researcher` agent (foreground) with role context. The agent executes these queries and writes `applications/[slug]/salary-intel.md`.

| Label | Query Pattern |
|-------|--------------|
| D1 — company Glassdoor | `site:glassdoor.com "[Company]" [role title] salary OR compensation` |
| D2 — market benchmark | `"[role title]" [seniority] salary [city OR country] 2025 OR 2026` |
| D3 — Levels.fyi | `[role title] [Company] salary site:levels.fyi` |
| D4 — sector band | `"[role title]" [sector] salary range 2025 OR 2026` |

**Notes:**
- D3: Only useful for tech companies with PM data on Levels.fyi. If no results, note and move on.
- D2: Use city if known (e.g. "[YOUR_CITY]", "London"), country otherwise.
- If JD states a salary range: include it in the synthesis as an anchor, note it explicitly.
- Currency: infer from location (GBP/EUR/USD). Default EUR for [YOUR_CITY]-based roles.
