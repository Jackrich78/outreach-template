# CV Structure Specification

**Source:** `docs/features/FEAT-015_job-application-assistant/working/CV_JACK_RICH_MAR_24.docx`
**Extracted:** 2026-02-08
**Purpose:** Exact formatting spec for programmatic CV generation via docx-js

---

## Page Setup

| Property | Value | Notes |
|----------|-------|-------|
| Paper size | A4 (11906 x 16838 twips) | 210mm x 297mm |
| Margins | 1134 twips all sides | ~2cm / 0.79 inches |
| Default alignment | Justified (`both`) | Set at document level |

---

## Fonts & Default Styles

| Element | Font | Size (half-pts) | Size (pt) | Notes |
|---------|------|-----------------|-----------|-------|
| Default body | Calibri | 22 | 11pt | Document default |
| Body text | Calibri | 20 | 10pt | Most paragraph text |
| Dates (inline) | Calibri | 18 | 9pt | Slightly smaller than surrounding text |
| Footer | Calibri | 18 | 9pt | Name, contact, page numbers |

---

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Teal (brand) | `#2a7b88` | Name, job title subtitle, company names, role titles, bullet point characters |
| Dark gray | `#3b3838` | Section headers, section divider borders |
| Black | `#000000` | Body text, bullet content |

---

## Document Sections (top to bottom)

### 1. Header Block

**Name line:**
- Text: ALL CAPS (e.g., "JACK RICH")
- Font: Calibri, 12pt (size=24), bold, color `#2a7b88`
- Alignment: left (default)

**Title line:**
- Text: ALL CAPS (e.g., "LEAD PRODUCT MANAGER")
- Font: Calibri, 12pt (size=24), bold, color `#2a7b88`
- Alignment: left (default)

### 2. Contact Block

- Alignment: **right**
- Font: Calibri, 10pt (size=20), no bold
- One line each for: address, phone, email, LinkedIn URL
- No special formatting (plain text)

### 3. Section Headers (repeating pattern)

Used for: ABOUT ME, CORE SKILLS, ADDITIONAL SKILLS, EXPERIENCE, PROFESSIONAL DEVELOPMENT, OPEN SOURCE, EDUCATION

- Text: ALL CAPS
- Font: Calibri, 10pt (size=20), color `#3b3838`
- NOT bold (despite appearing strong due to caps)
- Bottom border: single line, size=4, color `#3b3838`, space=1
- Empty paragraph before each section header (visual spacing)

### 4. About Me Section

- Plain paragraph, 10pt, justified
- No bullets, no special formatting

### 5. Core Skills Section

- Plain paragraphs (one per skill line), 10pt
- No bullets - each skill is a standalone paragraph
- Descriptive phrases (e.g., "Driven achiever delivering validated business value at minimum cost.")

### 6. Additional Skills Section

- Plain paragraphs (one per skill), 10pt
- Short skill names (e.g., "Agile", "Continuous Discovery", "SQL")

### 7. Experience Section

**Company entry (bold = employer header):**
- Font: Calibri, 10pt (size=20), bold, color `#2a7b88`, smallCaps
- Format: `company name  |  location` + dates
- Dates: 9pt (size=18), same color/style
- Pattern: `YYYY - month YYYY`

**Role entry (not bold = position under employer):**
- Font: Calibri, 10pt (size=20), color `#2a7b88`, smallCaps (NOT bold)
- Format: `role title` + dates
- Dates: 9pt (size=18)

**Achievement bullets:**
- Bullet character: `●` (filled circle)
- Bullet font: Noto Sans Symbols, 11pt (size=22)
- Bullet color: `#2a7b88` (teal)
- Indent: left=720, hanging=360
- Content: Calibri, 10pt (size=20), black
- Spacing: before=0, after=0, line=240 (single-spaced, tight)
- Alignment: justified
- Some bullets have bold+italic+smallCaps formatting (emphasis for key achievements)

**Empty paragraph between role groups** (visual separator)

### 8. Professional Development Section

**Entry format:**
- Title text (10pt, plain) + `|` separator + institution (10pt, plain) + date (smallCaps, 9pt for year)
- Bullet points for description (same style as experience bullets)

### 9. Education Section

**Entry format:**
- Qualification + `|` separator + institution + date
- Bullet points for description
- Same formatting patterns as experience

### 10. Open Source Section

- Renders only if `openSource` data exists with visible entries
- Title line: entry title + URL in parentheses (teal, 9pt) + right-aligned date via tab stop
- Bullet points for description (same style as experience bullets)

### 11. Footer

- Center-aligned paragraph with pipe separators (no tab stops — tabs collapse in Google Docs)
- Format: `NAME  |  PHONE  |  EMAIL  |  PAGE / TOTAL` (9pt)

---

## Bullet Point Configuration

Two numbering definitions exist (numId 1 and 2), both similar:

| Property | Value |
|----------|-------|
| Character | `●` (filled circle, U+25CF) |
| Font | Noto Sans Symbols |
| Color | `#2a7b88` |
| Size | 11pt (22 half-pts) |
| Indent left | 720 twips |
| Hanging | 360 twips |
| Alignment | left |

**Note:** The docx-js library uses `LevelFormat.BULLET` with `text: "●"`.

**Known limitation:** docx-js does NOT output `style.run` properties (color, font, size) on numbering levels. The bullet character will be black instead of teal. Workarounds: (1) accept black bullets, (2) post-process the DOCX XML to inject `<w:rPr><w:color w:val="2a7b88"/></w:rPr>` into `<w:lvl>`, or (3) change bullet color manually in Word after generation.

---

## Layout Notes

- **Additional Skills** use a borderless 3-column table for compact layout. ATS-compatible with modern systems (Greenhouse, Workday, Lever, iCIMS).
- **No columns** in main content — single-column, ATS-friendly layout
- **Dividers** are paragraph bottom-borders, not inserted shapes
- **Emphasis pattern:** Some achievement bullets use bold+italic+smallCaps for the main sentence, ending with a plain period. Stylistic choice for key achievements.
- **Company vs Role distinction:** Company lines are **bold** smallCaps; role lines are **non-bold** smallCaps. Both teal.
- **Date formatting:** Dates are 9pt smallCaps, right-aligned via `TabStopType.RIGHT` tab stop at content width (9638 twips). Title/location is left-aligned, tab character separates title from date.
- **Company date derivation:** When company-level `dateFrom` is year-only, the generator derives the month from the earliest child role's `dateFrom` at render time.
- **Open Source section** renders between Professional Development and Education. Title + URL (teal, 9pt) with right-aligned date via tab stop.
- **Footer** uses center-aligned pipe separators (`NAME | PHONE | EMAIL | PAGE / TOTAL`) instead of tab stops, for reliable rendering in both Word and Google Docs.

---

## Mapping to docx-js

| CV Element | docx-js approach |
|------------|-----------------|
| Page setup | `sections[0].properties.page.size` + `.margin` |
| Default font | `styles.default.document.run.font = "Calibri"` |
| Right-aligned contact | `alignment: AlignmentType.RIGHT` on paragraph |
| Section dividers | `border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "3b3838" } }` on paragraph |
| Teal bullets | Numbering config with `style: { run: { color: "2a7b88" } }` |
| SmallCaps text | `smallCaps: true` on TextRun |
| Right-aligned dates | `TabStopType.RIGHT` at `CONFIG.page.contentWidth` + `\t` separator |
| 3-column skills | `Table` with `BorderStyle.NONE` cells, `WidthType.DXA` |
| Footer | Center-aligned paragraph with pipe separators (no tab stops) |
| Page numbers | `PageNumber.CURRENT` + `PageNumber.TOTAL_PAGES` |
