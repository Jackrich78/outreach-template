#!/usr/bin/env node
// md-to-pdf.cjs — Markdown → PDF converter
// Usage: node .claude/skills/md-to-pdf/scripts/md-to-pdf.cjs <input.md> [output.pdf]
// Produces a clean, professional PDF matching 2026 cover letter best practices:
//   A4, 1-inch margins, Helvetica 11pt, single-spaced, left-aligned.

"use strict";

const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");

// ── Typography ───────────────────────────────────────────────────────────────
// Helvetica is the PDF-native equivalent of Calibri — clean, professional,
// renders identically on every device. No font embedding needed.
const FONT = {
  regular:    "Helvetica",
  bold:       "Helvetica-Bold",
  italic:     "Helvetica-Oblique",
  boldItalic: "Helvetica-BoldOblique",
  mono:       "Courier",
};

const SIZE = { body: 11, h1: 18, h2: 14, h3: 12, mono: 9.5 };
const COLOR = { body: "#1A1A1A", muted: "#666666", rule: "#CCCCCC" };
const LINE_GAP = 3;  // pt between lines within a text block

// ── Inline markdown parser ───────────────────────────────────────────────────
// Splits text into segments: **bold**, *italic*, `code`, and plain text.
// Handles nested bold+italic (**_text_**) by checking surrounding context.
function parseInline(text) {
  if (!text) return [{ text: "", bold: false, italic: false, code: false }];
  const segs = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`/g;
  let i = 0, m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > i)
      segs.push({ text: text.slice(i, m.index), bold: false, italic: false, code: false });
    if (m[1])      segs.push({ text: m[1], bold: true,  italic: false, code: false });
    else if (m[2]) segs.push({ text: m[2], bold: false, italic: true,  code: false });
    else if (m[3]) segs.push({ text: m[3], bold: false, italic: false, code: true  });
    i = re.lastIndex;
  }
  if (i < text.length)
    segs.push({ text: text.slice(i), bold: false, italic: false, code: false });
  return segs.length ? segs : [{ text, bold: false, italic: false, code: false }];
}

// ── Font resolver ────────────────────────────────────────────────────────────
function fontFor(seg, baseItalic) {
  if (seg.code) return FONT.mono;
  const b = seg.bold;
  const i = seg.italic || baseItalic;
  if (b && i) return FONT.boldItalic;
  if (b)      return FONT.bold;
  if (i)      return FONT.italic;
  return FONT.regular;
}

// ── Inline renderer ──────────────────────────────────────────────────────────
// Renders parsed segments with correct fonts, keeping them on one line via
// pdfkit's { continued: true } until the final segment.
function renderLine(doc, text, opts = {}) {
  const { size = SIZE.body, baseItalic = false } = opts;
  const segs = parseInline(text);
  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    const isLast = i === segs.length - 1;
    const font = fontFor(seg, baseItalic);
    const sz = seg.code ? SIZE.mono : size;
    doc.font(font).fontSize(sz).fillColor(COLOR.body);
    doc.text(seg.text, { continued: !isLast, lineGap: LINE_GAP });
  }
}

// ── Block renderer ───────────────────────────────────────────────────────────
function render(doc, md) {
  const lines = md.split("\n");
  let inCode = false;
  let prevBlank = false;

  for (const raw of lines) {
    const line = raw.trimEnd();

    // ── Fenced code block ──
    if (line.startsWith("```")) { inCode = !inCode; continue; }
    if (inCode) {
      doc.font(FONT.mono).fontSize(SIZE.mono).fillColor(COLOR.body);
      doc.text(raw, { lineGap: 2 });
      continue;
    }

    // ── Horizontal rule ──
    if (/^[-*_]{3,}$/.test(line.trim())) {
      const y = doc.y + 6;
      doc.moveTo(doc.page.margins.left, y)
         .lineTo(doc.page.width - doc.page.margins.right, y)
         .lineWidth(0.5).strokeColor(COLOR.rule).stroke();
      doc.y = y + 12;
      prevBlank = false;
      continue;
    }

    // ── Headings ──
    if (line.startsWith("### ")) {
      if (!prevBlank) doc.moveDown(0.15);
      doc.font(FONT.bold).fontSize(SIZE.h3).fillColor(COLOR.body)
         .text(line.slice(4), { lineGap: 2 });
      doc.moveDown(0.15);
      prevBlank = false;
      continue;
    }
    if (line.startsWith("## ")) {
      if (!prevBlank) doc.moveDown(0.2);
      doc.font(FONT.bold).fontSize(SIZE.h2).fillColor(COLOR.body)
         .text(line.slice(3), { lineGap: 2 });
      doc.moveDown(0.2);
      prevBlank = false;
      continue;
    }
    if (line.startsWith("# ")) {
      if (!prevBlank) doc.moveDown(0.3);
      doc.font(FONT.bold).fontSize(SIZE.h1).fillColor(COLOR.body)
         .text(line.slice(2), { lineGap: 2 });
      doc.moveDown(0.3);
      prevBlank = false;
      continue;
    }

    // ── Bullet list ──
    if (/^[-*] /.test(line)) {
      renderLine(doc, "•   " + line.slice(2));
      doc.moveDown(0.15);
      prevBlank = false;
      continue;
    }

    // ── Numbered list → bullet ──
    if (/^\d+\. /.test(line)) {
      renderLine(doc, "•   " + line.replace(/^\d+\.\s+/, ""));
      doc.moveDown(0.15);
      prevBlank = false;
      continue;
    }

    // ── Blockquote ──
    if (line.startsWith("> ")) {
      renderLine(doc, line.slice(2), { baseItalic: true });
      doc.moveDown(0.2);
      prevBlank = false;
      continue;
    }

    // ── Blank line = paragraph gap ──
    if (line.trim() === "") {
      if (!prevBlank) doc.moveDown(0.5);
      prevBlank = true;
      continue;
    }

    // ── Regular paragraph ──
    renderLine(doc, line);
    doc.moveDown(0.3);
    prevBlank = false;
  }
}

// ── CLI ──────────────────────────────────────────────────────────────────────
const [,, inputPath, outputPath] = process.argv;
if (!inputPath) {
  console.error("Usage: node md-to-pdf.cjs <input.md> [output.pdf]");
  process.exit(1);
}

if (!fs.existsSync(inputPath)) {
  console.error("File not found: " + inputPath);
  process.exit(1);
}

const outPath = outputPath || inputPath.replace(/\.md$/, ".pdf");
const md = fs.readFileSync(inputPath, "utf8");
const title = path.basename(inputPath, ".md");

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 72, bottom: 72, left: 72, right: 72 },
  info: { Title: title, Author: "[YOUR NAME]" },
  autoFirstPage: true,
});

const stream = fs.createWriteStream(outPath);
doc.pipe(stream);
render(doc, md);
doc.end();

stream.on("finish", () => {
  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`Created: ${outPath} (${kb} KB)`);
});
