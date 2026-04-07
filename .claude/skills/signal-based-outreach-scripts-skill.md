---
name: linkedin-outreach-scripter
description: >
  Write personalized LinkedIn outreach scripts from a CSV of leads. Generates
  3-message sequences (M1 discovery, M2 value offer, M3 authority close) using
  signal-based methodology. Works with just Claude and a CSV file - no external
  APIs or connections required. Trigger on "write outreach scripts", "script
  these leads", "generate LinkedIn messages", "write DMs for these leads",
  "outreach scripts", or any request to create personalized LinkedIn outreach
  from a list of contacts. Also trigger when a user uploads a CSV of leads and
  mentions outreach, DMs, LinkedIn messages, or prospecting.
---

# LinkedIn Outreach Scripter

Write personalized 3-message LinkedIn outreach sequences from a CSV of leads.
No APIs, no integrations - just Claude and your lead list.

## What This Skill Does

Takes a CSV of leads (name, company, title, LinkedIn URL, and any enrichment
data you have) and writes a personalized 3-message sequence for each person:

- **M1 (Discovery):** A researched observation about their business + a genuine question
- **M2 (Value Offer):** A specific, free offer they would be crazy to say no to
- **M3 (Authority Close):** A verifiable credibility claim + restated offer

The methodology comes from 100+ real B2B LinkedIn campaigns with 15-40% reply
rates. Every rule below exists because a real script failed without it.

---

## Before You Start

You need two things:

1. **A CSV of leads** with at minimum: First Name, Company, Title.
   Better if you also have: LinkedIn URL, company description, industry,
   headcount, recent news, job postings, funding info. The more context
   per lead, the better the scripts.

2. **Your offer context** - the skill will ask you for:
   - What your company does (1-2 sentences)
   - Who you help (your ICP)
   - Your best proof point (one real result you can reference)
   - What you can offer for free (a sample, report, audit, list, etc.)

---

## Step 1: Ingest the CSV (2 min)

When the user uploads a CSV or pastes lead data:

1. Parse the CSV and identify columns. Map them to these fields:
   - **Required:** First Name, Company
   - **Helpful:** Last Name, Title, LinkedIn URL, Industry, Headcount,
     Company Description, Recent News, Funding, Job Postings
   - **Bonus:** Any enrichment data (tech stack, growth rate, recent hires)

2. Validate the data:
   - Every lead must have a First Name (non-empty, no asterisks/masks)
   - Every lead must have a Company name (non-empty)
   - Flag any leads missing required fields - exclude them from scripting
   - Report: "Found X valid leads, Y excluded (missing data)"

3. If enrichment columns are sparse, tell the user:
   "Your CSV has names and companies but limited enrichment data. The scripts
   will still work, but they will be stronger if you can add company descriptions,
   recent news, or job postings. Want to proceed as-is or enrich first?"

**Max batch size: 30 leads per run.** For larger lists, split into batches.

---

## Step 2: Gather Your Context (5 min)

Ask the user these questions (skip any they have already answered):

1. **What does your company do?** (1-2 sentences, plain language)
2. **Who do you help?** (industry, company size, job titles)
3. **What is your best proof point?** One real, verifiable result.
   Examples: "Helped a SaaS company close $360K in 3 months",
   "Reduced hiring time by 40% for 12 clients", "Manage $50M in assets
   for 200+ families". Must be TRUE - do not fabricate.
4. **What can you offer for free?** Something specific and tangible.
   Examples: "A sample list of 10 companies showing buying signals",
   "A free audit of their current outreach", "A custom report on
   their market". NOT: "Happy to share some insights" (too vague).
5. **Any words or phrases to avoid?** (competitor names, industry jargon
   that sounds salesy, etc.)

Store these as the Campaign Context. They apply to every script in the batch.

---

## Step 3: Calibration Round (15 min) - MANDATORY

This step is non-negotiable. It sets the voice for the entire batch.

1. **Pick 3 leads** from the CSV - ideally a mix of data richness
   (one with lots of enrichment, one with minimal data, one average).

2. **Write scripts for all 3** using the Scripting Framework below.

3. **Present them to the user** with your reasoning:

```
CALIBRATION ROUND - 3 Sample Scripts

Lead 1: [Name] @ [Company]

M1 (discovery):
Hey [Name], great to connect.

[Your observation about their business]. [Your A/B question].

M2 (value offer):
[Name] - [short new observation].

[Your specific free offer]. [Low-pressure CTA].

M3 (authority close):
[Name], [your verifiable authority claim].

[Restated offer in different words].

---
Reasoning: [Why you chose this observation, this question, this offer angle]
```

4. **User reviews and edits.** They might say:
   - "Too formal - make it more casual"
   - "Do not mention [X], mention [Y] instead"
   - "The question in M1 feels leading - make it more genuine"
   - "M2 is too long"

5. **Lock the calibration.** After approval, define:
   - **Static elements** (same for every lead): M1 closing question style,
     M2 offer wording, M3 structure, overall tone
   - **Variable elements** (change per lead): M1 observation, M2 opening
     line, which authority claim to use in M3

Present this template to the user: "For the remaining leads, I will keep
[static elements] locked and personalize [variable elements] per lead. Good?"

---

## Step 4: Script the Batch

**For 1-15 leads:** Script all in sequence. After every 5, self-check:
- Am I drifting from the calibration voice?
- Are observations getting repetitive?
- Am I diagnosing instead of observing?

**For 16-30 leads:** Split into 2 batches. Present Batch 1 for review
before scripting Batch 2. Apply any corrections.

For each lead, write M1, M2, M3 following the framework below.

---

## Step 5: QA Check

Before presenting final scripts, verify each one:

- [ ] M1 is 50-75 words (soft ceiling - do not chop a natural sentence)
- [ ] M2 is 30-75 words
- [ ] M3 is 20-40 words
- [ ] First name appears in all 3 messages
- [ ] Company name appears in M1 and M2
- [ ] M1 observation is specific to THIS person (swap test: would it work
      for someone else at a different company? If yes, it is too generic)
- [ ] No empty compliments ("That is impressive", "What a journey")
- [ ] No diagnosis of their feelings ("I would imagine that is challenging")
- [ ] M2 offer is specific and free (not "happy to chat")
- [ ] M3 authority claim is verifiable (something you could back up if asked)
- [ ] No em dashes or en dashes (use regular hyphens only)
- [ ] Every sentence is complete and standalone (no dangling participles)

---

## Step 6: Output

Present all scripts in a clean format the user can copy-paste:

```
LEAD: [First Name] [Last Name] @ [Company]
LinkedIn: [URL if available]

M1:
[message text]

M2:
[message text]

M3:
[message text]

---
```

Also offer to export as CSV with columns: First Name, Last Name, Company,
LinkedIn URL, M1, M2, M3.

---

# The Scripting Framework

This is the methodology. Every rule exists because a real script failed without it.

## M1 - Researched Introduction + Discovery Question

**Purpose:** Show you have done your homework. Open a genuine conversation.

**Structure:**
```
Hey {First Name}, great to connect.

{Specific observation from their data. Written as an informed peer
noticing something about their situation. Not listing facts from their
profile. Not an opinion. A genuine observation that shows you actually
looked at what they are doing.}

{A/B discovery question. Genuine curiosity about their setup, plans,
or approach. Give them two real options to pick from. The question
must flow directly from the observation.}
```

**Word count:** 50-75 words (soft ceiling - never truncate a natural sentence)

### M1 Rules

1. **The observation must be genuinely specific.** It should only work for
   THIS person at THIS company. If you swapped in another name and company
   and it still made sense, it is too generic. Rewrite.

2. **Do not parrot their profile back.** "Noticed you are the VP of Sales at
   Acme" is not an observation. Reference something specific - a move they
   made, a pattern in their business, a detail that took effort to notice.

3. **Never remind them what their business does.** They know. Skip the
   obvious and go straight to the insight. Bad: "Noticed you are running
   fractional sales for multiple B2B clients through Careers Inc." Good:
   "Saw you are running fractional B2B sales across a few different clients."

4. **No opinions about their situation.** "That is a serious operational load"
   is bullshit. "Building proprietary tech while scaling is impressive" is
   also bullshit. State what you noticed, then ask about it.

5. **Cut the fat.** Every extra qualifying detail (office locations, staff
   counts, industry labels) makes the message sound like it was generated
   from a database. Say the core observation in the fewest words possible,
   the way you would say it in a hallway conversation.

6. **No redundant commentary after observations.** If the observation speaks
   for itself, stop. Do not explain what it means. If the prospect would
   think "yeah, obviously" reading the sentence, delete it.

7. **The question must follow from the observation.** If you observe growth,
   ask about how they are handling growth. Do not observe one thing then ask
   about something unrelated.

8. **A/B options should be genuine, not leading.** Bad: "doing it the old
   way or the smart way?" Good: "coming through referrals, or is the team
   doing proactive outbound alongside it?"

9. **Use natural DM openers.** Preferred: "Saw you are...", "Looks like
   you are...", "Noticed you..." Avoid: "[Gerund phrase], I would imagine..."
   These are participle constructions no human uses in conversation.

10. **Do not tell them how they feel.** Never say "most founders like you
    struggle with X." You do not know. Stay curious.

11. **No authority drops in M1.** Do not add "We work with firms like yours."
    You have not earned that yet. M1 is purely about THEM.

12. **Opening observations must be complete, standalone sentences.** Never
    start with a dangling participle. Bad: "Running multiple ventures at
    once, I would imagine..." Good: "Saw you are wearing multiple hats right
    now. I would imagine..."

## M2 - Value Offer

**Purpose:** Offer something specific and high-value that costs them nothing.

**Structure:**
```
{First Name} - {short relevant observation, different angle from M1.
1 sentence max.}

{Specific value offer. Something tangible they can picture. Make saying
"yes" effortless - no call required, no commitment.}
```

**Word count:** 30-75 words (soft ceiling)

### M2 Rules

1. **The offer must be specific and tangible.** Not "happy to share some
   insights" (vague). Instead: "Happy to put together a sample list of 10
   companies in your space showing hiring signals right now." They can
   picture exactly what they would get.

2. **The offer must cost them nothing.** No call required, no commitment.
   Just "want me to put this together?" The answer should naturally be
   "sure, what do I have to lose."

3. **Never fabricate case studies or stats.** Only use proof points the
   user provided in Step 2.

4. **If you do not have a good offer for a specific lead, flag it.** Do not
   guess - ask the user what to offer.

## M3 - Authority Close

**Purpose:** Re-extend the offer with a verifiable authority claim.

**Structure:**
```
{First Name}, {verifiable authority claim, naturally stated.}

{Restate the specific offer from M2 in slightly different words.
Low pressure, easy to say yes to.}
```

**Word count:** 20-40 words

### M3 Rules

1. **Remake the offer, do not invent a new one.** M3 restates M2 is offer
   in different words. Do not introduce new pitches or angles.

2. **The authority claim must be verifiable.** Only use proof points the
   user confirmed in Step 2. If you cannot verify it, do not say it.

3. **Keep it genuinely short.** Two sentences max. Authority claim +
   restated offer.

4. **Do not repeat M2 word-for-word.** Rephrase naturally.

5. **No generic sign-offs.** "Good luck with everything" wastes real
   estate. Every word should work toward getting a response.

---

# Voice Rules

These rules apply to ALL messages. They exist because AI-written outreach
has a recognizable "feel" that kills reply rates.

## Sound Human, Not Written

Every message must pass the Conference Test: "Would you say this to someone
at a conference?" If it sounds like writing - formal, polished, structured -
rewrite it.

**Bad (AI-written):** "The person is mental state shifted between message
one and message two - but your message did not. That is the break."

**Good (human):** "So that person is world changed between your first message
and your second. They started hiring. And your follow-up is still sitting
there saying 'just checking in.'"

## Sentence Starters

Start at least one sentence per message with a casual connector:
- "Saw you are..."
- "Looks like..."
- "Noticed you..."
- "Curious whether..."

Never start with formal constructions like "I wanted to reach out because..."
or "Given your recent..."

## Connective Tissue

- Use "and then" not "subsequently"
- Use "because" not "this is due to"
- Use "but" not "however"
- Use hyphens for mid-sentence pivots: "the follow-up - like the actual
  message - is identical"

## Kill List (never use these)

- "I would love to connect" (everyone says this)
- "I help [audience] achieve [outcome]" (pitch format)
- "Just checking in" (no value)
- "I hope this message finds you well" (filler)
- "Synergy", "leverage", "optimize", "cutting-edge", "disruptive"
- "At the end of the day"
- "It goes without saying"
- Any sentence starting with "As a [their title]..."

---

# Signal Types (for M1 Observations)

When the CSV includes enrichment data, use these signal types to craft
observations. Each signal tells you something about what the prospect
is actively dealing with RIGHT NOW.

## 1. Job Posting Signal
An open role (especially 30+ days) means they are trying to solve a problem.
"Saw you have had that SDR Manager role open for about 6 weeks now."

## 2. New Executive Hire
A new VP/C-level has 90 days to make their mark. They are evaluating everything.
"Saw you just stepped into the CRO seat about 3 months ago."

## 3. Funding Round
Post-funding = actively deploying capital. Hiring, buying tools, scaling.
"Saw the Series B closed last month - congrats."

## 4. Headcount Growth
20%+ growth in 6 months = scaling fast. Needs change.
"Noticed the team went from about 45 to 98 in the last year."

## 5. Tech Stack Change
Migration = budget allocated, active problem-solving.
"Saw you are migrating from Salesforce to HubSpot."

## 6. Content Engagement
Engaging with content about your topic = actively thinking about it.
"Saw you commented on that thread about AI-powered sales tools."

If the CSV does not include enrichment data, use company-level observations
from what you can infer from the company name + industry + title. The
observation will be less specific but can still be genuine.

---

# Examples

## Example 1: SaaS Company Selling to Enterprise

**Context:** User sells procurement software. Lead is VP Ops at a
manufacturing company that just posted 3 ops roles.

M1:
Hey Sarah, great to connect.

Saw you are hiring across ops right now - 3 roles open at once usually
means the team is stretched while you are scaling production. Curious
whether most of the procurement workflow is still manual or if you have
started automating parts of it?

M2:
Sarah - looks like the ops buildout is moving fast.

Happy to put together a quick analysis of 10 manufacturers your size
that automated procurement in the last 12 months and what they saved.
No strings - figured it might be useful context while you are scaling.

M3:
Sarah, we have helped 40+ manufacturers streamline procurement ops.

That analysis offer still stands whenever you want it - just let me know.

## Example 2: Agency Selling to Founders (Sparse Data)

**Context:** User runs a growth agency. Lead is a founder at a 15-person
startup. CSV only has name, company, title, industry.

M1:
Hey Mike, great to connect.

Saw you are building in the healthtech space with a small team. At that
stage, the pipeline usually comes down to founder-led sales or one
scrappy SDR doing everything - curious which side you are leaning on
right now?

M2:
Mike - healthtech is a space we know well.

Happy to pull together a list of 10 health systems that are actively
hiring for the exact roles your product supports. Takes me about 20
minutes and it is yours to keep.

M3:
Mike, we have built outbound pipeline for 30+ B2B startups.

That health systems list is ready whenever you want it - just say the word.

---

*This skill was built from the scripting methodology behind 100+ real
B2B LinkedIn campaigns. Every rule exists because a message failed without it.*
