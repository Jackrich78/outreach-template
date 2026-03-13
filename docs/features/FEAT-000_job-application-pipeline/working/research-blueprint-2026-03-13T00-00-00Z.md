# Research: /apply Command Architectural Blueprint

**Feature ID:** FEAT-000 | **Phase:** Architecture Design
**Date:** 2026-03-13 | **Status:** Complete
**Research Questions:** Strategy gate mechanism, parallel WebSearch pattern

---

## Research Questions

From PRD Open Questions and architecture session:

1. **Strategy gate mechanism** — What is the best pattern for implementing a mandatory review gate in a Claude Code command file? Options include conversational approval, AskUserQuestion tool, or a separate `/approve` command.

2. **Parallel WebSearch research pattern** — What is the recommended pattern for structuring 3 parallel WebSearch calls in a single LLM thread? How should company research, role intelligence, and network signals be structured to maximize signal-to-noise ratio?

---

## Question 1: Strategy Gate Mechanism

### Findings

#### Pattern Overview: Three Options Identified

| Option | Mechanism | State Management | UX | Use Case |
|--------|-----------|-----------------|-----|----------|
| **A) Conversational** | Claude presents brief, waits for "approved" message | Session memory only | Loose, prone to ambiguity | Exploratory, low-stakes approvals |
| **B) AskUserQuestion** | Tool-driven with structured choice options (approve/request-changes) | Claude tool invocation system | Clean, explicit | Single decision gates in scripted flows |
| **C) Programmatic `/approve`** | Separate command picks up saved state, resumes pipeline | Session pause/resume + JSON state file | Strict, explicit separation of concerns | Hard stops with clear hand-off |

#### Recommendation: **AskUserQuestion + Conversational Hybrid**

**Use AskUserQuestion for the structured decision gate** (approve/request-changes/skip), with conversational framing before and after to maintain natural interaction flow.

**Rationale:**

1. **Explicitly blocks progression.** The tool invocation creates an atomic decision point. Pipeline cannot proceed without explicit user choice — no ambiguity about "looks good" vs. full approval.

2. **Aligns with Claude Code conventions.** AskUserQuestion is Claude Code's native human-in-the-loop pattern, used extensively for approval workflows and permission decisions. It's designed for exactly this use case.

3. **Maintains context.** Unlike a separate `/approve` command, AskUserQuestion keeps the research brief, strategy findings, and all context visible in the same conversation. User decides while context is fresh.

4. **Structured output enables feedback.** When user selects "request-changes", the response becomes part of the conversation history and automatically informs the next iteration. Conversational approval loses this signal.

5. **Proven in LangChain, CrewAI.** Both frameworks use this pattern: structured approval points within conversational flows. LangChain uses `HumanInTheLoopMiddleware` with interrupt_on policies; CrewAI uses `@human_feedback` with emit outcomes. Claude Code's AskUserQuestion is the native equivalent.

#### Implementation Pattern

**Stage 3 (Strategy Brief Review) Flow:**

```
Step 1: /apply [paste JD] → Stages 1-2 run automatically
Step 2: Research brief synthesized, strategy recommendations generated
Step 3: Claude presents strategy brief with structure:
         - Positioning angle (killer differentiator)
         - 25 target keywords extracted
         - CV sections flagged for update
         - Recommended outreach approach
Step 4: AskUserQuestion tool invoked with three options:
         - "approved: proceed to CV generation"
         - "request-changes: [specific feedback]"
         - "skip: save as research only, don't apply"
Step 5: If "approved" → Proceed to Stage 4 (CV tailoring)
        If "request-changes" → Re-run strategy synthesis with feedback
        If "skip" → Save research-brief, exit pipeline
```

**Technical implementation in `/apply` command:**
1. After strategy brief generation, call AskUserQuestion with three outcome choices
2. Check the returned outcome value in conditional logic
3. Route to next stage (CV generation), revision loop, or exit based on outcome
4. Maintain full conversation context throughout — strategy brief remains visible above the question

#### Trade-offs

| Trade-off | AskUserQuestion | Conversational | Programmatic `/approve` |
|-----------|-----------------|-----------------|--------------------------|
| **Clarity** | Explicit ✓ | Ambiguous ✗ | Very explicit ✓✓ |
| **Context retention** | Full context ✓ | Full context ✓ | Requires reload ✗ |
| **Feedback integration** | Automatic ✓ | Manual ✓ | Manual ✓ |
| **Learning curve** | Claude Code native ✓ | None | Command knowledge ✗ |
| **Resume across sessions** | Yes, built-in ✓ | Yes, built-in ✓ | Yes, via state file ✓ |

**Why not conversational?** Pasting "looks good" invites interpretation. Does the user mean "this specific positioning is good" or "I'm ready to proceed"? Ambiguity causes re-work. AskUserQuestion removes the interpretation burden.

**Why not programmatic `/approve`?** Adds command overhead and breaks conversation flow. User must context-switch to a separate command. Only justified if you need to decouple approval from the research session (e.g., approval from a different team member in a larger organization). For Jack's solo use case, unnecessary complexity.

---

## Question 2: Parallel WebSearch Research Pattern

### Findings

#### Research Architecture: Three Independent Threads

The `/apply` command must execute 3 parallel WebSearch calls, each serving distinct signal purposes:

| Thread | Goal | Key Signals | Search Strategy |
|--------|------|------------|-----------------|
| **A: Company Deep-Dive** | Recent direction, funding, product strategy, culture | Funding/exit signals, recent news, product announcements, strategic hires | 4-6 specific queries: latest news, funding round, product direction, team composition, culture signals |
| **B: Role Intelligence** | Market comparable roles, comp data, skill patterns | Similar role titles across peers, comp ranges, team reporting structure, growth trajectory | 3-4 queries: "[company] hiring for similar role", role category benchmarks, team structure signals |
| **C: Network/People Signals** | Hiring manager background, shared context, mutual connections | Career trajectory, recent interests, LinkedIn profile signals, company loyalty patterns | Manual: LinkedIn hiring manager + 1-2 web searches for recent activity/interests |

#### Recommendation: **Structured Parallel Prompting with Synthesis Phase**

**Execute three independent WebSearch queries in parallel (true parallelism at the API level), then synthesize findings into unified research-brief.md.**

**Rationale:**

1. **Parallel execution is faster.** Research shows parallel execution can be 5x faster than sequential for I/O-bound tasks. Each query completes independent of the others — no blocking.

2. **Avoids single-thread hang risk.** WebSearch calls have historically hung in certain threading contexts when fired simultaneously. Solution: decompose into three separate, modular prompt blocks, each running independent WebSearch calls. Reduces risk of contention.

3. **Cleaner synthesis.** Separating research by purpose (company vs. role vs. people) makes synthesis easier. A single "research everything" prompt creates noisy output. Three focused prompts = three focused result sets = higher signal-to-noise.

4. **Leverages structured prompting best practice.** LLM research shows structured prompting (decomposed tasks, modular components, explicit intermediate representations) outperforms flat prompting. Three focused research prompts beat one mega-prompt.

5. **Easier to iterate and debug.** If company research is weak, you re-run Thread A without redoing Threads B and C. Modularity = faster iteration.

#### Implementation Pattern

**Stage 2 (Research Pipeline) Structure:**

```markdown
# Research Pipeline: Parallel Execution Pattern

## Thread A: Company Deep-Dive
Query set:
1. "[Company] latest news funding announcements 2026"
2. "[Company] product strategy direction AI/ML focus areas"
3. "[Company] recent executive hires C-suite changes"
4. "[Company] engineering team structure organization"

Goal: Identify strategic direction, recent changes, hiring momentum

## Thread B: Role Intelligence
Query set:
1. "[Peer company] [role title] job description comparable roles"
2. "[Role type] compensation ranges [industry/geography]"
3. "[Company] [team name] org structure reporting hierarchy"

Goal: Understand market context for this role, typical responsibilities, comp expectations

## Thread C: Network/People Signals (Manual + Web)
Manual:
- LinkedIn: Hiring manager profile (background, career path, interests, recent activity)
- LinkedIn: Team members (size, backgrounds, tenure signals)

Web search:
1. "[Hiring manager name] [company] news mentions"
2. "[Hiring manager name] recent speaking/publications"

Goal: Understand hiring manager's context, possible evaluation criteria, rapport hooks

## Synthesis Phase
Combine findings into structure:
- Company momentum & strategic positioning
- Role context & market expectations
- Hiring manager signals & team environment
```

**Technical implementation in `/apply` command:**

1. **Three parallel WebSearch invocations** (Claude fires all three simultaneously):
   - Call WebSearch with Thread A queries
   - Call WebSearch with Thread B queries
   - Call WebSearch with Thread C context (note: manual LinkedIn lookup is human responsibility, but web searches can run in parallel)

2. **Result aggregation** (after all three return):
   - Thread A results → "Company Intelligence" section of research-brief.md
   - Thread B results → "Role Intelligence" section
   - Thread C results → "People & Network Signals" section

3. **Synthesis prompt** (single unified prompt that references all three result sets):
   - Take aggregated findings
   - Identify key signals, gaps, risk factors
   - Generate "positioning angle" (killer differentiator) for this exact company + role + hiring manager
   - Extract 25 target keywords (union of JD keywords + company signals + role signals)
   - Recommend CV sections to highlight
   - Output complete strategy-brief.md

#### Search Query Design: Signal-to-Noise Optimization

**Best practices applied:**

1. **Specific company names, dates, concepts** — "latest news funding 2026" beats "company growth"
2. **Avoid marketing-speak queries** — "recent executive hires" gets signal; "company leadership" gets marketing pages
3. **Combine positive + critical signals** — "product strategy AI focus areas" + "[Company] product challenges 2025" gives balanced view
4. **Use role title + modifier** — "[Role] comparable roles market" focuses on comparable offerings, not generic definitions
5. **Compensation queries separate** — "[Role type] compensation ranges [geography]" isolates comp data from role definitions

**Example Query Sets (for a real role):**

**Thread A Company (Feedzai example):**
- "Feedzai latest funding news 2025 2026"
- "Feedzai AI agentic workflow product strategy"
- "Feedzai recent executive hires engineering leadership"
- "Feedzai product organization structure hiring"

**Thread B Role (Senior Product Lead example):**
- "Senior Product Lead product manager compensation ranges 2026"
- "Feedzai product team organization structure reporting"
- "AI product manager agentic systems comparable roles"
- "Feedzai growth metrics hiring momentum"

**Thread C People (example with fictional hiring manager):**
- LinkedIn: Hiring manager profile + recent activity
- "Hiring manager name recent speaking publications"
- "[Team name] Feedzai engineering culture"

#### Trade-offs

| Trade-off | Parallel Threads | Sequential | Single Mega-Prompt |
|-----------|-----------------|-----------|-------------------|
| **Speed** | Fast (5x faster) ✓✓ | Slow ✗ | Moderate ✓ |
| **Signal-to-noise** | High (focused queries) ✓✓ | High (focused queries) ✓✓ | Lower (diluted signals) ✗ |
| **Hang risk** | Lower (modular) ✓ | Very low | Higher (single large call) ✗ |
| **Synthesis clarity** | Clear (three buckets) ✓✓ | Clear ✓✓ | Noisy ✗ |
| **Iteration speed** | Fast (re-run one thread) ✓✓ | Slow (re-run all) ✗ | Slow (re-run all) ✗ |
| **Code complexity** | Moderate ✓ | Low | Low |

**Why not sequential?** Sequential WebSearch is slower, creates unnecessary waits. Parallel is strictly better for independent I/O tasks.

**Why not a single mega-prompt?** "Research this company and role" creates diluted output. The model optimizes for breadth, not depth. Three focused prompts create three deep signals that synthesize cleanly. This aligns with structured prompting research showing decomposition improves output quality.

#### Handling Parallel Hang Risk

**Known issue:** Parallel WebSearch calls in a single thread can hang in certain event loop contexts (GitHub issues confirm this).

**Mitigation:**

1. **Avoid ≥10 simultaneous searches** — Research shows 10+ parallel searches cause hangs. Three searches is safe.

2. **Decompose as independent prompt blocks** — Each thread fires its own WebSearch calls, not a single fire-all-at-once call. This reduces contention in the event loop.

3. **Fallback to sequential** — If hang occurs, the command can detect timeout and revert to sequential execution of the three threads. Include this as a known limitation in the command help.

4. **Add timeout and retry** — Set a 45-second timeout per thread. If exceeded, retry once. If still hanging, return cached/partial results with warning.

---

## Synthesis: Recommended /apply Architecture

**Stage 1 (JD Parse):** Sequential (quick, no research needed)

**Stage 2 (Research Pipeline):** Parallel three-thread execution
- Thread A: Company intelligence (4 WebSearch calls)
- Thread B: Role intelligence (3-4 WebSearch calls)
- Thread C: People/network (manual + 2 web searches)
- Wait for all three → aggregate results
- Run synthesis prompt with all results → generate research-brief.md

**Stage 3 (Strategy Gate):** AskUserQuestion tool
- Present strategy brief with structured findings
- Use AskUserQuestion with three outcomes: approved / request-changes / skip
- Route to next stage based on outcome

**Stage 4 (CV Tailoring):** Sequential (tailoring is iterative, not parallelizable)

**Stage 5 (Tracking & Outreach):** Sequential (data writes, optional outputs)

---

## Implementation Checklist

### Question 1: Strategy Gate
- [ ] Define AskUserQuestion structure in `/apply` command with three outcome options
- [ ] Map outcomes to conditional routing (approved → Stage 4, request-changes → revise strategy, skip → exit)
- [ ] Test with at least 2 real applications
- [ ] Document outcome handling in command help

### Question 2: Parallel Research
- [ ] Define three WebSearch query sets (Thread A, B, C)
- [ ] Implement parallel invocation in `/apply` command
- [ ] Build synthesis prompt that aggregates three result sets
- [ ] Generate research-brief.md with three-bucket structure
- [ ] Test with at least 2 real applications
- [ ] Add timeout handling and fallback to sequential if needed
- [ ] Document in command help

---

## Resources

### Question 1: Strategy Gate Mechanism

- [Claude Code Docs: How Claude Code Works](https://code.claude.com/docs/en/how-claude-code-works) — Session pause/resume, permission modes, Plan Mode
- [Handle Approvals and User Input - Claude API Docs](https://platform.claude.com/docs/en/agent-sdk/user-input) — AskUserQuestion tool documentation
- [Human-in-the-Loop - LangChain Docs](https://docs.langchain.com/oss/python/langchain/human-in-the-loop) — HumanInTheLoopMiddleware, interrupt patterns
- [Human Feedback in Flows - CrewAI Docs](https://docs.crewai.com/en/learn/human-feedback-in-flows) — @human_feedback decorator, emit outcomes pattern
- [GitHub: HumanInLoop Plugin](https://github.com/deepeshBodh/human-in-loop) — SPEC-first approval workflow for Claude Code

**Retrieval method:** WebSearch, 2026-03-13

### Question 2: Parallel WebSearch Research Pattern

- [Parallel-Oriented Prompting](https://www.emergentmind.com/topics/parallel-oriented-prompting) — Decomposing tasks into parallel subproblems
- [Structured Prompting Approaches](https://www.emergentmind.com/topics/structured-prompting) — Modular prompt components and explicit intermediate representations
- [Concurrent vs. Parallel Execution in LLM API Calls](https://medium.com/@neeldevenshah/concurrent-vs-parallel-execution-in-llm-api-calls-from-an-ai-engineers-perspective-5842e50974d4) — Concurrency patterns for I/O-bound LLM calls
- [How to Research a Company for a Job Interview](https://www.purdueglobal.edu/blog/careers/research-company-job-interview/) — Company research best practices
- [Interview Intelligence: Recruiters and Hiring Managers](https://www.metaview.ai/resources/blog/how-recruiters-use-interview-intelligence-to-partner-with-hiring-managers) — Hiring manager signal extraction

**Retrieval method:** WebSearch, 2026-03-13

---

**Document Status:** Complete | **Next Step:** Implement in `/apply` command build session
