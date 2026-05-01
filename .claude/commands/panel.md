---
updated: 2026-03-30T00:00:00Z
description: "Run recruitment panel critique on any artifact — STAR stories, CVs, cover letters, or outreach. Spawns parallel expert sub-agents for independent multi-perspective evaluation with synthesis."
argument-hint: "[artifact or story ID] [optional: --mode star-story|cv|outreach|cover-letter|story-audit] [optional: --slug application-slug]"
---

# /panel — Recruitment Panel Critique

Running recruitment panel for: **$ARGUMENTS**

Read the orchestration skill: `.claude/skills/recruitment-panel/SKILL.md`

Then follow the SKILL.md instructions exactly — it defines the full orchestration flow:
1. Gather context (artifact, mode, role, seniority, company, JD/slug)
2. Load context files (general mode vs application mode)
3. Determine persona roster for the mode
4. Construct and fan out parallel Agent invocations
5. Collect structured outputs
6. Run synthesis pass
7. Present results and offer next steps

---

## Quick Reference

### If `$ARGUMENTS` contains a story ID (e.g., "story-015"):
- Read `data/professional-profile.json`, extract the story
- Default mode: `star-story`
- Default operating mode: general (unless a slug is also provided)

### If `$ARGUMENTS` contains a slug or `--slug`:
- Load application context: `applications/[slug]/jd.md`, `strategy-brief.md`, `research-brief.md`
- Operating mode: application
- Infer mode from artifact type if not specified

### If `$ARGUMENTS` contains pasted text:
- Use the pasted text as the artifact
- Ask for mode if not obvious from content

### If `$ARGUMENTS` is empty or unclear:
- Ask the user what to review:
  1. What artifact? (paste, file path, or story ID)
  2. What mode? (star-story, cv, outreach, cover-letter, story-audit)
  3. What's the target role and company context?

---

## Mode Roster Quick Reference

| Mode | Personas spawned |
|---|---|
| star-story | Career Coach, Hiring Manager, Devil's Advocate (+SME if technical role) |
| cv | Recruiter, Hiring Manager, Career Coach, Devil's Advocate |
| outreach | Recruiter, Devil's Advocate, Career Coach |
| cover-letter | Career Coach, Hiring Manager, Devil's Advocate |
| story-audit | Career Coach, Hiring Manager, Devil's Advocate, SME |

The user can request all 5 personas for any mode by saying "run all" or "full panel."
