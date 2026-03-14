---
name: outreach-drafter
description: "PHASE 2 — NOT YET IMPLEMENTED. Outreach drafting scaffold for LinkedIn DMs, cold emails, and multi-touch follow-up sequences. Will be invoked after /apply is complete when Jack chooses to do active outreach. Voice requirements: must load brand-voice-v3.md and voice-lexicon-v3.md before drafting anything."
status: planned
---

# Outreach Drafter

> **Phase 2 feature — this skill is scaffolded but not yet implemented.**
>
> When invoked, output: "Outreach drafting is a Phase 2 feature and is not yet implemented. To request outreach for an application, use `/apply [slug]` first, then this skill will be enabled in a future session."

---

## What This Skill Will Do (Phase 2 Intent)

Drafts outreach communications in Jack's voice for:

1. **LinkedIn DM** — direct message to hiring manager or internal contact (Day 0)
2. **Cold email** — longer-form outreach to recruiter or HM not in Jack's network (Day 0)
3. **Follow-up sequence** — structured multi-touch:
   - Day 0: Initial connection / cold outreach
   - Day 4: Value-add follow-up (share relevant content, insight, or angle)
   - Day 10: Final light-touch check-in (if no response)

---

## Voice Requirements (Non-Negotiable)

Before drafting ANY outreach, load:
- `content/brand-voice-v3.md` — positioning, tone, and structural guidance
- `content/voice-lexicon-v3.md` — approved openers, transitions, and closures

**Brand constraints (always active):**
- No emojis — ever
- No hype language: no "game-changer", "revolutionary", "transformative", "excited to"
- No hedging: no "I just wanted to", "I was hoping", "I thought I'd reach out"
- No lazy CTAs: no "let me know if you'd like to chat" — be specific about the ask
- Vocabulary to use: build, ship, test, orchestrate, architect, deploy
- Vocabulary to avoid: leverage (verb), synergy, "AI-powered", "delve into", "unpack"

---

## Output Directory

All outreach files go into: `applications/[slug]/outreach/`

File naming:
- `outreach/linkedin-dm-day0.md`
- `outreach/cold-email-day0.md`
- `outreach/followup-day4.md`
- `outreach/followup-day10.md`

---

## Inputs This Skill Will Require (Phase 2)

- `applications/[slug]/candidacy-brief.md` — positioning angle and differentiator
- `applications/[slug]/research-brief.md` — company intelligence and people signals
- `applications/[slug]/jd.md` — role context
- Target name and title (Jack provides at invocation time)
- Channel: LinkedIn DM / cold email / both

---

## Phase 2 Roadmap Notes

1. Outreach effectiveness depends heavily on the research-brief quality — Batch C (people signals) is the primary input
2. LinkedIn DMs should be ≤300 characters for the first message (LinkedIn connection request limit)
3. Cold emails perform best at 100–150 words — longer is not better
4. Day 4 and Day 10 follow-ups must reference something new (article, product news, shared connection) — never just "following up"
5. Every sequence must end with a clear, specific ask — not an open-ended "love to connect"
