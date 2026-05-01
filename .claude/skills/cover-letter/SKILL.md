---
name: cover-letter
description: Write and generate cover letters in [YOUR NAME]'s voice for job applications. Use when a JD explicitly requires a cover letter, when the user requests one, or when an unconventional pitch (fractional, part-time, overqualified) benefits from a written argument the CV can't make. Triggers include "write a cover letter", "cover letter for this application", "I need a cover letter", or any request to draft application correspondence. Also triggers when the /apply pipeline flags cover_letter_required. IMPORTANT — CLAUDE.md rule #6 still applies: never generate a cover letter unprompted. Only generate when explicitly required by the JD or requested by the user.
---

# Cover Letter Writer

Write cover letters that sound like the user wrote them — direct, grounded in work, specific to the company, and short enough that a hiring manager reads the whole thing.

## Why This Skill Exists

Most cover letters fail because they're generic, too long, or sound like a template. the user's cover letters work when they do three things:
1. Open with a claim that makes the reader pay attention
2. Prove the claim with specific things the user has built
3. Make an argument the CV can't make on its own (fractional pitch, company-specific insight, gap-bridging)

If the cover letter just restates the CV, it shouldn't exist. Every sentence must earn its place.

## When to Use

- JD explicitly requires a cover letter
- the user requests one (e.g., to pitch a fractional arrangement, explain an unusual angle)
- The application portal has a cover letter upload field and the role is competitive enough to warrant one

**When NOT to use:** Never generate unprompted. If the JD doesn't mention a cover letter and the user hasn't asked, don't offer one.

## Step 0: Identify the Application

Before reading any files, determine which application this cover letter is for.

**If invoked during `/apply`:** The slug is already known from the current pipeline run. Proceed directly to reading inputs.

**If invoked standalone** (new session or follow-up request):

1. Check conversation context — the user may have named the company or slug directly ("write a cover letter for the hostaway application").
2. If unclear, check `applications/applications.json` for recent applications with status `strategy-approved` — these have all the required artifacts.
3. If multiple candidates and still ambiguous, ask: "Which application? I see these ready: [list slugs with company names at strategy-approved or later]."

Do not guess. The cover letter reads from 4 files in the application folder — targeting the wrong slug produces the wrong letter.

## Required Inputs

Read these files before writing. Do not draft from memory.

| File | What you need from it |
|------|----------------------|
| `applications/[slug]/strategy-brief.md` | Positioning angle, selected stories, gap-bridging strategies |
| `applications/[slug]/research-brief.md` | Company facts, recent milestones, strategic direction — the "why this company" material |
| `applications/[slug]/jd.md` | Role requirements, keywords to mirror, specific challenges stated |
| `applications/[slug]/cv-data.json` | Contact details (email, phone, LinkedIn, city) for the header |

If the research brief lacks specific, factual company information (a recent funding round, product launch, strategic bet, or named challenge), stop and flag:

> **COVER LETTER NOT GENERATED.** Research brief lacks company-specific material for the "why this company" paragraph. Generic mission statements don't count. Enrich the research brief first.

## The Five Elements

Every cover letter must contain these five elements. They usually appear in this order, but the structure is flexible — merge elements, reorder them, adjust lengths. The total letter is 250–400 words. One page.

### 1. Cold Open (1–2 sentences)

Open with substance. The reader should know in two sentences what the user does and why this letter exists.

**What works:** A direct claim about the user's capability that maps to the role.
- "I build internal AI tools and workflow automation for a living — for paying clients, in production."
- "I design and deploy production AI systems for regulated industries — the kind of work that breaks if you get evaluation wrong."

**What doesn't work:** Any pleasantry, self-introduction, or restatement of the role title.
- "I am writing to express my interest in the Internal AI Tools Specialist position..."
- "I was excited to see your posting on LinkedIn..."

The cold open is a filter. If the reader isn't interested after two sentences, a longer introduction wouldn't have helped.

### 2. Who You Are (2–3 sentences)

Position the user in context. This is where [YOUR_COMPANY] gets introduced (with the mandatory context: "3-person specialist consultancy, regulated industries: healthcare, insurance") and the daily work gets connected to the role's requirements.

Name the tools, technologies, or domains that map to the JD. This isn't a skills list — it's a sentence that shows the overlap is real, not aspirational.

### 3. What You've Built (60–120 words)

The proof. Choose the format that fits:

**Bullets** work when the user needs to show breadth — multiple projects that each map to a different JD requirement. Each bullet should name what was built, how it works (enough technical detail to be credible), and a measurable outcome. 2–4 bullets max.

**Narrative** works when one story is so relevant it deserves the full arc. Use the formula: "I built X → it delivered Y → that taught me Z → Z maps to what you're doing now." The Z sentence is the bridge — without it, the story is just a credential.

Pick whichever format makes the stronger case for this specific role. Don't default to one or the other.

### 4. Why This Company (2–3 sentences)

The section that separates a real application from a mass-apply. Must contain at least one specific, verifiable fact about the company drawn from the research brief — a funding round, a product launch, a strategic bet, a growth metric, a named challenge.

**What works:** "You raised $365M, you're the first PMS unicorn, and AI is your top strategic priority. A company growing 50%+ per year has internal processes breaking at scale."

**What doesn't work:** "I admire Hostaway's mission to transform the vacation rental industry." (Could be written without reading a single thing about the company.)

Connect the company fact to the user's experience. Show why the intersection matters — not just that the user is interested, but that the user's specific background addresses a specific problem this company has right now.

### 5. Close (1–2 sentences)

Confident, not supplicant. Oriented outward — what the user brings — not inward — what the user wants.

**What works:** End on certainty. "That's the problem I solve." / "I want to solve it somewhere the scale makes it genuinely interesting."

**What doesn't work:** "I would be grateful for the opportunity to discuss this further." / "Thank you for your consideration." / "I look forward to hearing from you."

The last sentence the reader sees should leave them thinking the candidate is certain, not hopeful.

## Positioning Variants

Cover letters earn their keep when the CV can't make the argument alone. Here are the common scenarios where the user needs a cover letter to do work the CV can't:

### Fractional / Part-Time Pitch
The CV says "Co-Founder" — a cover letter explains why a co-founder wants a part-time role. Lead with what the company gets (senior-level speed at lower cost), not what the user wants (flexibility). Frame fractional as natural: "I run a consultancy, so part-time fits how I already operate."

### Overqualified for Listed Seniority
Don't apologise for experience. Reframe: "I'm not a typical entry-level candidate. That's exactly why this works — I've solved these problems before, so I move fast." Address it directly in the letter rather than leaving the hiring manager to wonder.

### Career Pivot / Domain Gap
When the user lacks domain experience, the letter bridges the gap: "I don't need [domain] experience to automate a workflow — I need to understand the business problem, which I do by working directly with the teams who live it."

### Agency / Unknown Employer
If the real employer is unknown, the "why this company" section shifts to "why this type of work" with a hook about the problem space rather than company-specific facts.

## Voice Rules

The cover letter must sound like the user — not like a template, not like ChatGPT, not like a formal business letter. These rules are always active:

**Do:**
- State positions directly. "I build X" not "I have experience building X."
- Ground every claim in something built, tested, or observed. Never unsubstantiated.
- Use production language: "ships", "deployed", "in production" — not "demonstrates potential."
- Show trade-offs when relevant. "That's why fractional works" — not just "I'm interested in part-time."
- Name specific tools and technologies. "Python, REST APIs, webhooks" — not "various programming languages."

**Don't:**
- Hedge. No "I believe I could potentially contribute to..." — just say what you do.
- Use hype language. No "game-changer", "revolutionary", "transformative", "passionate about."
- Use AI-giveaway phrases. No "delve into", "unpack", "here's the thing", "at the end of the day."
- Overuse em dashes. Maximum 2 per letter. Em dashes (—) are an AI writing tell when used repeatedly. Prefer full stops, commas, or restructured sentences. If you catch yourself reaching for an em dash, rewrite the sentence instead.
- Lecture. The tone is peer-to-peer, not applicant-to-authority.
- Use emojis. Ever.

**Banned phrases (hard block — never use these):**
architecting, championing, leveraging, demonstrating measurable impact, passionate about, excited to, pleased to submit, I am writing to apply, To Whom It May Concern, transformative, a track record of, results-driven, thought leader, delve into, unpack, I believe I would be a great fit, thank you for your consideration

**Company framing rule (non-negotiable):** Always use the framing established in `CLAUDE.md` for the user's current company — never just "freelancer" or "consultant" without the qualifier.

**For letters >250 words:** Read `content/voice-lexicon.md` for the user's specific opener patterns, transition phrases, and closing language.

## Formatting (2026 Best Practice)

The cover letter markdown file must follow standard business letter format:

```markdown
**[YOUR NAME]**
[City, Country] | [Phone] | [Email] | [LinkedIn URL]

---

[DD Month YYYY]

[Recipient Name or "Hiring Team"]
[Company Name]
[City, Country]

Dear [Name / Hiring Team],

[Body — 250-400 words, 3-5 short paragraphs]

Best regards,
[YOUR NAME]
```

**Typography specs (applied by md-to-pdf converter):**

| Element | Value |
|---------|-------|
| Paper | A4 |
| Margins | 1 inch (72pt) all sides |
| Font | Helvetica 11pt (PDF-native Calibri equivalent) |
| Spacing | Single-spaced, blank line between paragraphs |
| Alignment | Left-aligned throughout |
| Length | One page, 250–400 words body |
| File format | PDF (default) — preserves formatting across devices |

## Output Workflow

1. **Draft** in markdown → save as `applications/[slug]/cover-letter.md`
2. **Convert to PDF:**
   ```bash
   node .claude/skills/md-to-pdf/scripts/md-to-pdf.cjs \
     applications/[slug]/cover-letter.md \
     applications/[slug]/cover-letter-[company]-[YYYY-MM].pdf
   ```
3. **Review** — always present the markdown to the user for approval before converting
4. The markdown is the editable source; the PDF is the submission artifact

## Quality Checklist

Before presenting the draft to the user, verify:

- [ ] Opens cold — no pleasantries, no "I am writing to..."
- [ ] Every claim is grounded in something the user built, with a metric or specific outcome
- [ ] [YOUR_COMPANY] context rule applied (3-person specialist consultancy, regulated industries)
- [ ] "Why this company" paragraph cites at least one specific, verifiable company fact
- [ ] No banned phrases present
- [ ] Word count is 250–400 (body only, excluding header/sign-off)
- [ ] Reads like the user talking, not like a template
- [ ] If a positioning variant applies (fractional, overqualified, pivot), it's addressed directly — not left for the reader to wonder about
- [ ] Contact details in header match cv-data.json
- [ ] The letter makes an argument the CV cannot make on its own — if it just restates the CV, delete it

## Worked Example

See `applications/2026-03-23-hostaway-internal-ai-tools-specialist/cover-letter.md` for a complete example that:
- Opens with a cold claim ("I build internal AI tools...")
- Uses bullet format for evidence (3 shipped projects with metrics)
- Pitches a fractional arrangement (addresses overqualification directly)
- Cites specific company facts ($365M raise, first PMS unicorn, 50% growth)
- Closes with certainty, not hope
