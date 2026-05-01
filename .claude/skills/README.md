---
created: 2026-01-24T10:00:00Z
updated: 2026-03-13T00:00:00Z
---

# Skills

Learned patterns from retrospectives. Skills are executable knowledge extracted from successful workflows.

## Usage

Skills are loaded on-demand when relevant to current work. Use `/retro` to create new skills from session patterns.

## Skill Template

```markdown
---
name: [skill-name]
trigger: [when to suggest]
source: [retro session or manual]
---

# [Skill Name]

## Context
When to use (1-2 sentences)

## Pattern
Step-by-step execution

## Example
Concrete application

## Anti-Patterns
What NOT to do
```

## Active Skills

### Core Development Skills

- **[debug](debug/SKILL.md)** - Systematic bug investigation and resolution workflow
- **[spike](spike/SKILL.md)** - Time-boxed technical investigations
- **[tdd-red-green-refactor](tdd-red-green-refactor/SKILL.md)** - TDD orchestration with isolated subagents
- **[test-strategy](test-strategy/SKILL.md)** - Test pyramid level routing and approach decisions

### Integration & Workflow Skills

- **[ci-validation](ci-validation/SKILL.md)** - GitHub Actions workflow validation
- **[mcp-builder](mcp-builder/SKILL.md)** - MCP server creation guide
- **[skill-creator](skill-creator/SKILL.md)** - Meta-skill for creating new skills

### Job Application Skills

- **[cv-generator](cv-generator/SKILL.md)** - [YOUR NAME]'s CV generator: invocation, cv-data.json tailoring, ATS rules, common errors
- **[job-researcher](job-researcher/SKILL.md)** - Company + role + people research methodology for Stage 2 of /apply. 3 sequential WebSearch batches (company deep-dive with Glassdoor, role intelligence, network signals). Handles company identity resolution for agency postings.
- **[ats-checker](ats-checker/SKILL.md)** - Comprehensive ATS evaluation for tailored CVs: formatting compliance, semantic keyword match, PM-specific keyword library, quantified impact analysis. Threshold ≥70%.
- **[outreach-drafter](outreach-drafter/SKILL.md)** - LinkedIn DM and cold email in the user's voice. **Phase 2 scaffold — not yet implemented.** Voice rules and structure documented for future build.

### Document & Brand Skills

- **[docx](docx/SKILL.md)** - Word document creation and editing
- **[pdf](pdf/SKILL.md)** - PDF manipulation and generation
- **[pptx](pptx/SKILL.md)** - PowerPoint presentation creation
- **[brand-guidelines](brand-guidelines/SKILL.md)** - Brand identity application starter (customize for your brand)
