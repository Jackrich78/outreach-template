/**
 * CV Generator - Reusable template for [YOUR NAME]'s CV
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
  Table, TableRow, TableCell, WidthType, TableLayoutType,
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
    margin: 1134,        // ~2cm all sides
    contentWidth: 9638,  // width - 2 * margin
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

/** Borderless 2-cell table for left/right layout (Google Docs compatible) */
function twoColumnLine(leftRuns, rightRuns) {
  const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const borders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };
  const leftWidth = Math.floor(CONFIG.page.contentWidth * 0.7);
  const rightWidth = CONFIG.page.contentWidth - leftWidth;

  return new Table({
    layout: TableLayoutType.FIXED,
    width: { size: CONFIG.page.contentWidth, type: WidthType.DXA },
    columnWidths: [leftWidth, rightWidth],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders,
            width: { size: leftWidth, type: WidthType.DXA },
            children: [new Paragraph({ children: leftRuns })],
          }),
          new TableCell({
            borders,
            width: { size: rightWidth, type: WidthType.DXA },
            children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: rightRuns })],
          }),
        ],
      }),
    ],
  });
}

/** Company line: bold, smallCaps, teal with right-aligned dates */
function companyLine(company, location, dateFrom, dateTo) {
  const leftRuns = [
    new TextRun({
      text: `${company} | ${location}`,
      bold: true,
      smallCaps: true,
      font: CONFIG.fonts.body,
      size: CONFIG.sizes.body,
      color: CONFIG.colors.teal,
    }),
  ];
  const rightRuns = (dateFrom && dateTo) ? [
    new TextRun({
      text: `${dateFrom} - ${dateTo}`,
      bold: true,
      smallCaps: true,
      font: CONFIG.fonts.body,
      size: CONFIG.sizes.date,
      color: CONFIG.colors.teal,
    }),
  ] : [];
  return twoColumnLine(leftRuns, rightRuns);
}

/** Role line: not bold, smallCaps, teal with right-aligned dates */
function roleLine(title, dateFrom, dateTo) {
  const leftRuns = [
    new TextRun({
      text: title,
      smallCaps: true,
      font: CONFIG.fonts.body,
      size: CONFIG.sizes.body,
      color: CONFIG.colors.teal,
    }),
  ];
  const rightRuns = (dateFrom && dateTo) ? [
    new TextRun({
      text: `${dateFrom} - ${dateTo}`,
      smallCaps: true,
      font: CONFIG.fonts.body,
      size: CONFIG.sizes.date,
      color: CONFIG.colors.teal,
    }),
  ] : [];
  return twoColumnLine(leftRuns, rightRuns);
}

/** Derive company-level months from child roles when company date is year-only */
function resolveCompanyDates(employer) {
  const roles = employer.roles || [];
  let dateFrom = employer.dateFrom;
  let dateTo = employer.dateTo;

  // Year-only = no space (e.g., "2024" vs "march 2024")
  if (dateFrom && !dateFrom.includes(" ") && dateFrom !== "present" && roles.length > 0) {
    const earliestRole = roles[roles.length - 1];
    if (earliestRole.dateFrom && earliestRole.dateFrom.includes(" ")) {
      dateFrom = earliestRole.dateFrom;
    }
  }
  if (dateTo && !dateTo.includes(" ") && dateTo !== "present" && roles.length > 0) {
    const latestRole = roles[0];
    if (latestRole.dateTo && latestRole.dateTo.includes(" ")) {
      dateTo = latestRole.dateTo;
    }
  }

  return { dateFrom, dateTo };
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

/** Borderless 3-column table for additional skills */
function skillsTable(skills) {
  const colWidth = Math.floor(CONFIG.page.contentWidth / 3);
  const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const borders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

  const rows = [];
  for (let i = 0; i < skills.length; i += 3) {
    const cells = [];
    for (let j = 0; j < 3; j++) {
      const text = skills[i + j] || "";
      cells.push(
        new TableCell({
          borders,
          width: { size: colWidth, type: WidthType.DXA },
          children: [
            new Paragraph({
              children: text ? [
                new TextRun({
                  text,
                  font: CONFIG.fonts.body,
                  size: CONFIG.sizes.body,
                }),
              ] : [],
            }),
          ],
        }),
      );
    }
    rows.push(new TableRow({ children: cells }));
  }

  return new Table({
    layout: TableLayoutType.FIXED,
    rows,
    width: { size: CONFIG.page.contentWidth, type: WidthType.DXA },
    columnWidths: [colWidth, colWidth, colWidth],
  });
}

/** Education/PD entry line: title | institution with right-aligned date */
function entryLine(title, institution, dateFrom, dateTo) {
  const leftRuns = [
    new TextRun({
      text: title + " ",
      font: CONFIG.fonts.body,
      size: CONFIG.sizes.body,
    }),
  ];
  if (institution) {
    leftRuns.push(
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

  const rightParts = [];
  if (dateFrom) {
    rightParts.push(dateFrom, " - ");
  }
  if (dateTo) {
    rightParts.push(dateTo);
  }
  const rightRuns = rightParts.length > 0 ? [
    new TextRun({
      text: rightParts.join(""),
      smallCaps: true,
      font: CONFIG.fonts.body,
      size: CONFIG.sizes.date,
    }),
  ] : [];

  return twoColumnLine(leftRuns, rightRuns);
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

  // --- Additional Skills (3-column borderless table) ---
  content.push(spacer(), sectionHeader("ADDITIONAL SKILLS"), spacer());
  content.push(skillsTable(data.additionalSkills));

  // --- Experience ---
  content.push(spacer(), sectionHeader("EXPERIENCE"), spacer());
  for (const employer of data.experience) {
    if (employer.showByDefault === false) continue;
    const { dateFrom, dateTo } = resolveCompanyDates(employer);
    content.push(companyLine(employer.company, employer.location, dateFrom, dateTo));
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

  // --- Open Source ---
  if (data.openSource && data.openSource.length > 0) {
    const visibleOS = data.openSource.filter(e => e.showByDefault !== false);
    if (visibleOS.length > 0) {
      content.push(spacer(), sectionHeader("OPEN SOURCE"), spacer());
      for (const entry of visibleOS) {
        const osLeftRuns = [
          new TextRun({
            text: entry.title,
            font: CONFIG.fonts.body,
            size: CONFIG.sizes.body,
          }),
        ];
        if (entry.url) {
          osLeftRuns.push(
            new TextRun({
              text: ` (${entry.url})`,
              font: CONFIG.fonts.body,
              size: CONFIG.sizes.date,
              color: CONFIG.colors.teal,
            }),
          );
        }
        const osRightRuns = entry.date ? [
          new TextRun({
            text: entry.date,
            smallCaps: true,
            font: CONFIG.fonts.body,
            size: CONFIG.sizes.date,
          }),
        ] : [];
        content.push(twoColumnLine(osLeftRuns, osRightRuns));
        for (const b of (entry.bullets || [])) {
          content.push(bullet(b));
        }
      }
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
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: `${data.name}  |  ${data.contact.phone}  |  ${data.contact.email}  |  `,
                    font: CONFIG.fonts.body,
                    size: CONFIG.sizes.footer,
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: CONFIG.fonts.body,
                    size: CONFIG.sizes.footer,
                  }),
                  new TextRun({
                    text: " / ",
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
