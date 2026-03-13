/**
 * CV Generator - Reusable template for Jack Rich's CV
 *
 * Structure extracted from CV_JACK_RICH_MAR_24.docx
 * See cv-structure.md for full formatting specification.
 *
 * Usage:
 *   node generate-cv.js [name] [--data path/to/cv-data.json] [--output path/to/dir]
 *
 * Flags:
 *   --data  Path to cv-data JSON (default: cv-generator/cv-data.json)
 *   --output  Directory to write the .docx into (default: cv-generator/)
 *
 * Examples:
 *   node generate-cv.js                              → cv-output.docx in cv-generator/
 *   node generate-cv.js cv-jack-acme-2026-03         → cv-jack-acme-2026-03.docx in cv-generator/
 *   node generate-cv.js cv-jack-acme-2026-03 \
 *     --data applications/acme-pm-2026-03/cv-data.json \
 *     --output applications/acme-pm-2026-03/         → writes to applications folder
 *
 * Dependencies: docx (installed locally via npm)
 */

const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Header, Footer,
  AlignmentType, BorderStyle, LevelFormat, PageNumber,
  TabStopType, TabStopPosition,
} = require("docx");

// ============================================================
// CONFIGURATION - Brand colors, fonts, sizing
// ============================================================

const CONFIG = {
  colors: {
    teal: "2a7b88",       // Name, titles, company, roles, bullets
    darkGray: "3b3838",   // Section headers, divider borders
    black: "000000",      // Body text
  },
  fonts: {
    body: "Calibri",
    bullet: "Noto Sans Symbols",
  },
  sizes: {
    name: 24,          // 12pt (half-points)
    body: 20,          // 10pt
    date: 18,          // 9pt
    footer: 18,        // 9pt
    bulletChar: 22,    // 11pt
  },
  page: {
    // A4 in twips
    width: 11906,
    height: 16838,
    margin: 1134,      // ~2cm all sides
  },
};

// CV data is loaded in main() to support --data flag

// ============================================================
// HELPERS - Reusable paragraph builders
// ============================================================

const NUMBERING_REF = "cv-bullets";

/** Empty spacer paragraph */
function spacer() {
  return new Paragraph({ children: [] });
}

/** Section header with bottom border divider (e.g., "EXPERIENCE") */
function sectionHeader(text) {
  return new Paragraph({
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 4, color: CONFIG.colors.darkGray, space: 1 },
    },
    children: [
      new TextRun({
        text: text,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.body,
        color: CONFIG.colors.darkGray,
      }),
    ],
  });
}

/** Company line: bold, smallCaps, teal with dates */
function companyLine(company, location, dateFrom, dateTo) {
  const children = [
    new TextRun({
      text: `${company} | ${location}`,
      bold: true,
      smallCaps: true,
      font: CONFIG.fonts.body,
      size: CONFIG.sizes.body,
      color: CONFIG.colors.teal,
    }),
  ];
  if (dateFrom && dateTo) {
    children.push(
      new TextRun({
        text: dateFrom,
        bold: true,
        smallCaps: true,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.date,
        color: CONFIG.colors.teal,
      }),
      new TextRun({
        text: ` - ${dateTo}`,
        bold: true,
        smallCaps: true,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.body,
        color: CONFIG.colors.teal,
      }),
    );
  }
  return new Paragraph({ children });
}

/** Role line: not bold, smallCaps, teal with dates */
function roleLine(title, dateFrom, dateTo) {
  const children = [
    new TextRun({
      text: title,
      smallCaps: true,
      font: CONFIG.fonts.body,
      size: CONFIG.sizes.body,
      color: CONFIG.colors.teal,
    }),
  ];
  if (dateFrom && dateTo) {
    children.push(
      new TextRun({
        text: dateFrom,
        smallCaps: true,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.date,
        color: CONFIG.colors.teal,
      }),
      new TextRun({
        text: ` - ${dateTo}`,
        smallCaps: true,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.body,
        color: CONFIG.colors.teal,
      }),
    );
  }
  return new Paragraph({ children });
}

/** Bullet point paragraph */
function bullet(text) {
  return new Paragraph({
    numbering: { reference: NUMBERING_REF, level: 0 },
    alignment: AlignmentType.BOTH,
    spacing: { before: 0, after: 0, line: 240 },
    children: [
      new TextRun({
        text: text,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.body,
      }),
    ],
  });
}

/** Education/PD entry line: title | institution + date */
function entryLine(title, institution, dateFrom, dateTo) {
  const children = [
    new TextRun({
      text: title + " ",
      font: CONFIG.fonts.body,
      size: CONFIG.sizes.body,
    }),
  ];
  if (institution) {
    children.push(
      new TextRun({
        text: "| ",
        bold: true,
        smallCaps: true,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.body,
        color: CONFIG.colors.teal,
      }),
      new TextRun({
        text: institution,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.body,
      }),
    );
  }
  if (dateFrom) {
    children.push(
      new TextRun({
        text: dateFrom,
        smallCaps: true,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.body,
      }),
      new TextRun({
        text: " - ",
        smallCaps: true,
        font: CONFIG.fonts.body,
        size: CONFIG.sizes.body,
      }),
    );
  }
  if (dateTo) {
    // Split date to make year slightly smaller
    const parts = dateTo.split(" ");
    if (parts.length === 2) {
      children.push(
        new TextRun({
          text: parts[0] + " ",
          smallCaps: true,
          font: CONFIG.fonts.body,
          size: CONFIG.sizes.body,
        }),
        new TextRun({
          text: parts[1],
          smallCaps: true,
          font: CONFIG.fonts.body,
          size: CONFIG.sizes.date,
        }),
      );
    } else {
      children.push(
        new TextRun({
          text: dateTo,
          smallCaps: true,
          font: CONFIG.fonts.body,
          size: CONFIG.sizes.date,
        }),
      );
    }
  }
  return new Paragraph({ children });
}

// ============================================================
// DOCUMENT ASSEMBLY
// ============================================================

function buildDocument(data) {
  const content = [];

  // --- Header: Name + Title ---
  content.push(
    new Paragraph({
      children: [
        new TextRun({
          text: data.name,
          bold: true,
          font: CONFIG.fonts.body,
          size: CONFIG.sizes.name,
          color: CONFIG.colors.teal,
        }),
      ],
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: data.title,
          bold: true,
          font: CONFIG.fonts.body,
          size: CONFIG.sizes.name,
          color: CONFIG.colors.teal,
        }),
      ],
    }),
  );

  // --- Contact block (right-aligned) ---
  const contactLines = [
    data.contact.address,
    data.contact.phone,
    data.contact.email,
    data.contact.linkedin,
  ];
  for (const line of contactLines) {
    content.push(
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [
          new TextRun({
            text: line,
            font: CONFIG.fonts.body,
            size: CONFIG.sizes.body,
          }),
        ],
      }),
    );
  }

  // --- About Me ---
  content.push(sectionHeader("ABOUT ME"), spacer());
  content.push(
    new Paragraph({
      alignment: AlignmentType.BOTH,
      children: [
        new TextRun({
          text: data.aboutMe,
          font: CONFIG.fonts.body,
          size: CONFIG.sizes.body,
        }),
      ],
    }),
  );

  // --- Core Skills ---
  content.push(spacer(), sectionHeader("CORE SKILLS"), spacer());
  for (const skill of data.coreSkills) {
    content.push(
      new Paragraph({
        children: [
          new TextRun({
            text: skill,
            font: CONFIG.fonts.body,
            size: CONFIG.sizes.body,
          }),
        ],
      }),
    );
  }

  // --- Additional Skills ---
  content.push(spacer(), sectionHeader("ADDITIONAL SKILLS"), spacer());
  for (const skill of data.additionalSkills) {
    content.push(
      new Paragraph({
        children: [
          new TextRun({
            text: skill,
            font: CONFIG.fonts.body,
            size: CONFIG.sizes.body,
          }),
        ],
      }),
    );
  }

  // --- Experience ---
  content.push(spacer(), sectionHeader("EXPERIENCE"), spacer());
  for (const employer of data.experience) {
    if (employer.showByDefault === false) continue;
    content.push(companyLine(employer.company, employer.location, employer.dateFrom, employer.dateTo));
    for (const role of employer.roles) {
      content.push(roleLine(role.title, role.dateFrom, role.dateTo));
      for (const b of role.bullets) {
        content.push(bullet(b));
      }
      content.push(spacer());
    }
  }

  // --- Professional Development ---
  content.push(sectionHeader("PROFESSIONAL DEVELOPMENT"), spacer());
  for (const entry of (data.professionalDevelopment || [])) {
    if (entry.showByDefault === false) continue;
    content.push(entryLine(entry.title, entry.institution, entry.dateFrom, entry.dateTo));
    for (const b of entry.bullets) {
      content.push(bullet(b));
    }
  }

  // --- Education ---
  content.push(spacer(), sectionHeader("EDUCATION"), spacer());
  for (const entry of data.education) {
    if (entry.showByDefault === false) continue;
    content.push(entryLine(entry.title, entry.institution, entry.dateFrom, entry.dateTo));
    for (const b of entry.bullets) {
      content.push(bullet(b));
    }
  }

  // --- Build Document ---
  return new Document({
    styles: {
      default: {
        document: {
          run: {
            font: CONFIG.fonts.body,
            size: 22, // 11pt default
          },
          paragraph: {
            alignment: AlignmentType.BOTH,
          },
        },
      },
    },
    numbering: {
      config: [
        {
          reference: NUMBERING_REF,
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "\u25CF", // ● filled circle
              alignment: AlignmentType.LEFT,
              style: {
                paragraph: {
                  indent: { left: 720, hanging: 360 },
                },
                run: {
                  color: CONFIG.colors.teal,
                  size: CONFIG.sizes.bulletChar,
                  font: CONFIG.fonts.bullet,
                },
              },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: CONFIG.page.width,
              height: CONFIG.page.height,
            },
            margin: {
              top: CONFIG.page.margin,
              bottom: CONFIG.page.margin,
              left: CONFIG.page.margin,
              right: CONFIG.page.margin,
            },
          },
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                tabStops: [
                  { type: TabStopType.CENTER, position: 5103 },
                  { type: TabStopType.RIGHT, position: 9639 },
                ],
                children: [
                  new TextRun({
                    text: data.name,
                    font: CONFIG.fonts.body,
                    size: CONFIG.sizes.footer,
                  }),
                  new TextRun({ text: "\t" }),
                  new TextRun({
                    text: `${data.contact.phone} | ${data.contact.email}`,
                    font: CONFIG.fonts.body,
                    size: CONFIG.sizes.footer,
                  }),
                  new TextRun({ text: "\t" }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: CONFIG.fonts.body,
                    size: CONFIG.sizes.footer,
                  }),
                  new TextRun({
                    text: " | ",
                    font: CONFIG.fonts.body,
                    size: CONFIG.sizes.footer,
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    font: CONFIG.fonts.body,
                    size: CONFIG.sizes.footer,
                  }),
                ],
              }),
            ],
          }),
        },
        children: content,
      },
    ],
  });
}

// ============================================================
// GENERATE & SAVE
// ============================================================

async function main() {
  // Parse args: node generate-cv.js [name] [--output dir] [--data path]
  //   --output dir   Directory to write the .docx into (default: cv-generator/)
  //   --data path    Path to cv-data JSON file (default: cv-generator/cv-data.json)
  const args = process.argv.slice(2);
  let outputName = "cv-output";
  let outputDir = __dirname;
  let dataFile = path.join(__dirname, "cv-data.json");

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--output" && args[i + 1]) {
      outputDir = path.resolve(args[++i]);
    } else if (args[i] === "--data" && args[i + 1]) {
      dataFile = path.resolve(args[++i]);
    } else if (!args[i].startsWith("--")) {
      outputName = args[i];
    }
  }

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const cvData = JSON.parse(fs.readFileSync(dataFile, "utf-8"));
  const outputPath = path.join(outputDir, `${outputName}.docx`);
  const doc = buildDocument(cvData);
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  console.log(`CV generated: ${outputPath}`);
  console.log(`Data source:  ${dataFile}`);
  console.log(`Size:         ${(buffer.length / 1024).toFixed(1)} KB`);
}

main().catch(console.error);
