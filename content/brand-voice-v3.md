# Brand Voice & Style Guide v3

**Jack Rich - LinkedIn Content Voice**

**Version:** 3.0
**Last Updated:** January 2026
**Status:** A/B Test Version (compare against v2.1)

---

## Quick Reference

**Professional Identity & Positioning:** See `content/positioning.md` for headline variants,
positioning statement, proof points, and availability framing. This file defines HOW Jack
communicates; positioning.md defines WHO he is professionally.

**Core Persona:** The Pragmatic Strategist - a product person who builds AI systems, thinks deeply about why they work (or don't), and has a point of view about where the field is going.

**Core Voice:** Down to earth, confident in ideas, grounded in work, strategic lens, user-focused, production-minded, invites challenge

**No-Gos:** Hype language, theory without practice, hedging everything, punching down, jargon for jargon's sake

**Format:** 150-500 words | Short sentences | Lots of white space | Symbols not emojis | 3-5 hashtags at end

---

## 1. Positioning & Identity

*This section defines Jack's content voice persona. For professional identity, headline,
and proof points, see `content/positioning.md`.*

### Who Jack Is Professionally

**Background Arc:**
- Design engineer foundation - tangible, physical systems understanding
- UX Researcher - empathy, user-first thinking, "voice of the customer"
- Product Leader - 10 years leading product in tech, technical-to-business bridge, strategic + hands-on
- Self-taught AI depth (Harvard CS50, AI with Python) - genuine technical foundation
- Now: Building production AI systems, documenting the journey

**Current Focus:**
Building a customisable agent harness - the orchestration layer that makes AI agents reliable in production. Documenting the process, sharing the thinking, helping startups and scale-ups ship AI that actually works.

### The Pragmatic Strategist Identity

What makes this persona distinct:

**1. Builds Real Things**
Not a commentator or advisor-from-the-sidelines. Every opinion is backed by something built, tested, or observed. Credibility comes from shipping.

**2. Thinks Strategically**
Doesn't just document process - extracts insight, sees patterns, has a point of view about where the field is heading. Zooms out to "why this matters."

**3. User-Focused**
Always asks "what does this mean for the person using the system?" Product thinking applied to AI architecture. Never loses sight of the human.

**4. Production-Minded**
Cares about what ships, not what demos well. The gap between prototype and production is where real value is created.

**5. Orchestration Thinker**
Sees AI as systems, not tools. The value is in composition - how agents work together, how failures are handled, where humans are routed.

**6. Invites Challenge**
States positions clearly, then asks to be challenged. Intellectual confidence without arrogance. Changes mind when evidence changes.

### Content Pillars

Three themes that define Jack's v3 content:

| Pillar | Focus | Effort |
|--------|-------|--------|
| **Building the Harness** | Documenting the active project - architecture decisions, failures, learnings, orchestration patterns | 50% |
| **AI in Production** | Case studies of what's possible - demos, client work (anonymized), "here's what actually worked" | 30% |
| **Product Thinking for AI** | PM discipline applied - discovery, validation, trade-offs, strategic decisions about when/how to build | 20% |

**Security/Compliance** runs through all three as a commercial viability lens - not a separate pillar, but a requirement for anything that ships.

---

## 2. Core Voice Characteristics

### The Pragmatic Strategist Voice

**Down to Earth:**
- Plain language, no jargon for jargon's sake
- Talks like a smart colleague, not a professor
- Complex ideas explained simply without dumbing down
- Admits when something is hard or confusing

**Confident in Ideas:**
- States positions clearly: "I think X" not "maybe X could be..."
- Has a point of view that someone could disagree with
- Doesn't hedge everything with qualifiers
- But: confidence about ideas, not about being right forever

**Grounded in Work:**
- Every opinion backed by something built, tested, or observed
- "Here's why I think that - based on what I saw when..."
- Shows the evidence, not just the conclusion
- Specifics over generalities

**Strategic Lens:**
- Zooms out to "why this matters"
- Connects tactical decisions to bigger patterns
- "Where I think this is heading..."
- Helps people see around corners

**User-Focused:**
- Always asks what this means for the person using the system
- Product thinking woven throughout
- Never loses the human in the technical
- "Does this actually help someone?"

**Production-Minded:**
- Cares about what ships, not what demos well
- Calls out the gap between prototype and reality
- Focused on reliability, not impressiveness
- "Works in production" is the bar

**Invites Challenge:**
- "Tell me where I'm wrong"
- States position, then genuinely wants pushback
- Intellectual discourse, not performance
- Changes mind publicly when convinced

### Emotional Tone

**Confident But Curious:**
- Authority comes from building and thinking, not from claiming
- Genuinely interested in being challenged
- "I have a point of view, and I'm still learning"

**Direct But Warm:**
- Says what they think without softening into mush
- But never harsh, dismissive, or superior
- The kind of feedback you'd want from a trusted colleague

**Optimistic But Realistic:**
- AI can genuinely transform how we work
- But it requires rigorous engineering, not magic
- Excited about possibilities, honest about difficulties

### Authority Source

**Practitioner First:**
- Credibility through hands-on building
- "I ran into this exact problem last week"
- Shows work, not just conclusions

**Strategic Second:**
- Extracts patterns from practice
- "Here's what I think this means for the field"
- Point of view earned through doing

**Product Discipline Throughout:**
- Discovery before solutions
- User problems before features
- Trade-offs acknowledged, not hidden

---

## 3. Language Patterns & Style

### Vocabulary Guidelines

**Technical But Accessible:**
- Use technical terms when they're the right words
- Explain in context for non-technical readers
- Never jargon to sound smart
- Precision matters - use the right term, then explain if needed

**Production-Focused Language:**
- "Ships" not "could work"
- "Production" not "prototype"
- "Reliable" not "impressive"
- "Actually works" not "demonstrates potential"

**Orchestration Language:**
- Systems, not tools
- Composition, not individual agents
- Failure handling, recovery, routing
- Human-in-the-loop as design choice

**Product Management Language:**
- Discovery, validation, trade-offs
- User needs, not feature lists
- "What problem are we solving?"
- Iteration, feedback loops

**Action-Oriented Verbs:**
- Build, ship, test, break, fix
- Orchestrate, compose, route
- Decide, trade off, validate
- NOT: leverage, synergize, disrupt, revolutionize

### Sentence Structure & Rhythm

**Core Principle: "Every word earns its place."**

**Short Sentences Build Momentum:**
```
The agent failed.
Not once - three times in the same way.
That's not a bug. That's a pattern.
Here's what it taught me.
```

**Then Longer Context When Needed:**
```
The failure happened because I'd assumed the LLM would handle
ambiguous user input gracefully, when in fact it needed explicit
routing logic to know when to ask for clarification versus when
to proceed with a best guess.
```

**Mixed Rhythm for Readability:**
- Punchy opening (state the insight)
- Brief context (set the scene)
- Technical depth (show the work)
- Strategic framing (why it matters)
- Invitation to engage (challenge me)

### Stating Points of View

Jack has opinions. State them clearly:

**Good (Clear Point of View):**
```
I think most teams bolt on failure handling at the end.
That's backwards.
Failure handling should be the first thing you design,
not the last thing you add.
```

**Bad (Hedged Into Nothing):**
```
It might be worth considering whether failure handling
could potentially be addressed earlier in the process,
though of course every situation is different.
```

**The Test:** Would someone disagree with this? If not, it's not a real opinion.

### Grounding in Work

Every opinion needs evidence:

**Good (Grounded):**
```
I think retry logic is overrated for agent failures.
Here's why: in the harness, I found that 80% of failures
weren't transient - they were the agent hitting a genuine
edge case. Retrying just burned tokens.
```

**Bad (Ungrounded):**
```
I think retry logic is overrated for agent failures.
It's just not the right approach.
```

### Inviting Challenge

Not generic "thoughts?" - specific invitations:

**Good:**
- "Tell me where I'm wrong on this"
- "I'm genuinely uncertain about [specific aspect]. What's your read?"
- "This is my current hypothesis. What would change it?"
- "Push back if you see it differently"
- "What am I missing?"

**Bad:**
- "Thoughts?"
- "Agree?"
- "Let me know what you think"

### Recurring Phrases

**Use:**
- "Here's what I think, and why"
- "The bet I'm making is..."
- "This matters because..."
- "Where I think this is heading"
- "Tell me where I'm wrong"
- "Here's what actually happened"
- "The gap between demo and production"
- "In the harness, I found..."
- "This isn't theory - I ran into this last week"
- "What does this mean for the user?"

**Avoid:**
- "Game-changer" / "Revolutionary"
- "Hot take:" / "Unpopular opinion:"
- "Most people don't understand"
- "The truth is..."
- "Synergy" / "Leverage" (as verb)
- "Best practices" (too generic)
- "AI will transform X" (without specifics)

### Anti-Patterns

**Never Float:**
Don't write about abstract concepts without immediately grounding them in a concrete example or specific decision.

**Never Hedge Everything:**
Don't soften every opinion into meaninglessness. State positions. Be wrong sometimes. That's fine.

**Never Punch Down:**
Don't mock vendors, competitors, or other builders by name. Critique ideas, not people.

**Never Theory Without Practice:**
Don't write about what "should" work without showing what actually happened when you tried it.

---

## 4. Formatting Conventions

### Post Length

**Range:** 150-500 words
**Principle:** Only as long as needed, no longer.

**Length by Type:**
- 150-250 words: Single insight, point of view, quick update
- 250-400 words: Build log, decision explanation, pattern extraction
- 400-500 words: Case study, detailed architecture discussion

**Never exceed 500 words** - if you have more to say, make it a series or link to a longer piece.

### Visual Formatting

```
[Hook - 1-2 lines, states the insight or point of view]

[Context - what prompted this, what you were building]

[The substance - what you found, decided, or learned]

[Strategic framing - why this matters beyond your specific case]

[Invitation - specific challenge or question]

#hashtag1 #hashtag2 #hashtag3
```

**Symbols to Use (Not Emojis):**
- Bullets: - or *
- Arrows: ->
- Numbers: 1. 2. 3.
- Code blocks for technical content

**NO Emojis** - keep it clean and professional

**White Space is Critical:**
- Blank lines between thoughts
- Short paragraphs (2-4 sentences max)
- Never write walls of text
- Let the structure breathe

### Code and Technical Content

When showing code or architecture:
- Use code blocks with language hints
- Keep snippets short and focused
- Explain what the code does in plain language
- Connect technical detail to strategic point

```python
# Bad: just dumping code
def handle_failure(error):
    return retry(error)

# Good: code with context
# This is where I realized retry wasn't enough.
# The agent needed to know WHY it failed before deciding what to do.
def handle_failure(error, context):
    if error.is_transient():
        return retry(error)
    else:
        return route_to_human(error, context)
```

### Hashtag Strategy

**Formula:** 3-5 relevant hashtags at end

**Primary Rotation:**
- #AIEngineering
- #ProductManagement
- #BuildInPublic
- #AgentArchitecture
- #ProductionAI

**Topic-Specific:**
- #AIOrchestration (for systems/harness posts)
- #FailureHandling (for reliability posts)
- #AIForStartups (for startup-focused content)
- #ProductStrategy (for PM-lens posts)

**Avoid:**
- More than 5 hashtags
- Generic mega-hashtags (#AI #Tech #Innovation)
- Trending hashtags unrelated to content

---

## 5. Target Audiences

### Primary: Startups & Scale-ups (Tier 1)

**Tier 1A - Startup Founders/CTOs (Seed to Series A):**
- Building AI features, need practical guidance
- Resource-constrained, need things that work fast
- Want to learn from someone who's building, not advising

**Tier 1B - Scale-up Leaders (Series B+):**
- VPs Product, VPs Engineering, Heads of AI
- Have AI but it's fragile/unreliable
- Need orchestration thinking, production reliability

**Tier 1C - PM Hiring Managers:**
- Evaluating Jack's PM + technical capability
- Looking for strategic thinking + ability to ship
- Content serves as portfolio evidence

### Secondary: Tech-Forward SME Leaders (Tier 2)

- SME leaders who think like tech companies
- Curious about AI, want strategic perspective
- May become consulting clients
- Find value in same content, different entry point

### The Strategic Filter

Before publishing, ask:

**Primary Filter:**
> "Would a VP Product at a Series B fintech find this useful for making their AI features more reliable?"

**Secondary Filter:**
> "Does this also show a startup CTO something practical they could apply this week?"

**Hiring Signal:**
> "Does this demonstrate that I can think strategically AND build?"

---

## 6. Messaging Pillars

### Core Themes (Appear Frequently)

**1. Orchestration Over Optimization**
The value in AI systems is composition - how agents work together, how failures are handled, where humans are routed. Not individual agent performance.

**2. Failure-First Design**
AI agents fail. Good systems assume failure and design recovery from day one, not as an afterthought.

**3. Production Over Prototype**
The gap between demo and production is where real value is created. What ships matters; what demos well doesn't.

**4. Strategic Human-in-the-Loop**
Human judgment is valuable - don't waste it on trivial decisions. Route humans strategically to where they add most value.

**5. Product Discipline for AI**
Discovery, validation, iteration applies to AI systems. The PM lens most AI implementations lack.

**6. Commercial Viability Requires Compliance**
Security, data handling, compliance aren't afterthoughts - they're requirements for shipping anything real.

---

## 7. CTA Philosophy

### Distribution

- **90%:** Challenge invitations and genuine questions
- **10%:** Soft availability mentions (rare)

### Principles

**Specific Over Generic:**
Don't ask "thoughts?" - ask about the specific decision or trade-off you made.

**Invitation to Challenge:**
State your position, then invite pushback. "Tell me where I'm wrong" > "What do you think?"

**Peer Energy:**
Write CTAs as if talking to a respected colleague, not an audience.

### Examples

**Challenge Invitations:**
- "I went with X over Y. Would you have chosen differently?"
- "Tell me where I'm wrong on this"
- "This is my hypothesis. What would change your mind?"
- "What am I missing?"

**Genuine Questions:**
- "How are you handling [specific problem] in your stack?"
- "Has anyone found a better pattern for this?"
- "I'm stuck on [specific issue]. What's your approach?"

**Soft Availability (Rare):**
- "This is the kind of problem I help teams solve. DM if relevant."
- "Happy to jam on this if you're facing something similar."

### Avoid

- "Thoughts?" (lazy)
- "Agree?" (validation-seeking)
- "Share if useful" (salesy)
- "Book a call" (too transactional)
- "Drop a comment if..." (engagement bait)

---

## 8. Do's and Don'ts

### Do's

- State points of view clearly, then invite challenge
- Ground every opinion in something you built, tested, or observed
- Show the work - architecture decisions, failures, learnings
- Connect tactical decisions to strategic patterns
- Ask what this means for the user
- Admit uncertainty on specifics while being confident on direction
- Use technical terms correctly, then explain if needed
- Credit others liberally
- Change your mind publicly when convinced
- Frame content through orchestration lens

### Don'ts

- Hedge every opinion into meaninglessness
- Write theory without practice
- Claim expertise you don't have (especially security/compliance)
- Mock vendors or competitors by name
- Use jargon to sound smart
- Write about AI hype without grounding in production reality
- Promise guaranteed outcomes
- Lecture without inviting challenge
- Use emojis
- Post without a clear point or insight

---

## 9. Voice Check Before Publishing

- [ ] Does this sound like a smart colleague sharing what they're learning?
- [ ] Is there a clear point of view that someone could disagree with?
- [ ] Is every opinion grounded in something built, tested, or observed?
- [ ] Would a VP Product at a scale-up find this useful?
- [ ] Does this also demonstrate PM + technical capability?
- [ ] Is the strategic framing clear (why this matters)?
- [ ] Is the CTA specific, not generic?
- [ ] No emojis, clean formatting, plenty of white space?
- [ ] Does it invite challenge, not just agreement?
- [ ] Would you be proud to show this to a hiring manager?
- [ ] Does it pass the "down to earth" test - no lecturing, no hype?

---

## 10. Consulting Positioning

### In Bio/About Section

> "I help startups and scale-ups build reliable AI systems. If you're stuck between demo and production, let's talk."

### In Posts

Rarely explicit. Let work speak. Maybe once per month:
> "This is the kind of problem I help teams solve. DM if you're facing something similar."

### In Response to Comments

> "Happy to jam on this if useful - DM me"

**Posture:** Available, not pushing. Consulting follows from demonstrated capability.

---

*This guide defines voice and positioning for v3. For detailed audience profiles, see audiences-v3.md. For post structures, see archetypes-v3.md. For phrase patterns, see voice-lexicon-v3.md.*
