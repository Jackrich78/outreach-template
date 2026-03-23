---
name: md-to-pdf
description: Convert markdown (.md) files to professionally formatted PDF documents. Use when the user wants to export markdown as a PDF, create a PDF from a markdown file, or needs PDF output for cover letters, briefs, or any document where formatting preservation matters. Triggers include "convert to pdf", "make a pdf", "export as pdf", "pdf version", "generate pdf from markdown". Preferred over DOCX for cover letters and any document sent externally — PDF preserves formatting across all devices.
---

# Markdown to PDF

Convert any `.md` file into a clean, professionally formatted PDF using Node.js and pdfkit. Zero system dependencies beyond npm — no LibreOffice, no headless browser, no external services.

## Quick Start

```bash
node .claude/skills/md-to-pdf/scripts/md-to-pdf.cjs <input.md> [output.pdf]
```

If `output.pdf` is omitted, writes `<input>.pdf` alongside the source file.

## When to Use

- **Cover letters** — PDF is the 2026 default for cover letters (preserves formatting across devices, no font substitution)
- **Any external-facing document** — briefs, proposals, reports where you control the final appearance
- **When the user says** "pdf", "export as pdf", "convert to pdf", "make a pdf version"

Use `md-to-doc` instead when the recipient needs an editable DOCX or Google Docs import.

## What Gets Converted

| Markdown | PDF Output |
|----------|------------|
| `**bold**` | Helvetica-Bold inline |
| `*italic*` | Helvetica-Oblique inline |
| `` `code` `` | Courier inline |
| `# H1` | 18pt bold |
| `## H2` | 14pt bold |
| `### H3` | 12pt bold |
| `- item` or `* item` | Bullet list with bullet character |
| `1. item` | Converted to bullet |
| `> quote` | Italic text |
| ` ``` ``` ` | Courier code block |
| `---` | Light grey horizontal rule |
| Empty line | Paragraph spacing |

## Typography

Matches 2026 cover letter best practices:

| Element | Value |
|---------|-------|
| Paper size | A4 |
| Margins | 1 inch (72pt) all sides |
| Body font | Helvetica 11pt |
| Heading fonts | Helvetica-Bold 12-18pt |
| Code font | Courier 9.5pt |
| Line spacing | Single with 3pt line gap |
| Alignment | Left-aligned throughout |
| Colour | #1A1A1A body text |

Helvetica is PDF-native — renders identically on every device with no font embedding. It is the closest PDF-standard equivalent to Calibri.

## Limitations

- **Tables**: Not supported — flatten to bullets or prose before converting
- **Images**: Not supported
- **Nested lists**: Top-level only
- **H4+**: Rendered as regular paragraphs
- **Links**: Text preserved, not clickable

## Dependency

Requires `pdfkit` in the project root `package.json`:

```bash
npm install pdfkit  # from project root, one-time setup
```

## Integration with /apply Pipeline

When the cover letter template flags `cover_letter_required: true`:

1. Draft cover letter in markdown → `applications/[slug]/cover-letter.md`
2. Convert to PDF:
   ```bash
   node .claude/skills/md-to-pdf/scripts/md-to-pdf.cjs \
     applications/[slug]/cover-letter.md \
     applications/[slug]/cover-letter-[company]-[YYYY-MM].pdf
   ```
3. PDF is the submission artifact; markdown is the editable source
