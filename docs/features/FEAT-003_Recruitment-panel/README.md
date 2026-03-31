# FEAT-003: Recruitment Panel

## Status

| Field | Value |
|-------|-------|
| Phase | PRD complete, build pending |
| Last Updated | 2026-03-30 |
| PRD | [prd.md](./prd.md) |
| Plan | [plan.md](./plan.md) |
| Research | [research-panel-design-2026-03-30.md](./research-panel-design-2026-03-30.md) |
| Source Brief | [recruitment-panel-brief.md](./recruitment-panel-brief.md) |

## Overview

Reusable multi-persona critique engine for job application artifacts. 5 independent expert perspectives (Career Coach, Hiring Manager, Devil's Advocate, Recruiter, SME) run in parallel via sub-agents, each with genuine isolation, followed by a synthesis pass. Invoked via `/panel` command.

## Key Files (when built)

| File | Purpose |
|------|---------|
| `.claude/skills/recruitment-panel/SKILL.md` | Orchestration spec + inline mode rubrics |
| `.claude/commands/panel.md` | `/panel` slash command entry point |
| `.claude/agents/panel-career-coach.md` | SOAR structure, story craft, voice |
| `.claude/agents/panel-hiring-manager.md` | Credibility, ownership, committee lens |
| `.claude/agents/panel-devil-advocate.md` | Stress-test, eloquence asymmetry, claim challenge |
| `.claude/agents/panel-recruiter.md` | ATS signal density, skim test, keywords |
| `.claude/agents/panel-sme.md` | Domain credibility, technical judgment (WebSearch) |

## Next Steps

- [ ] Jack reviews PRD (CHECKPOINT 1)
- [ ] Build SKILL.md orchestration spec (CHECKPOINT 2)
- [ ] Build 5 persona agents (CHECKPOINTS 3a-3e)
- [ ] Build /panel command (CHECKPOINT 4)
- [ ] Calibrate with real stories (CHECKPOINT 5)
- [ ] Optional: /apply Stage 3 integration
