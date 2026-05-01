# CV Tailoring Process
*FEAT-017 updated version — supersedes FEAT-015 process*

**Purpose:** Repeatable workflow for tailoring the user's CV to a specific job application.
**Time:** 45-90 minutes total (with full JD) | 60-120 minutes (with implied requirements research)
**Knowledge base:** `data/professional-profile.json` (16 STAR stories with keywords + relevance_tags)
**Base CV template:** `data/cv-data.base.json`
**Generator:** `cv-generator/generate-cv.js`

---

## Prerequisites

- Job role/title and company name (minimum)
- Full job description if available (ideal)
- `npm install` done in `cv-generator/`
- `applications/` directory exists

---

## Step 1: Gather Job Details (2 mins)

Collect:
- Job role/title
- Company name
- JD link, LinkedIn post, or company website

Create application directory:
```
applications/YYYY-MM-DD-[company-slug]-[role-slug]/
```

Copy `templates/jd-template.md` → `applications/[slug]/jd.md` and fill in.

---

## Step 2: Research (20-40 mins, skip if full JD available)

If no full JD: research company and role to build implied requirements.

### Research the company:
- Company website (about, careers, blog, values)
- LinkedIn company page (recent posts, employee titles, culture signals)
- Recent news (funding, growth, leadership changes)
- Glassdoor/Indeed (similar roles at competitors)

### Research the role:
- Typical requirements for this title at this seniority
- Common skills, tools, frameworks expected
- Industry-specific context

### Output:
Copy `templates/research-brief-template.md` → `applications/[slug]/research-brief.md` and complete.

---

## Step 3: Keyword Extraction (5 mins)

From the JD or research brief, extract and log in `jd.md`:

1. **Hard skills** (tools, methodologies, frameworks)
2. **Soft skills** (leadership patterns, communication style)
3. **Industry terms** (domain-specific language)
4. **Action verbs** they use (led, drove, built, scaled, architected)
5. **Metrics language** (revenue, growth, efficiency, scale)

**Target:** 15-25 keywords in two tiers (must-include / should-include).

---

## Step 4: Strategy Brief (10 mins)

Copy `templates/strategy-brief-template.md` → `applications/[slug]/strategy-brief.md`.

Complete:
- Narrative angle (one-sentence positioning)
- CV title for this role
- STAR stories to use (from `data/professional-profile.json` — match by `keywords[]` and `relevance_tags[]`)
- Key CV modifications planned
- Gaps to bridge

**REVIEW GATE: Read the strategy brief. Does the narrative angle feel right? Are the right stories selected?**
Confirm before proceeding to Step 5.

---

## Step 5: Tailor cv-data.json (20-30 mins)

```bash
cp data/cv-data.base.json applications/[slug]/cv-data.json
```

**Edit `applications/[slug]/cv-data.json`:**

1. **`title`** — match or closely align with target role title
2. **`aboutMe`** — rewrite to 3-4 punchy sentences leading with differentiator. Use master bio in base as raw material.
3. **`coreSkills`** — reorder to lead with the most relevant skills. Rewrite as needed using keywords from JD.
4. **`additionalSkills`** — add role-specific skills, remove less relevant ones. Target 12-18 tags.
5. **Experience bullets** — rewrite 3-5 key bullets to naturally include target keywords. Prioritise recent roles.
6. **`showByDefault`** — set `true` on any early-career entries that add value for this role (e.g., engineering background for deep-tech roles).

### Bullet writing rules:
- Start with a strong, direct action verb (avoid: "championing", "leveraging", "evidencing")
- Include the keyword naturally — don't force it
- Quantify where possible (%, revenue, team size, time saved)
- Keep each bullet to 1-2 sentences max
- Use first-person implied ("Led" not "I led")
- Do NOT change: company names, dates, role titles (factual accuracy)
- Honesty rule: if you can't defend a metric in an interview, don't use it

---

## Step 6: Generate CV (2 mins)

```bash
node cv-generator/generate-cv.js cv-jack-[company]-[YYYY-MM] \
  --data applications/[slug]/cv-data.json \
  --output applications/[slug]/
```

Output: `applications/[slug]/cv-jack-[company]-[YYYY-MM].docx`

---

## Step 7: Validate (10 mins)

Use `templates/validation-checklist.md` plus:

- [ ] Keyword count: 15+ from JD integrated
- [ ] Top 3 JD requirements addressed in experience section
- [ ] ATS format: single column, standard headings, Calibri font
- [ ] Keyword match ≥70% (target; use manual count or ATS tool)
- [ ] No typos or grammar errors
- [ ] Natural language — reads like the user's voice, not AI-generated
- [ ] Dates and company names unchanged
- [ ] Total length: 2 pages ideal, 3 pages maximum
- [ ] Contact details correct

---

## Step 8: Update Tracker (2 mins)

Update `applications/applications.json`:
- Set `status: "applied"` and `date_applied: "[YYYY-MM-DD]"`
- Record `ats_score` if checked
- Record `cv_file` filename

Update `applications/applications.md` to reflect new status.

---

## Step 9: Export & Submit

The generated `.docx` is ATS-ready. Convert to PDF for email submissions.

**File naming:** `cv-jack-[company]-[YYYY-MM].docx`

---

## File Map

| File | Purpose | Edit? |
|------|---------|-------|
| `data/professional-profile.json` | Master knowledge base (STAR stories, full history) | NEVER |
| `data/cv-data.base.json` | Base CV template | NEVER — copy per application |
| `applications/[slug]/cv-data.json` | Tailored CV content for this application | YES |
| `applications/[slug]/jd.md` | JD or implied requirements | YES |
| `applications/[slug]/research-brief.md` | Company and role research | YES |
| `applications/[slug]/strategy-brief.md` | Narrative strategy — review gate | YES |
| `cv-generator/generate-cv.js` | DOCX generator | NO |
| `cv-generator/cv-structure.md` | Formatting spec | NO |
| `templates/validation-checklist.md` | Pre-submission checklist | NO |

---

## Known Limitations

- **Bullet colour:** Generated bullets render black instead of teal (#2a7b88) — docx-js library limitation. Cosmetic only; fix manually in Word in 30 seconds if needed.
- **No automated keyword scoring:** Manual count required during validation (FEAT-017 Phase 2 will automate).
- **Single template:** One CV layout. If a different structure is needed, update `generate-cv.js`.
