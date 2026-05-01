---
updated: 2026-03-24T00:00:00Z
description: Generate a plain-text CV export from an application's cv-data.json, structured for ATS/Workday form-filling. Use when applying via Workday or any platform whose parser breaks on formatted DOCX files.
argument-hint: [slug]
---

# /ats-text — Plain-Text CV Export

Generating ATS-friendly plain text for: **$ARGUMENTS**

Parse `$ARGUMENTS` as `slug`.

---

## Step 1: Validate

Read `applications/applications.json`. If the slug is not found:

> "Slug '[slug]' not found in applications.json. Check the slug in applications/applications.md and try again."

Stop.

If found, read `applications/[slug]/cv-data.json`. If missing:

> "cv-data.json not found for '[slug]'. Run /apply first to generate the tailored CV data."

Stop.

---

## Step 2: Generate plain-text output

Format the cv-data.json content as structured plain text, optimised for copy-pasting into Workday (and similar ATS) form fields. Rules:

- **No markdown.** No `#`, `*`, `-`, `|`, or backticks. Use `==` for section headers and `•` for bullets.
- **Field labels on their own line**, followed by the value. Makes it easy to scan while the form is open in another window.
- **Work experience:** one block per role. Each company on its own line, then title, then dates, then location, then bullets. If a company has multiple roles (e.g., [PREVIOUS_COMPANY] had 4 roles), output each role as a separate block — Workday asks for one role per entry.
- **Dates:** spell out the month and year (e.g., `March 2023 – October 2023`). Workday date pickers prefer unambiguous formats.
- **Education:** institution, degree, field, dates, grade if present.
- **Skills:** comma-separated list of additionalSkills — paste into a single skills field.
- **About / Summary:** the aboutMe field verbatim — paste into the profile/summary field.

---

## Step 3: Write file

Write to `applications/[slug]/ats-text.txt`.

Output structure:

```
================================================================
ATS PLAIN TEXT — [role] at [company]
Generated: [YYYY-MM-DD] | Source: cv-data.json
Open in VS Code. Use alongside the Workday form.
================================================================

== PROFILE / SUMMARY ==

[aboutMe field verbatim]

================================================================

== WORK EXPERIENCE ==

Paste each block below as a separate Workday entry.

----------------------------------------------------------------
Company:   [company name — match exactly as on CV]
Title:     [role title]
Start:     [dateFrom — e.g., September 2024]
End:       [dateTo — e.g., Present]
Location:  [location]

Bullets (paste into description field):
• [bullet 1]
• [bullet 2]
• [bullet 3]
...

----------------------------------------------------------------
[repeat for each role — one block per role, not per company]

================================================================

== EDUCATION ==

----------------------------------------------------------------
Institution:  [institution]
Degree:       [studyType] — [area]
Start:        [startDate year]
End:          [endDate year]
Grade:        [score, if present]

----------------------------------------------------------------
[repeat for each education entry]

================================================================

== SKILLS ==

Paste this into the skills field:

[additionalSkills joined by commas — no bullets, no line breaks]

================================================================
```

---

## Step 4: Output inline summary

```
ats-text.txt written → applications/[slug]/ats-text.txt

How to use:
  1. Open the file in VS Code (or any text editor)
  2. Open the Workday application form in your browser
  3. Copy each section field-by-field — one role block per Workday entry
  4. Paste bullets directly into the description/responsibilities field

Note: The formatted DOCX (cv-jack-[...].docx) is still the right file
to upload as your actual CV attachment. This .txt is only for
populating the form fields faster.
```
