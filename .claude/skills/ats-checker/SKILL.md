---
name: ats-checker
description: ATS scoring for job applications — formatting compliance, semantic keyword match, PM keyword library, quantified impact, and frequency analysis. Use at Stage 4 of /apply after CV generation. Outputs inline summary and ats-report.md. Threshold 70% keyword match to pass.
---

# ATS Checker

> Authority for Stage 4 ATS evaluation of `applications/[slug]/cv-data.json` against `applications/[slug]/jd.md`.

## When to Invoke

Stage 4 of `/apply`, immediately after `node cv-generator/generate-cv.js` completes.

---

## Inputs Required

- `applications/[slug]/jd.md` — extracted keywords (must-have + should-have sections)
- `applications/[slug]/cv-data.json` — all text fields: title, aboutMe, coreSkills, additionalSkills, experience bullets
- `applications/[slug]/strategy-brief.md` — 25 target keywords list
- `.claude/skills/ats-checker/references/pm-keywords.md` — load the 4-tier PM keyword library

---

## Evaluation Dimensions

### Dimension 1 — Formatting Compliance (binary pass/fail)

These rules are baked into cv-data.base.json — verify they have not been broken during tailoring:

| Check | Expected | Notes |
|-------|----------|-------|
| Layout | Single column | No multi-column sections |
| Font | Calibri or standard | No decorative fonts |
| Bullets | Standard characters (• or –) | No custom Unicode icons |
| No tables/images | Clean DOCX body | No embedded graphics or table elements |
| Contact in body | Not in Word header/footer | ATS parsers skip headers |
| Skills format | Short phrases 4–8 words | Not full sentences — sentences dilute keyword density |

**Result:** PASS or FAIL (with specific broken rule if FAIL)

---

### Dimension 2 — Semantic Keyword Match

Compare all JD must-have keywords against all cv-data.json text fields:

Scan: `title` · `aboutMe` · `coreSkills[]` · `additionalSkills[]` · `experience[n].roles[m].bullets[]`

**Synonym expansion — treat these as equivalent (either form counts as a match):**

| JD term | Accepted equivalents |
|---------|---------------------|
| product roadmap | roadmap planning · roadmap prioritisation · roadmap ownership |
| cross-functional | cross-functional collaboration · cross-functional stakeholder · stakeholder management |
| LLM | large language model · foundation models · language model |
| agentic / AI agents | autonomous AI · multi-agent · agent orchestration |
| A/B testing | experimentation · hypothesis testing · controlled experiments |
| GTM | go-to-market · launch planning · market launch |
| OKRs | objectives and key results · goal setting · strategy alignment |

Expand this list for role-specific terminology using the JD as the source of truth.

**Scoring formula:**

```
keyword match % = (JD must-haves covered in cv-data.json) ÷ (total JD must-haves) × 100
```

---

### Dimension 3 — PM Keyword Library

Load `references/pm-keywords.md`. Check coverage across cv-data.json.

**Thresholds by tier:**

| Tier | Apply when | Threshold |
|------|-----------|-----------|
| Required | All applications | Flag if <80% present |
| AI PM | Role is explicitly AI/ML-focused | Flag if <60% present |
| Leadership | Director-level or cross-functional leadership roles | Flag if <60% present |
| Preferred | All applications | Informational only — no flag |

For each missing keyword from Required and AI PM tiers: note which cv-data.json field would be the best placement.

---

### Dimension 4 — Quantified Impact

Inspect all bullets across the **top 3 experience roles** in cv-data.json.

Flag any bullet that contains none of:
- Percentage improvement or change (`%`)
- Monetary value (`£`, `$`, revenue figure)
- Team size (`N engineers`, `N product managers`, `N direct reports`)
- Timeframe (`in [N] months`, `within [quarter]`)
- Scale metric (user count, query volume, market size)

**Target:** ≥80% of bullets in top 3 roles should contain at least one quantified metric.

Report count: `[N] of [M] bullets in top 3 roles have metrics`

---

### Dimension 5 — Frequency Analysis

Scan all cv-data.json text fields:

- **Keyword stuffing flag:** Any single keyword phrase repeated >5 times across all fields → flag: "Keyword '[term]' appears [N] times — may trigger ATS stuffing filter"
- **Coverage gap flag:** If total unique JD keyword coverage across all fields is <20% → flag: "Low keyword density — likely to score poorly in ATS semantic matching"

---

## Threshold and Decision Rules

| Score | Outcome |
|-------|---------|
| ≥70% keyword match + formatting PASS | Proceed — write inline summary + ats-report.md |
| <70% keyword match | Surface specific missing JD must-haves with recommended cv-data.json placement. Fix and re-score before proceeding. |
| Formatting FAIL | Flag the broken rule specifically. Fix cv-data.json before re-generating DOCX. |

---

## Output

### Inline summary

Present immediately after evaluation:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ATS SCORE — [slug]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Formatting:       PASS / FAIL — [specific rule if FAIL]
Keyword match:    [X]% ([N] of [M] JD must-haves covered)
PM Required tier: [N] / [M] keywords present
PM AI PM tier:    [N] / [M] present — [PASS/FLAG] [if applicable]
Quantified impact:[X]% of top-3 role bullets have metrics ([N]/[M])
Frequency:        Clean / [specific flags]

Overall: PASS (≥70%) / BELOW THRESHOLD (<70%)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Write `applications/[slug]/ats-report.md`

Full report with:
- Dimension-by-dimension breakdown
- List of missing JD must-haves and which PM tier keywords are absent
- Recommended cv-data.json changes (field path + suggested text or keyword to insert)
- Final score and pass/fail verdict
