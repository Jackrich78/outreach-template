---
name: profile-generator
description: "Generate platform-specific professional profile copy from the user's positioning framework. Produces paste-ready headline, About section, experience bullets, skills, and featured section recommendations for LinkedIn, Toptal, or Malt. Use when the user runs /profile, asks to update a professional profile, wants platform-specific copy, or mentions 'refresh my LinkedIn'. Also triggers for: 'update my profile', 'LinkedIn copy', 'Toptal profile', 'refresh my headline', 'update my About section'."
---

# Profile Generator — Orchestration Skill

Generate platform-specific professional profile copy from the user's positioning framework. Produces paste-ready output with section labels, character counts, and paste order.

---

## Valid Platforms

| Platform | Status | Sections |
|----------|--------|----------|
| `linkedin` | Active | headline, about, skills, featured, experience |
| `toptal` | Active | summary, cases, rate |
| `malt` | Planned | description, skills, portfolio, rate |

---

## Stage 0 — Load Context

Read these files before any generation:

1. **`content/positioning.md`** — identity, narrative, proof points, headline variants, skills top 10
2. **`data/professional-profile.json`** — 32 STAR stories (source material for bullets and case studies)
3. **`content/brand-voice.md`** — voice rules (HOW the user communicates)
4. **`content/voice-lexicon.md`** — openers, transitions, closures (required for content >250 words)

### Pre-flight checks

- **positioning.md missing → STOP.** Tell the user: "Run the FEAT-004 implementation first. `content/positioning.md` is the source of truth for all profile copy and it doesn't exist yet."
- **professional-profile.json missing → STOP.** This is the master story bank. Cannot generate without it.
- **positioning.md >90 days old** (check Last Updated date) → **WARN** but don't block: "positioning.md was last updated [date]. Consider reviewing it before generating fresh copy."

---

## Stage 1 — Platform Research

Research current best practices for the target platform via WebSearch. This ensures generated copy reflects the latest platform norms, not stale assumptions.

### When to research

- **Run research if:** No cached research file for this platform exists, OR cached file is >30 days old, OR `--refresh` flag is set
- **Skip research if:** Cached research file for this platform exists AND is <30 days old AND no `--refresh` flag

### Cache check

1. Glob `docs/features/FEAT-004_profile-presence/research-[platform]-*.md`
2. Parse most recent timestamp from filename (format: `research-[topic]-YYYY-MM-DDTHH-MM-SSZ.md`)
3. Compare to current date

### Research queries by platform

**LinkedIn:**
- "LinkedIn profile optimisation 2026"
- "LinkedIn headline best practices product manager"
- "LinkedIn About section recruiter search behaviour"
- Focus: character limits, algorithm weight changes, new features, recruiter Boolean search behaviour

**Toptal:**
- "Toptal profile requirements 2026"
- "Toptal expert profile best practices"
- Focus: completeness requirements, case study format, rate positioning norms

**Malt:**
- "Malt freelancer profile optimisation"
- "Malt marketplace listing best practices"
- Focus: European market norms, required sections, rate framing

### Output

Write findings to: `docs/features/FEAT-004_profile-presence/research-[platform]-[YYYY-MM-DDTHH-MM-SSZ].md`

Format: findings summary with source URLs, dated, platform-specific. Include any changes to character limits, algorithm behaviour, or section requirements discovered.

### Fallback

If WebSearch fails → fall back to static guidance in this SKILL.md (Platform Generation Guidance section below) + any cached research. Warn the user: "WebSearch unavailable — using static guidance. Results may not reflect latest platform changes."

---

## Stage 2 — Questions

Gather context from the user before generating.

### Full run (no `--section` flag): 3 questions

1. **Purpose:** "What's the main goal for this update? (e.g., increase recruiter inbound, prepare for a specific role, refresh after new work)"
2. **New work:** "Any new projects, outcomes, or roles to incorporate since the last update?"
3. **Emphasis:** "Anything you want to emphasise or de-emphasise this time?"

### Section-scoped run (`--section [name]`): 1 question

1. **What's changed:** "What's changed since the last version of this section?"

Wait for the user's answers before proceeding to Stage 3.

---

## Stage 3 — Generate

Generate platform-specific copy using:
- Research findings from Stage 1
- Positioning framework from `content/positioning.md`
- Stories from `data/professional-profile.json`
- the user's answers from Stage 2
- Voice rules from `content/brand-voice.md`

### Voice Guardrails (enforce on all output)

These are non-negotiable. Check every piece of generated copy against these rules:

1. **Max 2 em dashes per document.** Overuse is an AI writing tell.
2. **No hype language:** game-changer, revolutionary, transformative, cutting-edge, next-generation, groundbreaking.
3. **No hedging:** "I think X might", "could potentially", "it's worth considering whether".
4. **Own the work:** "I built" not "contributed to". "I led" not "was involved in".
5. **Metric precision:** Evidence verb must match reality.
   - Pilot =/= production
   - Observed =/= tested
   - Client-reported =/= measured
   - Tenure =/= role tenure
6. **[YOUR_COMPANY] framing:** "3-person specialist AI consultancy, regulated industries: healthcare, insurance." Never "freelancer". Never "consultant" alone.
7. **No emojis.** No hashtags in profile sections (hashtags are for posts only).
8. **Every proof point must trace** to a source file in `content/positioning.md` Section 6.

### Platform Generation Guidance

#### LinkedIn

**Headline:**
- Max 220 characters
- Must contain "AI Product" (semantic match for recruiter Boolean search)
- Approved headline in `content/positioning.md` Section 4
- If generating alternatives: lead with search term, prove seniority through scope not title, signal availability at end

**About section:**
- Max 2,600 characters
- 5-paragraph structure from `content/positioning.md` Section 5
- POV-led opener (not credential-led) — see approved copy in `linkedin-copy-v2.md`
- [PREVIOUS_COMPANY] credentials within first 400 characters
- GitHub link (`github.com/[YOUR_GITHUB_HANDLE]/project-starter`) in body, not just Featured
- CTA: FTE primary, advisory framed as inbound ("tends to find me")

**Skills:**
- Top 10 from `content/positioning.md` Section 7
- Full 30-skill list from `skills-audit-final.md`
- Include endorsement strategy recommendations

**Featured section:**
- Priority order: (1) AI Workflow Starter GitHub link, (2) Email quoting agent post, (3) AI Workflow Starter post
- Remove [YOUR_COMPANY] SME promo links

**Experience:**
- Top 3 roles: [YOUR_COMPANY], Panda/Correla, [YOUR_PREVIOUS_ROLE]-Monetisation
- Ownership language throughout: "I built", "I led", "I designed"
- Max 2,000 characters per entry
- Source bullets from `data/professional-profile.json` stories tagged to each role

#### Toptal

**Summary:**
- Headline: "Senior Product Manager | AI & Regulated Systems | Remote Strategic Advisory"
- Expertise summary grounded in positioning.md identity statement + key proof points

**Case studies:**
- 3-5 from story bank, structured as: Problem → Approach → Outcome
- Prioritise: voice agent (story-002), knowledge base, ad platform (story-005), team pivot (story-015), GTM launch (story-008)
- Each must include quantified outcome with correct evidence verb

**Rate:**
- GBP 120-180/hr
- Position as premium, not commodity
- Frame: "Strategic AI PM advisory and embedded product leadership"

#### Malt

**Description:**
- Marketplace listing format
- European market framing (rates in EUR)
- Lead with regulated AI expertise

**Skills:**
- Map from positioning.md top 10 to Malt's skill taxonomy
- Include both technical and strategic skills

**Portfolio:**
- Link to GitHub project-starter
- Reference anonymised case studies (healthcare, insurance)

**Rate:**
- EUR equivalent of GBP 120-180/hr
- Availability: 10-30 hrs/week, remote
- Project types: strategic advisory, embedded product leadership, AI system architecture

**Setup guide** (Malt only — no account yet):
- Account creation steps
- Required sections checklist
- Verification requirements

---

## Stage 4 — Review Gate

Present the generated copy for the user's review before finalising.

### What to surface

- **Full run:** Present the About section (or whichever section has the most metrics/claims)
- **Section-scoped run:** Present the generated section

### Review prompts

1. "Read this aloud. Does it sound like you?"
2. "Every number in here is defensible. Check the ones that matter most to you."

### Process

- Incorporate feedback if given
- Re-present revised copy if changes were significant
- **Proceed to Stage 5 only after explicit approval** ("looks good", "approved", "ship it", etc.)

---

## Stage 5 — Output

Write the final copy to a dated file.

### Output file

`docs/features/FEAT-004_profile-presence/[platform]-copy-[YYYY-MM-DD].md`

### Format

Each section clearly labelled with:
- Section name (matching platform's UI)
- Character count / limit
- Paste order (numbered)
- Time estimate to apply
- The copy itself in a code block (for easy copy-paste)

### Example structure

```markdown
# LinkedIn Profile Copy — [YYYY-MM-DD]

## 1. Headline (paste first — 2 min)
**Characters:** [n] / 220
\`\`\`
[headline copy]
\`\`\`

## 2. Skills (paste second — 5 min)
[skills list with reorder instructions]

## 3. About (paste third — 5 min)
**Characters:** [n] / 2,600
\`\`\`
[about copy]
\`\`\`

## 4. Featured (update fourth — 5 min)
[featured section recommendations]

## 5. Experience (update last — 15 min)
[per-role bullets]
```

---

## Error Handling

| Error | Response |
|-------|----------|
| `content/positioning.md` missing | STOP. "positioning.md is required. Run FEAT-004 implementation first." |
| `data/professional-profile.json` missing | STOP. "Story bank missing. Cannot generate profile copy." |
| No platform argument | Ask: "Which platform? Options: linkedin, toptal, malt" |
| Invalid platform | "Invalid platform '[x]'. Valid options: linkedin, toptal, malt" |
| Invalid `--section` for platform | List valid sections. E.g., "Invalid section 'foo' for LinkedIn. Valid sections: headline, about, skills, featured, experience" |
| WebSearch fails | Fall back to static guidance + cached research. Warn user. |
| positioning.md >90 days old | Warn but don't block. |

---

## Argument Reference

### Syntax

```
/profile [platform] [--section name] [--refresh]
```

### Arguments

| Argument | Required | Description |
|----------|----------|-------------|
| `platform` | Yes | `linkedin`, `toptal`, or `malt` |
| `--section` | No | Generate only one section. Valid values depend on platform. |
| `--refresh` | No | Force fresh platform research even if cache is <30 days old. |

### Valid sections by platform

| Platform | Valid sections |
|----------|---------------|
| linkedin | headline, about, skills, featured, experience |
| toptal | summary, cases, rate |
| malt | description, skills, portfolio, rate |

---

*Last updated: 2026-04-03*
