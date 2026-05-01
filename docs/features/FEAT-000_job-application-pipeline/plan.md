# FEAT-000 Implementation Plan — Job Application Pipeline

**Feature:** Job Application Pipeline v2
**Status:** Phase 2 Complete
**Created:** 2026-03-13
**Blueprint session:** 2026-03-13 (this document is the blueprint output)

---

## Technical Approach

The job application pipeline is implemented as a Claude command system: two orchestration commands (`/apply`, `/prep`) that call specialist agents and skills at specific stages. There is no runtime code — everything is Claude context loading and inline synthesis.

**Key architectural choice:** All orchestration runs in the main Claude Code thread. Sub-agents (Task tool) have WebSearch auto-denied in this project's permission mode, and Write permission is restricted. This constraint shapes the entire design: specialist "agents" are implemented as context-mode files loaded via `@.claude/agents/[name].md` syntax, not as spawned Task processes.

The pipeline follows a strict staging model with one hard gate (Stage 3 strategy review). All stages write to a per-application folder under `applications/[slug]/`. The JSON tracker (`applications/applications.json`) is the single source of truth for application state.

---

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Strategy gate mechanism | AskUserQuestion with 3 options (Approve / Request changes / Skip) | Explicit, non-ambiguous gate. Matches blueprint.md + build.md pattern. Stops the pipeline if the user doesn't approve. |
| Command format | `.claude/commands/apply.md` and `.claude/commands/prep.md` | Consistent with 12 existing commands. Claude Code picks these up as slash commands automatically. |
| Research pipeline | 3 sequential WebSearch batches in main thread | Sub-agents have WebSearch auto-denied. Sequential batches allow each batch to inform the next. |
| Glassdoor in research | Batch A (company deep-dive) | Glassdoor interview experience reports are the highest-value signals for interview prep — hiring timeline, culture, questions seen. |
| Thin research | Proceed + flag gaps explicitly using exact prescribed phrases | Truth over sugarcoating. Gaps in research are useful intelligence. Never pad with speculation. |
| Company identity resolution | Infer from JD signals; 1–2 searches to confirm; skip Batch A if unresolved | Never waste Batch A research on the recruitment agency. Agency intelligence has zero value here. |
| Consultant panel | Inline 3-perspective synthesis at Stage 3 (Recruiter / HM / Domain Expert) | McKinsey framing in the main thread. No sub-agents required. Fast, cheap, and contextually rich since Claude has the full JD + research in context. |
| Outreach | Deferred to Phase 2 — outreach-drafter/SKILL.md scaffolded, outreach-coach.md scaffolded | Keeps /apply focused on a single session. Outreach is a distinct workflow. |
| /prep Phase 1 scope | Phone-screen only. interview-1, interview-2, offer → Phase 2 stub message | Phone-screen is the highest-leverage prep moment. Deeper stages need different story mapping logic (Phase 2). |
| ATS checker | Comprehensive: formatting + semantic keyword + PM library + quantified impact + frequency | 2026 ATS systems use NLP-based semantic matching, not keyword count. Generic keyword lists underperform. |
| Specialist agents | 4 agent .md files as inline context modes — not spawned as Task sub-agents | WebSearch constraint. Design doc confirms modal approach (loaded via @.claude/agents/[name].md). |
| Cover letter | Detect requirement at Stage 1; offer to generate at Stage 4 only if required | CLAUDE.md convention #6: never generate cover letter unless the JD explicitly requires one. |
| Skills format | SKILL.md < 500 lines, progressive disclosure, references/ subdir for query sets and keyword libraries | Follows skill-creator best practices. Keeps skills scannable without loading unnecessary detail. |

---

## New Files (Phase 2 — this session)

| File | Purpose |
|------|---------|
| `.claude/agents/jd-fit-evaluator.md` | JD analysis agent: fit score 0–100, gap severity, Apply/Tweak/Skip recommendation |
| `.claude/agents/resume-optimizer.md` | CV tailoring agent: ATS-aware bullet rewrites, before/after suggestions, AI-language detector |
| `.claude/agents/interview-drill-sergeant.md` | Interview coaching agent: phone-screen simulation, STAR scoring, gap-handling scripts |
| `.claude/agents/outreach-coach.md` | Phase 2 scaffold: LinkedIn DM + cold email + Day 0/4/10 sequence framework |
| `.claude/skills/job-researcher/SKILL.md` | Research methodology: 3 batch system, company identity resolution, gap-flagging language |
| `.claude/skills/job-researcher/references/query-sets.md` | Query patterns for Batches A/B/C with exact label and placeholder format |
| `.claude/skills/ats-checker/SKILL.md` | ATS evaluation: 5 dimensions, ≥70% threshold, inline summary + ats-report.md output |
| `.claude/skills/ats-checker/references/pm-keywords.md` | 4-tier PM keyword library: Required / AI PM / Leadership / Preferred |
| `.claude/skills/outreach-drafter/SKILL.md` | Phase 2 scaffold: voice requirements, sequence format, output directory |
| `.claude/commands/apply.md` | 5-stage pipeline orchestration command |
| `.claude/commands/prep.md` | Interview brief generator — phone-screen only in Phase 1 |
| `docs/features/FEAT-000_job-application-pipeline/plan.md` | This file — blueprint record |
| `docs/features/FEAT-000_job-application-pipeline/README.md` | Feature README with status, quick start, and manual test steps |

---

## Modified Files (Phase 2 — this session)

| File | Change |
|------|--------|
| `.claude/agents/README.md` | Added Job Application Pipeline Agents section (4 agents + Consultant Panel note). Updated Tool Access table. |
| `.claude/skills/README.md` | Added job-researcher, ats-checker, outreach-drafter to Job Application Skills section. |
| `CLAUDE.md` | Updated Repository Layout (new skills directories), Key References table (new skills). |
| `PROJECT.md` | v0.3.0 framing, Phase 2 complete checkboxes, Phase 2 Roadmap sub-section, Key Files table updated. |
| `docs/system/connections.md` | Timestamp updated, statistics table, /apply + /prep added to command flow diagram. |

---

## Phase 2 Roadmap (captured, not in scope for this session)

1. **Full `/panel` command:** Multi-agent debate loop — actual Task sub-agents once WebSearch restriction is lifted, or MCP solution available
2. **Outreach stage (/apply Stage 6):** LinkedIn DM + cold email + Day 0/4/10 sequences via `outreach-coach.md` and `outreach-drafter/SKILL.md`
3. **`/prep` deeper stages:** `--stage interview-1`, `interview-2`, `offer` — separate story mapping logic, panel prep, and technical question banks
4. **LinkedIn network scan:** Requires manual input from the user, or LinkedIn MCP integration — flag in research-brief.md for now
5. **ATS checker as Node.js script:** Option A (persistent, repeatable runs outside Claude Code sessions) — currently implemented as Claude inline analysis only

---

## Research References

**Phase A findings (blueprint session):**

- **Codebase validation:** Greenfield/docs-only project — no existing Node.js code beyond cv-generator. No libraries to validate. Confirmed: post_tool_use hook breaks when cv-generator is invoked from its own directory.
- **Sub-agent constraint:** WebSearch and Write tools are auto-denied for Task sub-agents in this project's permission mode. All pipeline orchestration must run in the main Claude Code thread. This is a hard constraint — not a preference.
- **WebSearch in main thread:** Confirmed working. 3 sequential batch pattern is the correct approach.
- **Command format:** Validated against 12 existing .claude/commands/*.md files. Frontmatter pattern (description, argument-hint, updated) is consistent.
- **Agent modal mode:** Validated against feedzai-senior-product-lead-2026-02 application as quality bar — the pipeline was run manually for that application, and the artifacts it produced set the standard for `/apply` outputs.
- **Template structure:** All 5 output templates (jd, research-brief, strategy-brief, candidacy-brief, interview-brief) exist in `templates/`. Section headers must not be renamed.
- **applications.json schema:** Validated against PRD spec and existing entries. Status vocabulary defined in CLAUDE.md convention #9.
