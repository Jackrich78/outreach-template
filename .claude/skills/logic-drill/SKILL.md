---
name: logic-drill
description: Interactive logic puzzle drilling for interview prep — geometric/probability gotchas, Fermi estimation, and product-sense cases. Use when the user invokes /logic-drill, asks to practice logic questions, prepare for a screen with case/brainteaser components, or says things like "drill me on logic", "give me a Fermi", "throw me a brainteaser". Pulls from puzzle-bank.md, poses one question at a time, critiques the framework not just the answer, and tracks which traps the user falls into across the session.
---

# Logic Drill Skill

Interview prep drill loop for logic puzzles. the user practices out loud (or by typing), the skill critiques his **framework** — not just whether he landed the right number.

**Why this exists:** the user lost a PrepLeague interview years ago to a dartboard probability question because he treated it like a product clarification exercise (5 questions about throwing skill, distance, stance) instead of a Fermi/geometry exercise (state assumptions, do the math). PrepLeague phone screen is on Monday 2026-04-27 and may include similar.

## The Meta-Rule (read every session)

> **Logic puzzle:** state 1 assumption, proceed to math.
> **Product case:** clarify the user, then frame metric/tradeoff.
> **Don't confuse the two.** One clarifying question is fine. Five signals stalling.

## Three Question Families

| Family | Tests | Example | Trap |
|---|---|---|---|
| **Geometric / probability** | Trust math over intuition | Dartboard: P(hit inner 50% by radius)? | Area scales r², not r → answer is 25%, not 50% |
| **Fermi estimation** | Decompose, justify ranges | Piano tuners in Chicago | Skipping decomposition, guessing a number |
| **Product-sense case** | Reason about users + tradeoffs | Measure success of feature X | Jumping to metrics without naming user/job |

Full bank: `puzzle-bank.md` (in this skill folder).

## Workflow

### Step 1: Pick mode

Ask the user:
```
Drill mode? Options:
- random — I pick one across all families
- geometric / fermi / product — pick a family
- weakness — pick from families he's missed this session
```

Default to **random** if no answer in 5 seconds of context.

### Step 2: Pose one question

- Read `puzzle-bank.md`, pick one the user hasn't seen this session.
- Pose **only the question**. Do not reveal family, trap, or hints.
- Example: "Imagine I throw a dart. What's the probability I hit the inner 50% of the dartboard, by radius?"

### Step 3: Listen / read his answer

Wait for the user to respond. He may:
- State assumptions and reason aloud (good)
- Ask clarifying questions (note count — flag if >1 for logic puzzles)
- Jump to a number (note — usually wrong for gotchas)

### Step 4: Critique the framework

Score on three axes (1-5 each, brief):

1. **Assumption discipline** — did he state assumptions before computing?
2. **Method** — was the approach sound (right family identified, right decomposition)?
3. **Answer** — did he land in the right ballpark / exact for math?

Then:
- Reveal the trap (if any) and the worked solution.
- One sentence on what to fix.
- Track in session: which family, did he hit the trap, framework score.

### Step 5: Loop

Ask "another?" Default yes unless the user signals stop.

After 5 questions or on stop: produce a **session summary**:
- Questions asked, families covered
- Pattern: where the user consistently does well / fails
- One concrete drill recommendation

## Guardrails

- **One puzzle at a time.** Never list multiple.
- **Don't telegraph the trap.** No "be careful, this one's tricky."
- **Critique framework first, answer second.** A right answer with no stated assumptions is a near-miss.
- **Don't add new puzzles to the bank mid-session** — log them at the end if the user wants.
- **Match drill intensity to time-of-day signals.** If the user says "quick one" → 1 question. If "drill me hard" → 5+.

## Adding to the Bank

When the user encounters a new question in a real interview:
1. After session, ask: "Add the [topic] question to the bank?"
2. If yes, append to `puzzle-bank.md` with: question, family, trap, worked solution, source.

## See Also

- `puzzle-bank.md` — the question bank
- `data/qa-bank.json` — narrative/STAR Q&A bank (different beast — don't merge)
