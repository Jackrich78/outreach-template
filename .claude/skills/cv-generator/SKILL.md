---
name: cv-generator
description: [YOUR NAME]'s CV generator. Use when generating a tailored CV DOCX for a job application — invoking generate-cv.js with correct flags, knowing which cv-data.json fields to change per role, applying ATS format rules, and diagnosing generation errors. Also the authority for invocation syntax and ATS requirements.
---

# CV Generator

> Authority for `cv-generator/generate-cv.js` — the Node.js script that reads a cv-data.json and outputs a formatted A4 DOCX. This file is the single source of truth for invocation and tailoring.

## Invocation

**Always invoke from the project root.** Running from `cv-generator/` breaks the post_tool_use hook.

```bash
node cv-generator/generate-cv.js [output-name] \
  --data applications/[slug]/cv-data.json \
  --output applications/[slug]/
```

Example:
```bash
node cv-generator/generate-cv.js cv-jack-stripe-2026-04 \
  --data applications/stripe-senior-pm-2026-04/cv-data.json \
  --output applications/stripe-senior-pm-2026-04/
```

Flags:
- `[output-name]` — output filename without `.docx` extension (default: `cv-output`)
- `--data` — path to cv-data JSON (default: `cv-generator/cv-data.json`)
- `--output` — directory to write `.docx` into (default: `cv-generator/`)

## Data File Workflow

Never edit `data/cv-data.base.json`. Copy it to the application folder first, then tailor the copy:

```bash
cp data/cv-data.base.json applications/[slug]/cv-data.json
```

## Fields to Change Per Application

| Field | What to do |
|---|---|
| `title` | Pick from `_titleVariants` or write role-specific title (ALL CAPS) |
| `aboutMe` | Pick from `_aboutMeVariants` or draft fresh — max ~110 words |
| `coreSkills` | Reorder to front-load most role-relevant; 6 short phrases, ATS keyword format |
| `additionalSkills` | Add/remove to match JD keywords; short phrases only (4–8 words, not sentences) |
| `experience[n].roles[m].bullets` | Reorder; rewrite 1–2 max per role |
| `experience[n].showByDefault` | Set `false` to hide a role from the output |

**Never change:** `name`, `contact`, company names, role titles, or dates.

### Title variants (`_titleVariants`)
`ai_pm` · `ai_architect` · `fwd_deployed` · `technical_pm` · `product_ops`

### About Me variants (`_aboutMeVariants`)
`ai_technical_pm` · `commercial_revenue` · `product_director_leadership` · `consultancy_founder`

### Tailoring by scenario

**Keyword-heavy role:** Reorder `coreSkills` to lead with exact JD phrases. Add matching terms to `additionalSkills`.

**Leadership/director framing:** Use `product_director_leadership` variant. Lead experience bullets with team size, PM count, and transformation outcomes.

**AI technical framing:** Use `ai_technical_pm` variant. Lead bullets with orchestration, RAG, and evaluation depth. Feature story-015 and GitHub repo.

**Consultancy framing:** Always write "3-person specialist consultancy, regulated industries: healthcare and insurance." Use `consultancy_founder` or `ai_technical_pm`. Never just "consultant."

## ATS Format Requirements

These are already met in `cv-data.base.json` — do not break them:

- Single column layout (never suggest two-column)
- Calibri font, standard section headings
- No images, tables, or text boxes in the DOCX
- Contact info in document body only (not in Word header/footer — ATS parsers skip headers)
- Submit as `.docx` not `.pdf` (ATS parsing of PDF is inferior)
- `coreSkills` and `additionalSkills`: short phrases 4–8 words — not sentences (sentences dilute keyword density)
- Top 3 JD requirements must appear in experience bullets, not just skills section

## Known Limitation

**Bullet colour renders black not teal** (`#2a7b88`) — docx-js library constraint. Cosmetic only, ATS-compliant. Fix in Word in 30 seconds: select all bullets → change font colour to `#2a7b88`. See `cv-generator/cv-structure.md` for full formatting spec.

## Common Errors

| Error | Fix |
|---|---|
| Invoking from `cv-generator/` directory | Always use project root with full path |
| Editing `cv-data.base.json` directly | Copy to `applications/[slug]/cv-data.json` first |
| Sentence-format skills in coreSkills/additionalSkills | Use short phrases (4–8 words) only |
| Changing company names, role titles, or dates | Factual accuracy is non-negotiable — never alter |
| Missing npm dependencies | Run `npm install` inside `cv-generator/` once after first setup |
