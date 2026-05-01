---
updated: 2026-04-03T00:00:00Z
description: "Generate platform-specific professional profile copy from positioning framework."
argument-hint: "[platform: linkedin|toptal|malt] [--section name] [--refresh]"
---

# /profile — Profile Copy Generator

Generating profile copy for: **$ARGUMENTS**

Read the orchestration skill: `.claude/skills/profile-generator/SKILL.md`

Then follow the SKILL.md instructions exactly — it defines the full 6-stage flow:
0. Load context (positioning.md, professional-profile.json, brand voice, voice lexicon)
1. Platform research (WebSearch for current best practices, cached <30 days)
2. Questions (3 for full run, 1 for `--section` scoped run)
3. Generate (platform-specific copy with voice guardrails)
4. Review gate ([YOUR NAME] approves before finalising)
5. Output (dated file with paste-ready sections)

---

## Argument Parsing

### Platform (required)

Extract the platform from `$ARGUMENTS`. Valid values: `linkedin`, `toptal`, `malt`.

- If no platform found → ask: "Which platform? Options: linkedin, toptal, malt"
- If invalid platform → error: "Invalid platform '[x]'. Valid options: linkedin, toptal, malt"

### `--section` (optional)

If present, run in section-scoped mode (1 question instead of 3, generate only that section).

| Platform | Valid sections |
|----------|---------------|
| linkedin | headline, about, skills, featured, experience |
| toptal   | summary, cases, rate |
| malt     | description, skills, portfolio, rate |

- If invalid section for platform → list valid sections for that platform

### `--refresh` (optional)

If present, force fresh platform research even if cached research is <30 days old. Pass through to Stage 1.

---

## Examples

- `/profile linkedin` — full LinkedIn profile generation
- `/profile linkedin --section headline` — headline only
- `/profile linkedin --refresh` — full run with fresh research
- `/profile toptal` — full Toptal profile generation
- `/profile toptal --section cases` — case studies only
- `/profile malt` — full Malt profile with setup guide
