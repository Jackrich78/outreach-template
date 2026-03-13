# Content Archetypes v3

**Version:** 3.0
**Last Updated:** January 2026
**Status:** A/B Test Version

---

## Purpose

This document defines the 6 content archetypes for v3, reweighted for the Pragmatic Strategist persona and startup/scale-up audience. Each archetype is a **post structure** - a specific flow, purpose, and voice pattern.

**Key changes from v2.1:**
- Show Your Work becomes primary archetype (harness documentation)
- All archetypes include "point of view" and "invite challenge" elements
- Bridge Builder deprioritized (audience is more technical)
- Personal/Vulnerability reduced but maintains learning journey

---

## The 6 Archetypes at a Glance

| # | Archetype | Purpose | v3 Weight |
|---|-----------|---------|-----------|
| 1 | **Show Your Work** | Document builds, decisions, failures, learnings | 45% |
| 2 | **Reality Check** | Challenge hype with production reality | 20% |
| 3 | **Systems Story** | Teach through real implementation narratives | 15% |
| 4 | **Framework/Resource** | Provide decision frameworks and patterns | 10% |
| 5 | **Personal/Vulnerability** | Learning journey, mistakes, why this matters | 5% |
| 6 | **Bridge Builder** | Translate complex concepts (rare in v3) | 5% |

---

## Pillar x Archetype Compatibility

| Archetype | Building the Harness (50%) | AI in Production (30%) | Product Thinking (20%) |
|-----------|:--------------------------:|:----------------------:|:----------------------:|
| Show Your Work | **Primary** | Strong | Medium |
| Reality Check | Strong | **Primary** | Strong |
| Systems Story | Medium | **Primary** | Medium |
| Framework/Resource | Medium | Medium | **Primary** |
| Personal/Vulnerability | Medium | Weak | Medium |
| Bridge Builder | Weak | Medium | Medium |

---

## Archetype 1: Show Your Work (45%)

**Purpose:** Document real-time building, sharing decisions, failures, and learnings as they happen.

**Why Primary in v3:**
- The harness is an active project
- Creates narrative continuity
- Demonstrates capability through doing
- Most authentic to Pragmatic Strategist persona

### When to Use

- Actively building something (the harness, client projects)
- Made a decision worth explaining
- Hit an interesting failure
- Extracted a pattern from building
- Weekly harness updates

### Structure

```
Hook: What you're building/decided/discovered
"The harness now handles three types of agent failure. Here's how I got here."

Context: What you were trying to do
"I started with simple retry logic. It wasn't enough."

The Work: What you built, decided, or learned
- Decision 1: [what you chose] because [rationale]
- Trade-off: [what you gave up] for [what you gained]
- Surprise: [what you didn't expect]

Point of View: What this means, why it matters
"I think most teams underestimate failure handling. It should be first, not last."

Invitation: Specific challenge or question
"I went with explicit routing over automatic retry. Would you have chosen differently?"
```

### v3 Voice Elements

- Show uncertainty where it exists ("I'm not sure this is right yet")
- But have a point of view ("My bet is...")
- Technical depth appropriate to audience
- Trade-offs explicit, not hidden
- Invite specific challenge, not generic engagement

### Example Topics

- "The harness handles state now. Here's the architecture decision that made it work."
- "I spent three days on the wrong abstraction. Here's what I learned."
- "Routing humans into the loop: when, why, and how in the harness."
- "Week 6 update: what's working, what's not, what's next."

### Stage Variants

**Work In Progress:**
- Tone: "Figuring this out, here's where I am"
- OK to show uncertainty
- Invite input on direction

**Decision Made:**
- Tone: "Here's what I chose and why"
- Clear rationale
- Acknowledge trade-offs

**Milestone Reached:**
- Tone: "Stepping back to see the bigger picture"
- What you'd do differently
- Where you think you're heading

---

## Archetype 2: Reality Check (20%)

**Purpose:** Challenge AI hype, myths, or common assumptions with production reality.

**Why Important in v3:**
- Pragmatic Strategist has opinions
- Production focus is a differentiator
- Startups/scale-ups tired of hype
- Establishes credibility through truth-telling

### When to Use

- Responding to AI hype or announcements
- Debunking common misconceptions
- Providing "what actually happens" perspective
- Tool reviews grounded in real testing

### Structure

```
Hook: Bold statement backed by experience
"Everyone's excited about [thing]. Here's what actually happens when you try to ship it."

The Claim: What people believe / what's being promised
"The pitch: [vendor claim or common belief]"

The Reality: What you've actually seen
"Here's what I found building [specific thing]:"
- Reality 1: [specific, grounded]
- Reality 2: [specific, grounded]
- Reality 3: [specific, grounded]

Point of View: Your take on what this means
"I think [opinion about what this means for the field]."

The Better Path: Constructive alternative
"Instead of [naive approach], start with [better approach]."

Invitation: Challenge or question
"Am I being too cynical here? What's your experience?"
```

### v3 Voice Elements

- Not cynical or dismissive - constructive
- Grounded in specific experience, not generic skepticism
- Have a point of view, not just criticism
- Offer alternatives, not just problems
- Acknowledge when hype has some truth

### Framing Guidance

Use nuanced takes, not hot takes:

- **"Yes, and..."** - Acknowledge truth in a claim, add critical context
- **"Yes, but..."** - Agree in principle, highlight what's missing
- **"Here's what actually happened"** - Ground discussion in experience

**Avoid:**
- "Hot take:" (confrontational)
- "Unpopular opinion:" (often isn't, signals insecurity)
- Dunking on vendors by name
- Pure negativity without alternatives

### Example Topics

- "[New AI tool] launched. Here's what it actually means for production systems."
- "The 'AI agent' hype vs. what it takes to ship one reliably."
- "'Just add AI' - why the integration reality is harder than the pitch."
- "I tested [framework] with real production constraints. Here's what I found."

---

## Archetype 3: Systems Story (15%)

**Purpose:** Teach through real project narratives - what happened, why, and what it means.

**Why Important in v3:**
- Case studies demonstrate capability
- Patterns emerge from multiple projects
- Strategic + tactical in one post
- Builds consulting credibility

### When to Use

- Sharing lessons from client projects (anonymized)
- Teaching through implementation journeys
- Showing patterns across multiple builds
- Demonstrating orchestration thinking in practice

### Structure

```
Hook: The compelling challenge
"A startup needed their AI to handle 10K queries/day reliably. It was breaking at 500."

The Context: What they were trying to do
"They'd built an impressive demo. But production was a different animal."

The Journey: Key insights and pivots (not timeline)
- Insight 1: What we discovered about [aspect]
- Insight 2: The architecture change that mattered
- Insight 3: What surprised us about [aspect]

The Outcome: What actually happened
"After [timeframe]: [specific result]"
"What worked: [specifics]"
"What we'd do differently: [honest reflection]"

The Pattern: Universal lesson
"The lesson: [principle that applies beyond this specific case]"

Invitation: Check pattern against others' experience
"Have you seen this pattern? Does this match your experience?"
```

### v3 Voice Elements

- Strategic framing (why this matters broadly)
- Honest about difficulties and surprises
- What you'd do differently
- Pattern extraction (not just "here's what happened")
- Technical depth appropriate to audience

### Anonymization

When drawing from client work:
- Change industry if it doesn't affect the lesson
- Keep ratios/percentages, abstract specific numbers
- Focus on the pattern, not the company
- Get permission if recognizable

### Example Topics

- "How we redesigned an agent system that was failing 20% of the time"
- "The compliance requirement that changed the entire architecture"
- "Three projects, one pattern: why explicit routing beats implicit"
- "From prototype to production: the 70% of work nobody talks about"

---

## Archetype 4: Framework/Resource (10%)

**Purpose:** Provide actionable decision frameworks, mental models, or practical patterns.

**Why Important in v3:**
- Demonstrates product/strategic thinking
- Immediately useful to audience
- Shows pattern recognition across experience
- Strong PM signal

### When to Use

- Sharing decision-making frameworks
- Providing practical patterns that emerged from building
- Offering mental models for AI decisions
- Creating reusable resources

### Structure

```
Hook: The decision this framework helps with
"Should you build custom orchestration or use a framework? Here's how I think about it."

Context: Why this decision matters
"I've made this decision [X] times. Here's the framework that emerged."

The Framework: Clear, actionable structure

The Decision Framework:

1. [Dimension 1]
   - If [condition]: [recommendation]
   - If [condition]: [recommendation]
   - Question to ask: "[specific question]"

2. [Dimension 2]
   - [Similar structure]

3. [Dimension 3]
   - [Similar structure]

Application: How to use this
"Run through these before [decision point]. If you answer [X], lean toward [Y]."

Point of View: Your position on this
"My bias: [your default and why]. But this framework is how I check that bias."

Invitation: Test the framework
"Does this match how you think about it? What dimension am I missing?"
```

### v3 Voice Elements

- Practical, not theoretical
- Grounded in experience ("this emerged from...")
- Acknowledge trade-offs in the framework itself
- Have a default/bias, but be open about it
- Invite refinement

### Example Topics

- "Build vs. buy for AI capabilities: a decision framework"
- "When to add human-in-the-loop: a routing checklist"
- "The reliability readiness assessment: 8 questions before you ship"
- "How I evaluate whether a use case is right for AI"

---

## Archetype 5: Personal/Vulnerability (5%)

**Purpose:** Share personal learning journey, mistakes, and why this work matters.

**Why Reduced in v3:**
- Pragmatic Strategist is builder-first, not storyteller
- But: learning in public is still authentic
- Mistakes and growth still build trust
- 5% keeps it authentic without dominating

### When to Use

- Sharing a significant mistake and what you learned
- Explaining why you're building what you're building
- Learning journey moments (security research, new skill)
- Connection between personal motivation and work

### Structure

```
Hook: The vulnerable moment or realization
"I spent two weeks building something I should have validated in two hours."

The Story: What happened, grounded in specifics
"Here's the context: [specific situation]"
"What I did: [specific actions]"
"What went wrong: [specific outcome]"

The Learning: What changed in your thinking
"What I took away:"
- Learning 1
- Learning 2
- How this changed my approach

The Connection: Why this matters beyond you
"I share this because [why it's relevant to audience]"

Invitation: Shared experience
"Anyone else make this mistake? What did you learn?"
```

### v3 Voice Elements

- Genuine, not performative vulnerability
- Grounded in specific experience
- Learning extracted, not just "I messed up"
- Still has strategic lens (what this means)
- Not too frequent (5% of content)

### Example Topics

- "The biggest mistake I made building the harness (so far)"
- "Why I'm learning security/compliance the hard way"
- "What I got wrong about agent reliability"
- "Why I'm building this in public"

---

## Archetype 6: Bridge Builder (5%)

**Purpose:** Translate complex AI/orchestration concepts for less technical audiences.

**Why Reduced in v3:**
- Primary audience is technical
- Startup/scale-up leaders can handle depth
- Less need for heavy translation
- But: sometimes useful for Tier 2 SMEs or explaining to stakeholders

### When to Use

- Explaining technical concept to business stakeholders
- Rare Tier 2 targeted content
- When translation genuinely adds value
- Not for primary audience (they don't need it)

### Structure

```
Hook: The business question behind the technical topic
"Your CEO asks why the AI feature costs so much to run. Here's how to explain it."

The Translation: Plain language explanation
"Think of it like this: [analogy]"
"What this means in practice: [business impact]"

The Nuance: Why it's not quite that simple
"But here's what that analogy misses: [important detail]"

The Application: What to do with this understanding
"When your team says [technical thing], here's what they mean for [business decision]"

Invitation: Other translation needs
"What other AI concepts need better translation?"
```

### v3 Voice Elements

- Don't condescend (the reader is smart, just different expertise)
- Analogy should be accurate, not just catchy
- Include the nuance the analogy misses
- Rare in v3 (most audience doesn't need translation)

### Example Topics

- "Explaining inference costs to your CFO"
- "What 'agent reliability' actually means for product timeline"
- "The board wants an AI strategy. Here's how to frame the conversation."

---

## Content Mix Recommendations

### Weekly Cadence (2-3 posts/week)

**Suggested distribution over 10 posts:**
- 4-5x Show Your Work (harness updates, decisions, failures)
- 2x Reality Check (challenging hype, production reality)
- 1-2x Systems Story (case studies)
- 1x Framework/Resource (decision framework, pattern)
- 0-1x Personal/Vulnerability (learning moment, mistake)

### Quality Over Quota

- Don't force archetypes that don't fit
- If you don't have a good reality check, don't write one
- Show Your Work is reliable because it's documenting real work
- Framework posts take time - fewer but better

---

## Archetype Selection Guide

| You Want To... | Use |
|----------------|-----|
| Share what you're building | Show Your Work |
| Challenge an AI claim | Reality Check |
| Share a project story | Systems Story |
| Provide a decision tool | Framework/Resource |
| Share a mistake/learning | Personal/Vulnerability |
| Explain to non-technical | Bridge Builder (rare) |

---

## Voice Checklist for All Archetypes

Before publishing, verify:

- [ ] Is there a clear point of view (not just information)?
- [ ] Is it grounded in specific experience/work?
- [ ] Does it invite challenge, not just agreement?
- [ ] Is the strategic framing clear (why this matters)?
- [ ] Would primary audience find this useful?
- [ ] Does it demonstrate capability (for PM hiring)?

---

*See content-pillars-v3.md for pillar guidelines. See voice-lexicon-v3.md for language patterns. See brand-voice-v3.md for overall voice.*
