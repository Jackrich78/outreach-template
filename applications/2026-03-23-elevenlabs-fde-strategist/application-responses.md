# Application Responses: ElevenLabs — Forward Deployed Engineer - Strategist
*Submitted: 2026-03-23 via Ashby portal*
*Portal: https://jobs.ashbyhq.com/elevenlabs/6848ece5-1ce5-4ab4-9dd6-0704cd0f8ecd/application*

---

## What makes you excited about the ElevenLabs mission?

I've been building production voice agents on ElevenLabs for almost a year and it's genuinely the best platform I've used, and your product velocity is refreshing, not to mention your focus on tying it up into a seamless user experience.

My belief is that voice agents will commoditise. When they do, the moat won't be model quality, it'll be the around the technical bits that make take a user trust the agent, ie the "integrations, testing, monitoring, and reliability necessary to deploy at scale".

I learned what that actually means building a voice agent for a Dutch occupational health provider. not just a demo, but a production system that can handle real patient intake data. Technically building it one part, but the compliance, edge case UX for vulnerable users, and making sure the system knew precisely when to hand off to a human is. a whole world into itself. That's the gap most businesses don't see coming, and it's the problem I want to help your strategic customers navigate.

---

## Tell us about a hard problem / recent achievement

I built a 45-minute voice agent for a healthcare client that automates patient intake calls. The hard part was making the experience consistent and reliable enough that a healthcare provider would trust it with real patients.

The system runs multiple sub-agents, each handling a different phase of the intake. The core challenge was edge quality and transition points between agents. I learned early that overloading a single agent with too many responsibilities made it unreliable, so I broke the conversation into focused stages with custom variables and save points between them. If a transition failed or the patient said something unexpected, the system could recover from the last save point rather than restarting the entire call. Using deterministic edges has drastically improved transition reliability.

The system is still being built out and improved, but pilot data is promising: 60% reduction in operational costs and around 150 specialist hours reclaimed per month. The next challenge is multilingual support. I've noticed that tool calling reliability behaves differently across languages, which is a problem I'm actively solving. It's the kind of project where every layer you get working reveals the next hard problem, and that's what keeps it interesting.
