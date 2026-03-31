# Recruitment Panel — Claude Code Build Brief

**Project:** Outreach Project — Reusable Recruitment Panel  
**Purpose:** Parallel multi-persona critique engine for STAR stories, cold outreach, cover letters, and interview prep  
**Owner:** Jack / Sherpas Durden Outreach Project

---

## 1. What We're Building

A reusable recruitment panel skill + subagent team that can be invoked from multiple slash commands across the outreach project. The panel provides structured, multi-perspective critique on any recruitment artifact (STAR stories, cover letters, cold outreach, phone screen prep) calibrated to the specific job description, industry, company type, and seniority level.

Key design principles:
- **Reusable panel** — same 5 personas, invoked by different slash commands depending on the workflow stage
- **Context-parameterised** — panel behaviour adapts based on JD, sector, company stage, seniority target
- **Parallel-first** — personas run independently for uncontaminated perspectives; synthesis pass follows
- **FAANG/McKinsey quality bar** — critique standard is elite-level hiring, not baseline acceptable
- **Jack's voice layer** — for outreach modes, brand voice applies as a secondary check; not primary for STAR

---

## 2. Architecture Overview

```
~/.claude/
  agents/
    recruiter.md              ← persona subagents (user scope = reusable across projects)
    hiring-manager.md
    sme.md
    career-coach.md
    devil-advocate.md
  commands/
    star-review.md            ← slash commands (invoke panel with mode-specific config)
    prepare.md                ← existing phone screen prep command
    outreach-review.md        ← future: cold outreach critique mode

/outreach-project/
  .claude/
    skills/
      recruitment-panel/
        SKILL.md              ← orchestration spec: how to fan out, inject context, synthesise
        rubrics/
          star-review.md      ← quality criteria for STAR mode
          cold-outreach.md    ← quality criteria for outreach mode
          cover-letter.md     ← quality criteria for cover letter mode
          technical-narrative.md  ← criteria for technically-heavy role stories
    CLAUDE.md                 ← project-wide context: Jack's background, brand voice, JD format
```

**Key architecture decision:** Personas live at **user scope** (`~/.claude/agents/`) so they are available to `prepare`, `star-review`, `outreach-review`, and any future slash commands without duplication. The SKILL.md orchestrates them; the slash commands are entry points.

**On subagents vs skills:** Use `.claude/agents/` definitions for the personas (persistent identity, auto-invokable). Use `SKILL.md` as the orchestration wrapper read by slash commands. The slash command reads the SKILL.md, injects context, and fans out Task invocations to each persona in parallel. Results return to orchestrator, synthesis pass runs last.

---

## 3. The Panel — 5 Personas

### 3.1 Recruiter
**Lens:** First-pass screen. ATS keyword fit, pattern matching to JD, 6-second skim test.  
**Evaluates:**
- Does the headline/opening hook pass the skim test?
- Are role-relevant keywords present and natural (not stuffed)?
- Does the seniority signal match the target level?
- What would cause an auto-reject at this stage?

**FAANG note:** At top-tier companies, initial screens look for signal density — not just presence of keywords but whether they appear in high-credibility positions (as actions, with metrics, not buried in context).

---

### 3.2 Hiring Manager
**Lens:** Would I trust this person to own this problem?  
**Evaluates:**
- Is the impact claim credible and commercially framed? (Not just "we hit target" — what did it protect/unlock/enable?)
- Is personal ownership unambiguous? ("I decided" vs "the team decided")
- Does this story demonstrate the specific competency the role requires?
- Grit, ambiguity tolerance, stakeholder influence — does it surface naturally?

**McKinsey PEI note:** At this level, a single story is probed for 10–20 minutes. The story must hold up under "tell me more about that decision", "what were you specifically thinking?", "what would you do differently?" — the HM persona should probe like this.

---

### 3.3 Subject Matter Expert (SME)
**Lens:** Do the technical/functional claims hold up? Are they specific enough to be credible?  
**Evaluates:**
- Are tool/methodology/system names precise and correct?
- Does the level of technical detail match the seniority claimed?
- For data/analytics roles: are statistical or analytical claims rigorous? Is the methodology named?
- For PM roles: is product thinking demonstrated (user insight → decision → outcome) or just project management?
- Would a practitioner in this field nod or wince?

**Context-dependent:** SME persona receives sector + role type and adjusts its frame accordingly (e.g., B2B SaaS PM vs data engineering vs AI/ML adjacent role).

---

### 3.4 Career Coach
**Lens:** Story craft, narrative quality, STAR/SOAR structure, delivery for verbal delivery.  
**Evaluates:**
- Proportionality: Situation (10–15%) → Task/Obstacle (10%) → Action (50%) → Result (25–30%)
- SOAR upgrade opportunity: Would reframing around the *obstacle* rather than the task add gravity? (Especially important for senior/technical roles)
- Is "I" vs "we" consistent and clear?
- Is the result two-layered? (Immediate metric + business consequence)
- Does it sound rehearsed or natural? Would it survive follow-up probing?
- Does it sound like Jack, not a template?

**SOAR context:** SOAR (Situation, Obstacle, Action, Result) surfaces better for senior roles because it foregrounds the problem complexity. The coach should flag when this reframe would strengthen the story.

---

### 3.5 Devil's Advocate
**Lens:** Skeptic. Stress-tests every claim.  
**Evaluates:**
- What follow-up questions does this story invite that we can't answer well?
- What's vague, hedged, or unprovable?
- What alternative interpretation of this story makes Jack look less capable?
- Where is credit being implicitly claimed that isn't clearly earned?
- What red flags might this accidentally signal (e.g., too much context = scattered focus; too little action = passive candidate)?

---

## 4. Evaluation Rubrics

### 4.1 Universal Rubric (all modes)

| Criterion | What good looks like | Common failure |
|---|---|---|
| **Specificity** | Named tools, systems, companies, precise numbers | "a major platform", "significant improvement" |
| **Personal agency** | "I decided / I proposed / I built" | "we" throughout, unclear individual contribution |
| **Quantification** | Numbers with business context | Metrics without meaning ("20% improvement" — of what?) |
| **Two-layer results** | Immediate metric + what it unlocked commercially | Single-layer: "we hit the target" |
| **Relevance match** | Story demonstrates the exact competency the role is testing | Strong story, wrong competency |
| **Seniority signal** | Scope, ambiguity, stakeholder complexity matches target level | Under-claiming or over-claiming |

---

### 4.2 STAR/SOAR Rubric (star-review mode)

**Proportionality test:**
```
Situation:   10–15% (2–3 sentences max, no backstory)
Task/Obstacle: 10%  (what was specifically at stake or blocking)
Action:      50%    (your decisions, your reasoning, named steps — this is the interview)
Result:      25–30% (layer 1: metric / layer 2: business consequence + what it unlocked)
```

**Verbal delivery check (2–3 minute target):**
- Can it be told in under 3 minutes without losing substance?
- Does it survive follow-up probing? (Test: "Tell me more about that specific decision")
- Does it feel like a conversation or a recital?

**SOAR trigger conditions** (coach persona flags these):
- Target role is senior IC, director, or above
- Story involves navigating organisational resistance, resource constraints, or ambiguity
- The "task" is actually an inherited situation — the real story is how the obstacle was overcome
- Technically heavy context where the complexity itself signals capability

**Technical narrative check** (for data/AI/analytics-heavy roles):
- Is the problem framing analytical? (What did the data show? What hypothesis were you testing?)
- Is the methodology named and appropriate? (Not just "I used ML" — what type, why, what tradeoffs?)
- Is the result expressed in terms the business cared about, not just the model metric?
- Does the story show technical judgement, not just technical execution?

---

### 4.3 Cold Outreach Rubric (outreach-review mode)
- Hook: Does line 1 earn line 2? Is it specific to *this* person/company?
- Credibility: Is the claim-to-proof ratio balanced? (No unanchored assertions)
- Ask: Is the CTA low-friction and specific?
- Voice: Does it sound like Jack, not a template?
- Length: Is it short enough to be read on mobile?

---

### 4.4 Technical Role Narrative Rubric
Additional criteria layered on top of STAR rubric for data/ML/analytics/engineering-adjacent roles:

- **Problem framing:** Is the business problem stated before the technical solution?
- **Method rationale:** Is "why this approach" explained, not just "what we did"?
- **Trade-off awareness:** Does the story show technical judgement (chose X over Y because...)?
- **Failure mode awareness:** Does it acknowledge constraints or what didn't work?
- **Accessibility:** Can a non-technical hiring manager follow the narrative?
- **Technical credibility:** Would a practitioner find the claim plausible and precise?

---

## 5. Orchestration Spec (SKILL.md structure)

The SKILL.md should instruct the orchestrating agent to:

1. **Parse context injection** from the slash command call:
   ```
   - artifact: <the text to review>
   - mode: star-review | cold-outreach | cover-letter
   - role_type: PM | data | engineering | consulting | AI/ML adjacent
   - seniority: IC | senior-IC | manager | director | VP
   - sector: B2B SaaS | enterprise | startup | consulting | finance | other
   - company_stage: seed | growth | public | enterprise
   - jd: <job description text, optional but strongly preferred>
   - brand_voice: apply | skip (default skip for star-review)
   ```

2. **Fan out in parallel** — invoke all 5 persona subagents simultaneously via Task tool, each receiving:
   - The artifact
   - Their persona system prompt
   - The context injection above
   - The relevant rubric file content
   - Explicit instruction: evaluate independently, do not consider what other personas might say

3. **Collect structured output** from each persona:
   ```
   ## [Persona Name]
   **Overall verdict:** Pass / Conditional / Revise
   **Top 3 issues:** (specific, actionable)
   **What works:** (specific, not generic praise)
   **Priority fix:** (one concrete rewrite suggestion)
   ```

4. **Synthesis pass** — orchestrator reads all 5 outputs and produces:
   ```
   ## Panel Summary
   **Consensus issues:** (appear in 2+ reviews)
   **Conflicting views:** (where personas disagree — flag for Jack to decide)
   **Priority action list:** (ranked, max 5 items)
   **SOAR upgrade:** (yes/no + brief rationale if yes)
   **Estimated strength:** Weak / Developing / Strong / Elite
   ```

---

## 6. Slash Command Entry Points

### `/star-review` (build first)
Invokes panel in STAR/SOAR critique mode.

```markdown
---
description: Run recruitment panel critique on a STAR story
allowed-tools: Task, Read
---

Read the SKILL.md at .claude/skills/recruitment-panel/SKILL.md.

Then ask for:
1. The STAR story text (paste or file path)
2. Target role and seniority level
3. Company/sector context
4. Job description (optional but recommended)

Then run the full panel per the SKILL.md orchestration spec.
```

### `/prepare` (existing — extend, don't replace)
Jack already has this. Extend it post-build to optionally invoke the HM and SME personas for question anticipation and probing. The Devil's Advocate persona is particularly valuable here — use it to surface follow-up questions the story invites.

### Future: `/outreach-review`
Same panel, outreach-review rubric. Brand voice applies. Recruiter + Devil's Advocate are the primary lenses.

---

## 7. Build Sequence

Build in this order to avoid rework:

**Step 1 — Rubrics (ground truth first)**
Build `rubrics/star-review.md` and `rubrics/technical-narrative.md`. These are the standard the personas evaluate against. Without these, personas give generic feedback.

**Step 2 — Persona prompts (one at a time)**
Build each `.claude/agents/` file in this order (most to least critical for STAR mode):
1. `career-coach.md` — most nuanced, tests the rubric logic
2. `hiring-manager.md` — core credibility lens
3. `devil-advocate.md` — stress-test lens
4. `recruiter.md` — more mechanical, easier to calibrate
5. `sme.md` — requires sector parameterisation, build last

**Step 3 — SKILL.md orchestration spec**
Write the orchestration wrapper once you know what the agents output.

**Step 4 — `/star-review` slash command**
Wire it all together and test with one real STAR story.

**Step 5 — Calibration**
Run 2–3 of Jack's real STAR stories through the panel. Adjust persona prompts based on where feedback is too generic, too harsh, or missing the point.

**Step 6 — Extend to `/prepare`**
Hook HM + SME + Devil's Advocate into the existing phone screen prep command for probing questions.

---

## 8. Quality Bar Reference

The panel should evaluate against elite hiring standards, not average ones. Key references to encode:

- **FAANG behavioural bar:** Impact must be quantified with business context. "I" ownership must be clear. Technical claims must be precise enough to withstand expert follow-up.
- **McKinsey PEI standard:** A story must survive 10–20 minutes of deep probing on a single experience. Every claim should be defensible. Grit, influence, and personal impact must be surfaced, not implied.
- **SOAR over STAR for senior roles:** Foregrounding the obstacle (not just the task) signals the complexity of what was navigated.
- **Two-layer results:** Immediate metric + what it commercially unlocked. The second layer is what separates a competent answer from a memorable one.
- **Specificity as credibility:** Vague claims ("I improved the process") are automatically discounted. Named systems, tools, stakeholders (where appropriate), and precise numbers signal real experience.

---

## 9. Open Questions for Claude Code Session

Resolve these before or during build:

1. **Persona scope:** User scope (`~/.claude/agents/`) for reusability across outreach project and future projects, or project scope? Recommendation: user scope.
2. **JD injection format:** How is the JD passed? As `$ARGUMENTS` in the slash command, or interactively prompted? Recommendation: interactive prompt for flexibility.
3. **Rubric injection method:** Inline in persona system prompts, or loaded via Read tool at runtime? Recommendation: Read at runtime (keeps prompts leaner, rubrics independently updatable).
4. **Brand voice file location:** Where does Jack's voice lexicon live currently? The Coach persona should read it for outreach mode.
5. **SOAR vs STAR output:** Should the panel always suggest the SOAR reframe if applicable, or only when explicitly requested? Recommendation: always flag, let Jack decide.

---

## 10. Context for Claude Code Agent

When you start this session, Claude Code should:

1. Read this brief fully before doing anything
2. Check the existing outreach project structure to understand what's already built (CLAUDE.md, existing slash commands, existing story files)
3. Ask Jack to confirm the build sequence and any open questions above before creating files
4. Build rubrics first — propose draft content before writing to disk
5. For each persona, propose the system prompt for review before saving
6. Test with a real artifact before marking the skill complete

The output of this build is a reusable, calibrated panel that Jack can invoke for any job application, STAR story review, or interview prep session — adapting automatically to the role, sector, and seniority level — without re-explaining context each time.
