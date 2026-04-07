About
My career has been focused on one thing: designing systems that truly empower people. That's why I co-founded SherpasDurden.

I believe AI's true power isn't in replacing people, but in promoting them. It’s about creating the headroom for your team to focus on growth, strategy, and the work that matters most. As Co-founder & COO, I lead the design and build of these human-centred systems, ensuring they deliver on this promise.

Our approach is built on partnership. We don't just build solutions; we provide strategic education and consulting to help your business adapt and thrive. Our model is continuous improvement, because the journey up the AI mountain is made of small, steady steps forward. We stay on the mountain with you.

If you're ready for a strategic partner to guide your AI transformation, let's have a conversation.

Top skills

Product Management • Mobile Platforms • Agile Methodologies • UX Research • Product Vision

Featured

Post

My AI had amnesia.
Every session started from zero. Same context. Same corrections. Same decisions re-explained.
Six months ago I stopped accepting that.

The problem wasn't the model. It was that every tool treated context as disposable. My best prompts, my decisions, my corrections all required a copy and paste to make sure they lasted.

So I switched to Claude Code and built a system on top of it.

Project Starter gives Claude Code three things it lacks out of the box:
→ Memory - decisions and patterns persist across sessions 
→ Structure -a 5-phase loop that breaks ideas into specs, plans, tested code, QA, and commits 
→ Learning - skills accumulate with each feature shipped. Every week it gets sharper.

I've used it daily for six months now, I’ve built voice agents, automations, personal assistants, RAG knowledge bases, and the carousel skills like in this post.

It started out rough but the more I’ve used it the more refined it has become.

Looking back, I would still do this differently. This type of project is about creating the minimum scaffolding that gives someone flexibility to adapt. Could I strip it back further? Probably. But, I built it to work for me first, and this is what works for me.

I open-sourced the whole thing. the link in the first comment.

Take it, adapt it, use it as a starting point for your own version. Or just read the README and tell me what you'd strip out.

Are you still copy-pasting context between chat windows?


Project starter template for Claude Code

23 · 6 comments

Link


Receive your in-depth personalized plan built around your specific business goals.

SherpasDurden

Activity
1,201 followers

Create a post

Posts

Comments

Videos

Images

Documents
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

1w • 


My AI had amnesia.
Every session started from zero. Same context. Same corrections. Same decisions re-explained.
Six months ago I stopped accepting that.

The problem wasn't the model. It was that every tool treated context as disposable. My best prompts, my decisions, my corrections all required a copy and paste to make sure they lasted.

So I switched to Claude Code and built a system on top of it.

Project Starter gives Claude Code three things it lacks out of the box:
→ Memory - decisions and patterns persist across sessions 
→ Structure -a 5-phase loop that breaks ideas into specs, plans, tested code, QA, and commits 
→ Learning - skills accumulate with each feature shipped. Every week it gets sharper.

I've used it daily for six months now, I’ve built voice agents, automations, personal assistants, RAG knowledge bases, and the carousel skills like in this post.

It started out rough but the more I’ve used it the more refined it has become.

Looking back, I would still do this differently. This type of project is about creating the minimum scaffolding that gives someone flexibility to adapt. Could I strip it back further? Probably. But, I built it to work for me first, and this is what works for me.

I open-sourced the whole thing. the link in the first comment.

Take it, adapt it, use it as a starting point for your own version. Or just read the README and tell me what you'd strip out.

Are you still copy-pasting context between chat windows?… more

Project starter template for Claude Code

6 pages


PROJECT STARTER I WAS COPYING AND PASTING BETWEEN CHAT WINDOWS ChatGPT. Claude. Wrappers. Same context. Same explanations. Same loop. @jackrich7
1 / 6


0

Remko Dirkmaat and 22 others reactedRemko Dirkmaat and 22 others

6 comments6 comments

•

1 repost1 repost


Like

Comment

Repost
Send
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

2w • 


The other day I worked on compliance research. It should've taken a week. Instead I had a draft in two hours. Not because I'm smarter but because the way I work has changed.

We made a strategic call to focus on proof of value first.

We’d show the voice agent working before we invest in compliance.
→ That gets buy-in.
→ That gets budget.
→ That gets momentum.

Now that we’ve de-risked the value, today was the time to move on to compliance research.

I started with a Perplexity thread—mapping the high-level landscape for voice agents in Europe. Where are the gaps? What actually matters? How will it impact our tech stack?

That created a solid starter that I pasted into my Claude Code harness.

I fed in the project context document and current status, flagged the specific gaps I knew about, and asked it to research more deeply.

Claude kicked off 10 research sub-agents to look at different areas across GDPR, ISO27001, DPAs, and vendors.

It took about 5 minutes.

Then, I asked a new session to read the findings and synthesise them down into an executive summary and project plan.

Next, I pulled out my skills (my brand-guidelines and presentation skills to be precise) to turn the research into something the client would understand: 

A narrative, a decision matrix and a story of what’s involved and why.

Now I have a draft presentation I can use.

It’s not perfect, but it’s 70-80% there.

With a little polish and sense-checking, I went from zero to something tailored to my situation in a matter of minutes.

Here’s why I’m telling you this: If you’re still doing work manually, you’re falling behind.

This stuff is table stakes now.

It’s still important to choose what to work on, how to sequence it (value first), how to critique and course correct.

But the system? That’s where you can really innovate.

If you’re not building your systems, someone (or something) will outwork you.

How are you scaling yourself?… more

View image
Remko Dirkmaat and 14 others reactedRemko Dirkmaat and 14 others

6 comments6 comments


Like

Comment

Repost
Send
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

4w • 


Been meaning to demo an email quoting system for a vertical farming supplier I built over a year ago.
The problem: B2B customers order via email. 120+ products, each with different weights and price tiers. Every quote meant manual lookups across the catalogue. 

It was slow, error-prone, and repetitive.

While we could have automated the whole thing, we deliberately didn’t.
We wanted to build a minimum viable solution that proved the value and kept people in control.

Keeping reliability was first and foremost. So using a generative model for pricing and shipping wasn’t going to work.

An LLM extracts the intent and products from freeform customer emails.

Those products are run through a deterministic code lookup table to calculate prices, weight and shipping costs based on customer geography.

We then have a number of checks to warn and escalate to the human so they know the nuances of the order.

Shipping outside of Schengen Area - then be aware shipping will be different.

Ordering over a certain value or size - then we want human VIP treatment.

All this was to account for untrustworthy gen AI outputs whilst still saving time, moving the quote forward and improving the quality of service for the brand.

Result: ~60% of quoting time eliminated. The human stays in the loop for the cases that actually need judgment.

The point wasn’t to automate fully, it was to build the right automation to empower the business and their people.

It was a great project and there is so much more that could be done here.

If you want the technical details on the architecture, DM me.

Where would you draw the line on what to automate vs. keep human?… more

I Built an Email Quoting Agent That Kept Humans In.

8 pages


Email quoting time cut by 60% AI Extracts. Code Calculates. A person approves. @jackrich7 MattTheMixedCategories
1 / 8


0

Remko Dirkmaat and 11 others reactedRemko Dirkmaat and 11 others

4 comments4 comments


Like

Comment

Repost
Send
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

1mo • 


This keeps happening.

I build it. They ship something better. Mine becomes redundant overnight.

Built a custom /plan command for Claude Code. They shipped their own. 
It didn't break anything, it just made mine unnecessary. So I adapted, folded what worked into /blueprint, moved on.

Then agent teams dropped.
First question: does this make the whole framework redundant?
After testing — it could. But for best results, probably shouldn't.

An agent team can be used within each phase. 
Explore, Blueprint, Build, Test, Commit. 

One team per phase, working in parallel, going deeper, covering different angles, preserving context windows across the whole thing.

The framework didn't get replaced. It got a development team.

This change isn't slowing down.

The tools will keep changing. Faster than most of us expect. 
What you build today will get absorbed, replaced, or superseded. Sometimes in weeks.

What doesn't change is the thinking behind it.

Knowing why each phase exists. What questions to ask. How to challenge the model to surface what it's missing.

That thinking is portable. It moves across tools, updates, whatever ships next quarter.

A workflow built on principles doesn't go stale. One built on specific commands does.

What part of your AI workflow would survive if your main tool changed tomorrow?… more

Remko Dirkmaat and 7 others reactedRemko Dirkmaat and 7 others

2 comments2 comments


Like

Comment

Repost
Send
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

1mo • 


I started building an AI harness as a general tool.
But I quickly realised:
Designing for everyone means designing for no one.

As I’ve added functionality, making it modular was an obvious choice.

Need Cloudflare? Here's the boilerplate. Need something else? Adapt it.

But modularity doesn't solve everything, namely:
Trust.

Why would you download a stranger's project if you didn’t deeply understand it?
You shouldn’t just trust the code. You need to know it.

I find that trust and simplicity are in tension with one-another.

It needs to be useful, but equally it needs to be useable, and reliable.

When you consider all the principles of good software development you hit complexity fast.

The trick is to abstract the complexity away.

But the whole purpose of the harness is to be a transparent ‘learnable’ system.

So I made a decision to stop designing for ‘everyone’.

I will scratch my own itch and build for my needs first. Making it work for the real problems I face in my day-to-day work.

It’ll be less of a "framework for everyone" and more "here's a pattern you can adapt."

I think that’ll result in a stronger and more trustworthy output.

And on the larger point, what would make you trust a project enough to download it?… more

Remko Dirkmaat and 4 others reactedRemko Dirkmaat and 4 others

1 comment1 comment


Like

Comment

Repost
Send
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

1mo • 


I've been watching OpenClaw.
Shell access. Browser automation. Memory. Cron timers.
Put those together and we've got something we're not prepared for.

You’ve probably seen what people have been able to do with OpenClaw.
It’s definitely got kinks to work out.
But I think it’s a step change, that we can’t turn back.

It’s not the functionality and tools you can build with them.

Its the fact that they can schedule themselves. Wake up every 10 minutes. Initialise their memory and pick up the task where they left off.

These are autonomous systems that could be left without a babysitter (though I wouldn’t recommend that now).

And, to be honest these implications scare me.

Have we really thought through the second and third order effects of letting these autonomous systems run wild?

What happens when every company has agents representing them, negotiating with other agents? Able to make decisions in a matter of seconds.

Human’s wont be able to keep up.

While I’m excited by the possibilities of this technology.
I’m also, conscious, cautious and losing sleep about what it will bring.

Let’s not make the same mistake as social media.
It’s down to us to decide how to use it.

How are you preparing your systems for this? 
And more importantly - should we be?… more

Remko Dirkmaat and 7 others reactedRemko Dirkmaat and 7 others

7 comments7 comments


Like

Comment

Repost
Send
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

1mo • 


Here’s a little but of fun for a Monday.

View Dan Geller’s profile
Dan Geller  1stDan Geller • 1st

I empower business leaders and their teams to scale profits through DFY strategic AI-powered solutions,  brand creative, & product | Fractional CAIO & Strategic Brand Consultant

1mo • 

I just built something ridiculous.

It's a LinkedIn personality assessment that tells you exactly what kind of LinkedIn user you are - and how to get better at the game.

And it's brutally honest.

Think of it like looking in a mirror after a long flight. You might not love what you see, but at least you'll know what you're working with.

The assessment takes 5 minutes. You answer 11 questions. Then you get a custom 3,000-word strategy guide based on your specific LinkedIn persona.

No generic advice. No "just post more consistently" BS.

Actual tactics for YOUR situation.

Swipe through the carousel to see the 7 personas →

Want access?

→ Connect with me (if we're not already)
→ DM me: "ASSESSMENT"

I'll send you the link to this powerful, custom-built Claude skill that'll diagnose your LinkedIn approach and get you on the right track.

(Fair warning: Some of you are about to find out you're Pitch Slappers. I'm not apologizing.)

---

PS - This is me having fun with AI. The serious work is helping businesses figure out where AI actually fits. But sometimes you gotta build something frivolous, a little bit playful, but also effective to prove the point.… more

What Kind of LinkedIn Are You.pdf

10 pages


Seriously... What Kind(of LinkedIn Are You? The brutally honest(assessment nobody asked for(but everybody needs eth orcim ytilariv are
1 / 10


0

Danielle LaFleur and 1 other reactedDanielle LaFleur and 1 other

2 comments2 comments


Like

Comment

Repost
Send
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

1mo • 


I think we’ve hit a new gear with AI development.
You’re right, it is daunting.
Here’s what I’m doing about it.

AI developments haven’t slowed yet this year,
Anthropic has admitted that Claude is now writing itself.

New frontier models are still being released and tooling is being taken more seriously.

Anthropic’s agent teams is just one example of that and could abstract away another level from the user (building agents).

And it’s exhausting right?

How do you keep up, let alone get ahead?

Here are some table stakes:
→ Use AI as the starting point
→ Think in systems and create feedback loops
→ Manage your knowledge (aka prompts, context, workflows, learnings)
→ Remember to keep being a human - People like people, so be an interesting person! There’s a whole world outside, don’t forget that.

When it comes to differentiating one thing that stuck with me recently was from Lenny’s podcast with Lazar Jovanovic.

Taste.

It makes total sense.

As the layers keep getting abstracted, one thing that will remain is our human ability for judgement, for criticality and good design.

Think about it, AI is probabilistic reasoning for the next token, so it’ll naturally gravitate towards the middle.

One real differentiation will be when people/designers can add their flare to get the best out of the outputs and create unique styles, flavours and experiences (reliably and repeatably).

In practical terms I read this as:
→ Collate swipe files and references of great design
→ Be un apologetic in demanding the best user experience
→ Think through the implications, don’t just rely on the ‘vibe’
→ Focus on solving the problem better than anyone else
→ Leverage AI to build systems that help you achieve this at scale
→ Remember your humanity and bring your unique angle and experiences to the table

Thoughts? Is there a better differentiator?… more

Remko Dirkmaat and 10 others reactedRemko Dirkmaat and 10 others


Like

Comment

Repost
Send
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

1mo • 


Everyone wants to use AI better.

But you're paralysed by the same questions:
→ "It's moving too fast to commit to anything."
→ "ChatGPT does everything I need, right?"
→ "Where do I even start?"

You need a starting point. Not more options.

None of it accounts for YOUR business.

So my cofounders Dan and Remko and I built something different at SherpasDurden.

A 5-minute assessment that gives you a personalised AI action plan.

It’s taken from our experience working with SMEs built around your actual constraints:

→ How mature is your data? 
→ Does your team buy in, or are they skeptical? 
→ What's your confidence with vendors? 
→ What's your actual budget?

You answer the questions, plus add your specific challenges.

Then over the next 2 weeks, we'll send you tailored emails with:

→ Actionable steps you can take within days
→ Guidance tailored to your readiness and complexity
→ Practical next moves, not theory

We distilled what we do into something you can assess yourself.

It's free. Takes 5 minutes. And yes, we'd love to talk if you want to go deeper.

But even if we don't, you'll have a plan.

Built for C-suite, directors, and department leads at SMEs who need to move on AI - but want to do it right.

Link in the comments.… more

View image
Remko Dirkmaat and 23 others reactedRemko Dirkmaat and 23 others

4 comments4 comments

•

1 repost1 repost


Like

Comment

Repost
Send
View Jack Rich’s profile
Jack Rich Verified Profile YouJack Rich  • You

Product & Strategy Leader Helping SMEs Implement AI That Teams Actually Adopt | Systems Architect With A Builder’s Perspective

1mo • 


My bet: skills as SOPs matter more than any individual agent.

I used to think agents were the thing. Build a better agent, get better outputs. In practice, it’s situational and I found a better way.

My harness project taught me that reliability comes from repeatability.

Repeatability comes from a documented process. Not hoping an agent gets it right next time (even with evals).

Skills are how you encode that process. They're progressively disclosed instructions - you load only the context you need, exactly when you need it.

What this means in practice:

When the agent encounters a specific task it knows to look at the skill. But it doesn’t just dump the entire knowledge base upfront. It shows the overview first. If that's not enough, it drills deeper - steps, expected format, error handling, examples.

The agent gets guidance scaled to the problem it's actually solving. No context pollution. No token waste on information it doesn't need yet.

To make this even more powerful, I can evaluate what works and what doesn't.

Then I run /retro to feedback and iterate, either to improve the current skill or create a new one.

My thinking is that individual agents are impressive but they're not reliable until they're embedded in repeatable processes. Skills are how you make that happen.

And: Once the skill is working, it's documented and can be shared with your team so they can follow the exact process too.

Pro-tip: Add your skills links to your CLAUDE.md file for more reliable discoverability.

What do you think? skills > agents? What’s your process for creating repeatable procedures?… more

Remko Dirkmaat and 6 others reactedRemko Dirkmaat and 6 others

5 comments5 comments


Like

Comment

Repost
Send

Show all
Experience

Sherpas Durden logo
Product & Ops Director, Co-Founder

Sherpas Durden · Full-time

Sep 2024 - Present · 1 yr 8 mos

Boston, Massachusetts, United States · Remote

SherpasDurden is an AI strategic consulting agency. We guide B2B SMEs seeking to transform their operations, build resilience, and unlock their next level of performance.

My primary role as COO is to lead the "how." In close partnership with our Chief AI Officer and strategic leads, I architect the operational and technical systems that turn strategy into reality.

I focus on translating our clients' complex challenges into practical, scalable systems. The goal is to empower their teams, create genuine headroom, and build a lasting competitive advantage in the age of AI.… more

 Business Strategy, Go-to-Market Strategy and +4 skills

Panda logo
Product Consultant

Panda · Contract

Apr 2024 - Jun 2025 · 1 yr 3 mos

Remote

Working for the energy provider Correla to take a new SaaS product (Aireo) from concept to market launch. My role was to architect the operational and go-to-market systems required for a successful, data-driven launch targeting Heat Pump Installers and SMEs in the UK renewable energy sector.… more

 Go-to-Market Strategy, User Experience Testing and +3 skills

Ocado Technology logo
Ocado Technology

7 yrs 1 mo

Group Product Manager - Monetisation

Full-time

Mar 2023 - Oct 2023 · 8 mos

Barcelona, Catalonia, Spain · Hybrid

Recruited to build and lead the monetisation function for a global e-commerce platform. My mission was to architect the advertising strategy and technical systems to create a significant new revenue stream from a portfolio of multinational grocery clients.

Architected Commercial Strategy: Led a team of 5 Product Managers to design and launch a multi-faceted advertising platform. This transformed a previously untapped channel into a key revenue driver for both our business and our clients.

Drove 1% Revenue Growth for Clients: Spearheaded the selection and integration of a new advertising platform (Criteo), enabling sophisticated, auction-based ad capabilities. This strategy consistently drove an average of 1% in additional, high-margin revenue for our retail clients annually.

Navigated Global Complexity: Worked directly with senior leadership at international grocery chains to create tailored monetisation solutions that respected their unique market maturities, technical capabilities, and strategic goals.… more

 Communication, Product Vision and +4 skills

Group Product Manager - Platform

Full-time

Sep 2021 - Mar 2023 · 1 yr 7 mos

Barcelona, Catalonia, Spain

Tasked with building a new department from the ground up to improve the company's core operational engine. I partnered with engineering leadership to drive efficiency, implement new ways of working, and elevate the entire product development process.

Led Strategic Change Management: Successfully orchestrated a major departmental re-organization, pivoting multiple teams to a new mission focused on enhancing developer productivity and internal system excellence.

Championed a New Operating Framework (OKRs): Introduced and implemented the OKR framework to drive strategic alignment and focus. I successfully gained buy-in from senior leadership by demonstrating how this new methodology would connect our team's work directly to key business priorities.

Scaled a High-Performing Team: Recruited, coached, and mentored a team of product managers, fostering a culture of operational excellence and continuous improvement.… more

 Mobile Platforms, Strategy and +7 skills

Senior Product Manager - Web and Mobile channels

Full-time

Jun 2021 - Oct 2021 · 5 mos

Barcelona, Catalonia, Spain

Selected to work directly with the C-suite on a flagship initiative to design and launch a new same-day grocery proposition, a critical move for future market leadership.

Co-Developed a GTM Strategy to Grow Market by 30%: Partnered with C-suite executives to define the go-to-market strategy for a new service projected to increase the Total Addressable Market (TAM) by over 30%.

De-risked a High-Stakes Technical Initiative: Led the end-to-end technical discovery and systems analysis to identify key dependencies and implementation pathways. My work was crucial in mitigating risks to the company's core revenue stream while building the new proposition.

Accelerated Time-to-Market: Collaborated closely with engineering and UX to design a new customer journey that intelligently leveraged existing architecture, significantly reducing development time and accelerating our launch schedule.… more

 Communication, Product Vision and +3 skills

Mobile Apps Product Manager

Full-time

Mar 2020 - Jun 2021 · 1 yr 4 mos

Barcelona, Catalonia, Spain

• Responsible for multiple native mobile features including deeplinks, an SDK strategy, and automating the release process to successfully scale our apps.
• I led a log-in and onboarding flow to enable a franchise business model on the OSP Platform.
• I led a configurable checkout solution that drastically reduced roadmap work and enabled some of the most valuable pages in the shopping experience, adding over £3.50 to basket size.
• I founded and chaired a customer research working group alongside UX to evangelise the voice of our customers through qual/quant studies.… more

 Communication, Product Vision and +3 skills

Product Manager - Shopping Experience

Full-time

May 2019 - Mar 2020 · 11 mos

Some of my biggest successes to date include building and communicating my product roadmap to my teams, senior management and other stakeholders, working to create effective analytics across my product area and leading a front-end framework migration to React, which saw on average a 26% improvement to page load for the 50th percentile of users. … more

 Communication, Product Vision and +3 skills

Product Owner

Jan 2018 - May 2019 · 1 yr 5 mos

London Area, United Kingdom

I work with multiple development teams to deliver an Industry leading grocery shopping experience for the Ocado Smart Platform (OSP).

To achieve this, there are three main areas of the business I interact with:
1) Various business stakeholders to quantify the value and scope of work proposed, as well as have clear and transparent communication on the status of ongoing work.
2) The UX department and generally being the 'voice' of the customer to gain and share a deep understanding of our users, their needs and pain points. This includes user testing and analysing data on their behaviour to improve their experience. 
3) My technical teams to define the size of work, exploring possible scenarios to create user stories and acceptance criteria to deliver features that are fir for purpose and in an agile manner.… more

 Communication, UX Research and +1 skill

User Experience Researcher

Oct 2016 - Mar 2018 · 1 yr 6 mos

Hatfield, Hertfordshire, United Kingdom

I work within the OSP UX team of Ocado Technology. My role is split between two different areas of the business, webshop and backend systems. In the case of the webshop I aim to provide the best solution to the customer whilst balancing business priorities and working with stakeholders to come to the best all-round MVP solution.

For backend systems I research, interview and test with existing employees of the business to gain a clear understanding of their domain of expertise and translate that back to the engineering teams, explaining their key priorities, emotions and reasonings so that they build the right things and have an empathetic understanding as to why it is important.

So far in my time at Ocado I have set up, from scratch, an internal testing culture as a way to get  participants to validate our designs quickly and cost effectively. I am currently putting together a testing strategy and have already acquired a budget to test externally now that the OSP platform is live and looking to expand to new retailers across Europe and beyond.

I regularly plan and moderate tests, interviews and feedback sessions using a variety of techniques ranging from focus groups, card sorting and ethnographic studies, all carefully considered in order to best solve the hypothesis in question.

I have planned a number of workshops and discovery sessions; both in the UK and abroad in Krakow, Poland, with teams to better understand and uncover the unspoken needs of their users through techniques like Crazy 8s and Google's HEART framework.… more

 Communication, UX Research and +1 skill

Nomad Foods Europe logo
Sales Operations Analyst

Nomad Foods Europe

Oct 2015 - Sep 2016 · 1 yr

Bedfont Lakes

I work within the Birds Eye brand of Nomad Foods, the biggest FMCG manufacturer of frozen foods in Europe. My role is threefold:

1. I produce accurate and timely reports to the business providing up-to-date analytics and trends on the company’s performance. I have worked to re-design and optimise my reporting process through questioning users drilling down to the key pieces of insights that help the team do their job. This also freed up more of my time, allowing me to add more value to the business through adhoc project work and analysis.

2. In addition to this, I worked within the team that implemented a new reporting and forecasting system into the company. This included working with cross-functional teams to enable the back end systems to relay reliable data. I am responsible for on-going trouble shooting issues with logical problem solving and testing new additions to the system, thus ensuring optimum performance.

3. The final part of my role is working with an external company to gain meaningful insight from retailer’s stores. I provide a link between the internal company and partners in the field, interpreting the insights collected to help provide my team with a strategic map of current trends in the market place.

Skills include: Logical problem solving, time management and prioritisation, system testing and development, dealing with challening people, research and optimisation of internal systems.… more

 Communication

Design Engineer

Designer at Telsonic UK

Mar 2015 - Oct 2015 · 8 mos

Poole

Telsonic UK provides bespoke ultrasonic welding solutions to a range of industries, including the automotive, medical and food packaging sectors. Telsonic AG, the UK's parent company, is a market leader within this field.

Through collaboration and teamwork, I designed a fit-for-purpose machine built to produce the best ultrasonic weld to meet project specifications. Clients included Jaguar Land Rover and P&G. Throughout the design process ergonomic implications for the end user were considered, along with the economical viability of components and manufacture. I organised and assisted in managing multiple projects at once, ensuring that quality standards and deadlines were met. 

Skills included: visual communication, sketching, SolidWorks, design for manufacture, prototyping, testing and project management.… more

 Communication

Show all
Education
Brunel University of London logo
Brunel University of London

Bachelor's Degree, Product Design

2010 – 2014

Grade: 2:1

Activities and societies: I also was part of a number of clubs over my time including Olympic Weightlifting, where I competed and won the 2014 London and South East University Championships for my weight division. During my final year I was appointed RAG committee member of Brunel University Mountaineering Society and also participated in recreational squash as a member of Brunel Squash club.

I chose Brunel university for its excellent engineering and design school - I knew I wanted to do something creative but wasn't sure what. I loved the varied project work with the ability and freedom to explore trends and technologies while completing my Product Design degree.

I would plan my projects back from the final deadline in order to ensure I completed all tasks on time and to the best of my ability, teaching me the importance of self-discipline and organisation. I also learnt how to apply myself to new things and as a result have developed a continued learning philosophy.

My final year dissertation was a rehabilitation aid following trauma surgery using a smart material. This was a collaborative project with an EU consortium. I was lucky enough to be chosen to exhibit the project at the Made in Brunel Show at the Bargehouse on London’s South Bank. Detailed further in my projects section. 
… more

 UX Research

Brunel University of London logo
Brunel University of London

Foundation degree, Foundations of Engineering

2009 – 2010

Grade: A overall

I used this year as a foundation to consolidate my knowledge of the building blocks of the world around me. I learnt that applying myself to something I was able to rely on myself to achieve the task set for me. This base of knowledge allowed me to progress my logical problem solving skills. 

Modules included: 
Foundations of Physics 
Mathematical Methods
Material Science
Engineering Science
Engineering Drawings
Electronic Fundamentals
… more

Show all
Licenses & certifications (5)
Harvard University logo
CS50 Introduction to Artificial Intelligence with Python

Harvard University

Issued Mar 2024

 Artificial Intelligence (AI), Python (Programming Language) and +2 skills

Learning Tree International logo
Agile Fundmentals Training

Learning Tree International

Issued Mar 2018

 Agile Methodologies, Agile Project Management and +5 skills

Thumbnail for completion_certificate_1831AEEN509.pdf
completion_certificate_1831AEEN509.pdf

Agile Fundamentals Training Distinction Award

Show all
Projects (3)
Light.Touch.Matters

Jun 2014 – Present


Associated with Brunel University

Brief: Develop use-cases for a new smart material that would aid elderly patients with recovery following trauma surgery. 

Working with an external company I used an agile design process to research, analyse and iterate towards a solution that would help patients through their rehabilitation following total knee replacement. Through speaking to both experts and patients, I used quantitative and qualitative research methodologies to test my assumptions to better understand what the key drivers behind the rehabilitation process were. Some of the biggest challenges were educating the user to ensure that exercises were performed correctly and motivating them through the recovery process. 

The project proved to be very successful with a patent pending and was showcased at the Made in Brunel Show at the Bargehouse on London’s South Bank.
… more

Human Factors

May 2014 – Present


Associated with Brunel University

Brief: To encourage healthy eating habits with meaningful interactions among the elderly.

Through questionnaires and generative word associations the project started by assessing the current understandings of what the target users understood ‘healthy’ to mean. Focus groups were then carried out to test what materials and sensory properties were desired through a number of scenarios, this also identified meaningful interactions that took place in the kitchen. From here I was able to map out initial conceptions the users had, turning any negative comments into desired unspoken needs to identify key features to aim for. Some of these keywords identified were ‘engaging’, ‘empowering’ and ‘self-reliance’. I created an anthropomorphic product that encouraged interaction with grandchildren and improved the efficiency of food preparation through the use of mechanical advantage.
… more

Show all
Skills (69)
User Experience Testing


Product Consultant at Panda

HubSpot


Product Consultant at Panda

Show all
Recommendations


Received (4)

Given (6)

Dennis Dörrich 

· 1st

Expert in Data Science, AI, and App Development | Consultant & Developer | Experienced Team Leader & Product Manager

March 14, 2024, Dennis worked with Jack on the same team

Jack's energy and momentum were noticeable from the first minute that I worked with him together. It was easy to ideate with him over our next Data Science products using personalisation in the domain of monetisation. He quickly wrapped his head around concepts of Machine Learning that many Product Managers struggle with. I especially enjoyed his visionary and at the same time realistic and data-driven attitude. I'd be delighted to work again with Jack in the future!


Tayab Hasan 

· 1st

Creating & Scaling new revenue streams | Retail Media and Data Monetisation Leader | Delivering P&L Impact

March 12, 2024, Tayab worked with Jack but on different teams

You are missed - I really enjoyed working with you Jack Rich on Retail Media and Monetisation - wish you had stayed longer. It is rare to come across your skillset of understanding the cross over of product, strategy and GTM. Wish you all the best and will support.

Show all
Organizations
British Weightlifting Association

Member · Sep 2013 – Present

Air Training Corpes

Flight Sergeant · Sep 2003 – Aug 2009

I attended the ATC from the ages of 13 to 18 obtaining the rank of Flight Sergeant. During this time I participated in a full range of activities including volunteering and aviation classes.As team leader, I successfully lead my team through the 35 mile Ten Tors challenge and achieved a bronze Duke of Edinburgh’s Award. I consider myself 