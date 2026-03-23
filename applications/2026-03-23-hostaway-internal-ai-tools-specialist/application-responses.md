# Application Responses: Hostaway — Internal AI Tools Specialist
*Submitted: 2026-03-23*

---

## Tell us about a specific time you built an automation, tool, or AI workflow to solve a problem. What tools did you use, and exactly what value did it provide?

I built an AI-powered quote automation pipeline for a vertical farming client. The problem was simple: inbound quote requests arrived by email, and someone had to manually read the email, identify which products were being requested, look up pricing across ~100 products with 3-5 price tiers each, and generate the quote. It consumed significant admin time and pricing errors required senior review to catch.

I made a deliberate architecture decision: use LLM extraction with fuzzy matching for product identification from emails, accepting that models would improve over time and betting on accuracy gains. This was instead of brittle rule-based parsing that would break on typos and non-standard product names. For pricing, I chose the opposite: deterministic rules-based lookup, because pricing errors were unacceptable and the product catalogue was stable enough for rules. When the system couldn't confidently match a product, it raised a human-in-the-loop flag rather than guessing.

I built a validation layer that cross-checked extracted products against inventory for availability before generating the quote.

Tools: chatGPT 4o-mini for LLM extraction, Python for the orchestration pipeline, rules-based pricing engine against the product database. Cloudflare workers to host the deterministic code to always be on.

Value: Reduced quote processing time by 60%, improved turnaround from hours to minutes, eliminated pricing errors entirely, and freed staff to focus on customer relationships and complex enquiries instead of data entry.

---

## What is a new AI tool, feature, or workflow you've been playing around with recently just for fun? Why did it catch your interest?

I've been deep in Claude Code for the past 6 months. I've been exploring the OpenClaw craze but also wary of the shortfalls. I've instead been experimenting with building my own version of an assistant that can perform tasks for me without the exposure or run-away token costs of OpenClaw.
I also like exploring Github open source projects in general and Andrew Karpathy's auto-research is an interesting take that could be applied to many projects and use cases to create an auto-improving loop to optimise business workflows. I'm working on measuring what matters first before applying it to an active project.

These tools caught my interest because of the paradigm shift that they start offer in the way that work can get done and value can be created.
