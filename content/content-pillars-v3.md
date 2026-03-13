# Content Pillars v3

**Version:** 3.0
**Last Updated:** January 2026
**Status:** A/B Test Version

---

## Overview

v3 content is organized around three pillars, each serving Jack's goals of demonstrating capability (for PM hiring) and attracting consulting opportunities (from startups and scale-ups).

| Pillar | Focus | Effort |
|--------|-------|--------|
| **Building the Harness** | Documenting the active project - architecture decisions, failures, learnings | 50% |
| **AI in Production** | Case studies of what's possible - demos, real implementations | 30% |
| **Product Thinking for AI** | PM discipline applied - discovery, validation, trade-offs | 20% |

**Security/Compliance** runs through all three as a commercial viability lens.

---

## Pillar 1: Building the Harness (50%)

### What This Pillar Is

Documentation of Jack's active project building a customisable agent harness - the orchestration layer that makes AI agents reliable in production.

This is the primary content pillar because:
- It's real, ongoing work (authenticity)
- It demonstrates both strategic and tactical capability
- It creates narrative continuity (people follow along)
- It generates natural content (decisions, failures, learnings)

### The Harness Project Context

**What is the harness?**
The orchestration layer that sits between applications and AI agents. It handles:
- Routing (which agent for which task)
- Failure detection and recovery
- Human-in-the-loop decisions
- State management across multi-step workflows
- Observability and debugging

**Why "customisable"?**
Different use cases need different orchestration patterns. The harness is designed to be adapted, not one-size-fits-all.

### Content Types Within This Pillar

| Type | Description | Frequency |
|------|-------------|-----------|
| **Weekly Update** | What you worked on, what broke, what you learned | Weekly |
| **Architecture Decision** | Specific choice made with rationale and trade-offs | 2x/month |
| **Failure Deep-Dive** | Something broke, why, and how you fixed it | 2x/month |
| **Pattern Extraction** | A reusable pattern that emerged from building | 1-2x/month |
| **Milestone Reflection** | Stepping back to assess progress and direction | Monthly |

### Content Rhythm

**Weekly: Harness Update**
Short update (200-300 words):
- What you worked on
- What broke or surprised you
- What you're stuck on
- What you're planning next

**Bi-Weekly: Decision or Failure Post**
Deeper post (300-450 words):
- Specific architecture decision with trade-offs
- OR: Something that failed and what you learned
- Strategic framing: why this matters beyond your specific case

**Monthly: Synthesis**
Longer reflection (400-500 words):
- Stepping back to see patterns
- What you'd do differently
- Where you think you're heading
- Inviting feedback on direction

### Example Topics

- "The harness now handles three types of failure. Here's how I decided which patterns to use."
- "I spent a week on retry logic. Then I realized retries were the wrong abstraction."
- "Human-in-the-loop: when to route to humans, and when it's a crutch."
- "Month 2 of the harness: what's working, what's not, what's next."
- "The state management decision that changed everything."

### Voice Notes for This Pillar

- Most personal/vulnerable of the three pillars
- OK to show uncertainty and work-in-progress
- But: still have a point of view about direction
- Invite specific feedback, not generic engagement

---

## Pillar 2: AI in Production (30%)

### What This Pillar Is

Case studies and demonstrations of what's possible with AI in production systems - not demos, not prototypes, but real implementations that ship.

This pillar serves to:
- Show the possibility space (attract consulting)
- Demonstrate pattern recognition across projects
- Ground abstract ideas in concrete examples
- Provide social proof of capability

### Content Types Within This Pillar

| Type | Description | Frequency |
|------|-------------|-----------|
| **Case Study** | Anonymized client work or industry example | 2x/month |
| **Demo/Showcase** | Something you built that demonstrates a capability | 1-2x/month |
| **Pattern Recognition** | Common pattern seen across multiple projects | 1x/month |
| **"What's Possible" Exploration** | Interesting/niche use case showing AI potential | 1-2x/month |

### What Makes Good Case Study Content

**Must Have:**
- Real implementation (not theoretical)
- Specific challenge and how it was addressed
- What actually happened (including surprises)
- Strategic insight (why this matters more broadly)
- What you'd do differently

**Should Avoid:**
- Vendor-style success stories (all positive, no nuance)
- Vague "we used AI and it was great"
- Breaking client confidentiality
- Implying guaranteed outcomes

### Anonymization Guidelines

When drawing from client work:
- Change industry if it doesn't affect the lesson
- Abstract specific numbers (keep ratios/percentages)
- Remove identifying details
- Focus on the pattern, not the specific company
- Get explicit permission if recognizable

### Example Topics

- "How a 3-person team shipped an AI feature that handles 10K queries/day"
- "The compliance challenge nobody talks about: what we learned building for healthcare"
- "This AI system replaced 20 hours of manual work. Here's the architecture."
- "An orchestration pattern I've now used in three different projects"
- "What voice agents actually need to work in production"

### Voice Notes for This Pillar

- More authoritative than Pillar 1 (you're teaching from experience)
- Ground everything in specifics
- Acknowledge complexity and trade-offs
- Don't oversell or imply easy success
- Connect to broader patterns

---

## Pillar 3: Product Thinking for AI (20%)

### What This Pillar Is

PM discipline applied to AI systems - discovery, validation, trade-offs, and strategic decision-making. This pillar is particularly important for the PM hiring goal.

This pillar serves to:
- Signal PM capability explicitly
- Bring product lens to technical discussions
- Differentiate from pure engineering content
- Address "when/why" not just "how"

### Content Types Within This Pillar

| Type | Description | Frequency |
|------|-------------|-----------|
| **Discovery Application** | How discovery principles apply to AI products | 2x/month |
| **Trade-off Framework** | Decision framework for AI product choices | 1-2x/month |
| **Strategic Perspective** | Where AI products are heading, what it means | 1-2x/month |
| **PM + AI Intersection** | What PMs need to know about working with AI | 1x/month |

### PM Themes to Address

- Discovery still matters - how it changes with AI
- Validation when outputs are non-deterministic
- Build vs. buy decisions for AI capabilities
- When NOT to use AI (product judgment)
- User experience design for AI features
- Setting expectations with stakeholders
- Measuring success when perfect isn't possible
- Technical debt in AI systems

### Example Topics

- "Discovery doesn't stop because you're using AI. Here's how it changes."
- "How do you validate an AI feature when every output is different?"
- "The build vs. buy decision for AI: a framework"
- "When AI is the wrong solution: product judgment matters"
- "What I wish PMs understood about production AI"
- "OKRs for AI features: measuring success when 'perfect' isn't possible"

### Voice Notes for This Pillar

- Most explicitly "PM" voice
- Strategic framing is essential
- Connect tactical AI decisions to business outcomes
- Show that you think at PM level, not just engineer level
- This is your strongest hiring signal

---

## Cross-Cutting: Security/Compliance Lens

Security and compliance isn't a separate pillar - it's a lens that runs through all three.

### The Framing

"You can't ship AI commercially without getting this right."

This positions security/compliance as:
- A production requirement, not a nice-to-have
- Part of "what ships" vs. "what demos well"
- Commercial viability, not just technical correctness

### How It Appears in Each Pillar

**In Building the Harness:**
- "Here's how I'm thinking about data handling in the architecture"
- "The harness needs to know what data can be sent where"
- "Audit logging: boring but essential"

**In AI in Production:**
- "This case study required HIPAA considerations - here's what that meant"
- "The security questionnaire that almost killed the deal"
- "What 'production-ready' actually means for enterprise customers"

**In Product Thinking:**
- "When does your AI need SOC2? A framework"
- "Compliance as a product feature, not just a checkbox"
- "The PM's role in security decisions"

### Important: Learning in Public

Jack is learning security/compliance, not expert. Content should reflect this:

**Good framing:**
- "I'm researching how to handle PII in agent systems. Here's what I'm finding."
- "This is my current understanding of GDPR for AI. Challenge me on this."
- "Questions I don't know the answers to yet about SOC2 for agents."

**Avoid:**
- "The definitive guide to HIPAA compliance for AI"
- "How to ensure your AI is GDPR compliant"
- Anything implying expertise you don't have

---

## Pillar Balance Guidelines

### Weekly Content Mix (2-3 posts/week)

Over a 4-week period (8-12 posts), aim for:
- 4-6 posts: Building the Harness (50%)
- 2-4 posts: AI in Production (30%)
- 2 posts: Product Thinking for AI (20%)

### Flexibility

- These are guidelines, not rules
- Some weeks will skew toward one pillar based on what's happening
- A major harness breakthrough might mean 3 posts in that pillar
- A great case study might take precedence
- Quality over forced balance

### Pillar Overlap

Many posts will touch multiple pillars:
- A harness decision that demonstrates product thinking
- A case study that emerged from harness development
- A product framework illustrated by a specific build

This is fine. Primary pillar determines the main framing.

---

## Pillar-to-Archetype Mapping

| Pillar | Primary Archetypes | Secondary |
|--------|-------------------|-----------|
| Building the Harness | Show Your Work, Reality Check | Systems Story |
| AI in Production | Systems Story, Show Your Work | Framework/Resource |
| Product Thinking for AI | Framework/Resource, Reality Check | Bridge Builder |

See archetypes-v3.md for full archetype details.

---

## Content Calendar Template

### Weekly Planning

| Week | Harness Update | Deeper Post | Product/Case Study |
|------|----------------|-------------|-------------------|
| 1 | Progress update | Architecture decision | - |
| 2 | Progress update | Failure deep-dive | Case study |
| 3 | Progress update | Pattern extraction | Product framework |
| 4 | Monthly synthesis | - | "What's possible" piece |

This creates:
- Consistent harness narrative (weekly updates)
- Regular deeper content (architecture, failures, patterns)
- Steady case studies and product thinking
- Monthly step-back reflection

### Adapting the Calendar

Don't force content that isn't there:
- If nothing interesting happened in the harness, don't write a bland update
- If you have a great case study, prioritize it over scheduled pillar
- If a news event demands response, write the reality check
- Quality > schedule adherence

---

*See archetypes-v3.md for post structures. See voice-lexicon-v3.md for language patterns. See brand-voice-v3.md for overall voice guidelines.*
