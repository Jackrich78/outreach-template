# Research Notes: FEAT-017 Job Application Pipeline

**Created:** 2026-03-09
**Purpose:** Captures all research findings, sources, and tool comparisons to inform planning. Intended to be rediscoverable by future agents.

---

## 1. ATS (Applicant Tracking Systems) — State in 2026

**Key finding:** ATS is no longer just keyword matching. In 2026, AI-augmented ATS is the norm.

- 95%+ of Fortune 500 and most mid-sized tech companies use ATS
- 75% of resumes rejected by ATS before a human sees them
- For PM roles specifically: **97% of tech companies** use ATS, **75% of PM CVs** rejected at ATS stage
- AI augmentation in ATS means semantic understanding is improving — but exact keyword matches still dominate ranking
- Optimal CV format for ATS: `.docx` (not PDF) — better parsing accuracy
- Single-column, standard headings, Calibri/Arial/Times New Roman — all ATS-safe
- **Target: 70–80% keyword match** between JD and CV (our FEAT-015 set 60% — raise to 70% for PM market)

**Sources:**
- [ATS Optimization Hub 2026 — ResumeAdapter](https://www.resumeadapter.com/blog/ats-optimization-hub)
- [ATS Resume Format That Actually Works in 2026 — Scale.jobs](https://scale.jobs/blog/ats-resume-format-works-2026)
- [Beat the ATS: 2026 Guide — Klaxos](https://klaxos.com/career-advice/how-applicant-tracking-systems-work/)
- [ATS Resume Mistakes Product Managers Make — Scale.jobs](https://scale.jobs/blog/ats-resume-mistakes-product-managers-make)

---

## 2. ATS Keywords — Senior PM / AI Product Roles

**Critical PM keywords (from 2026 research):**
- Core: Product Roadmap, User Stories, Stakeholder Management, Cross-functional Leadership, Go-to-Market
- Data: Data-driven decisions, A/B testing, Metrics, OKRs, KPIs, Analytics
- AI-specific (highest priority for Jack): AI Product Strategy, Agentic AI, Machine Learning Products, Model Deployment, Responsible AI, Real-time Systems
- Process: Agile, Sprint Planning, Backlog Management, Customer Discovery, User Research
- Senior-level: P&L, Strategic Planning, Executive Communication, Team Leadership, Scaling

**Key insight from research:** 78% of hiring managers prioritise quantifiable outcomes over job titles when reviewing PM CVs. STAR format with metrics is the right approach.

**Sources:**
- [Product Manager Resume Keywords 2026 — ResumeAdapter](https://www.resumeadapter.com/blog/product-manager-resume-keywords)
- [PM Resume Best Practices — Jobscan](https://www.jobscan.co/resume-examples/marketing/product-manager-resume)
- [Complete PM Resume Guide — Exponent](https://www.tryexponent.com/blog/how-to-write-the-perfect-product-manager-resume)

---

## 3. Job Application Tools Landscape (2026)

### Tools we could use or reference

| Tool | Category | Relevant for us? |
|---|---|---|
| **Jobscan** | ATS keyword checker | Good reference — our ATS checker script should match its functionality |
| **Teal** | Job tracker + AI resume | Our applications.json tracker covers this. No need to adopt Teal. |
| **Huntr** | Job CRM / kanban tracker | Inspiration for status tracking. Our JSON model is equivalent. |
| **LoopCV** | Semi-automated apply | Out of scope — Jack reviews all applications manually |
| **LazyApply** | Auto-apply | Never — quality risk |
| **Perplexity** | Research intelligence | Exactly what our research pipeline should replicate via WebSearch |
| **Final Round AI** | Interview prep | Our interview prep doc generator is the manual equivalent |

**Key insight:** The right strategy in 2026 is NOT volume (sending 200 applications via LazyApply). It's quality + positioning. "The real advantage is understanding how you look from the recruiter's side and adjusting before you hit Apply." — LinkedIn hiring exec (CNBC, Jan 2026).

**Sources:**
- [Best AI Job Search Tools 2026 — Scale.jobs](https://scale.jobs/blog/best-ai-job-search-tools-land-dream-job-2026)
- [AI will dominate hiring in 2026 — CNBC/LinkedIn](https://www.cnbc.com/2026/01/11/ai-dominate-hiring-2026-linkedin-execs-top-tips-stand-out.html)
- [Best AI Job Search Tools Compared — Careery](https://careery.pro/blog/ai-job-search/best-ai-job-search-tools-2026)

---

## 4. Company & People Research — Intelligence Approach

**Best practice for job application research (2026):**
- Use Perplexity/deep search to identify the *actual business problem* the company is hiring for
- Position as "problem-solver" not "applicant"
- Research hiring manager's background to find alignment points
- LinkedIn signals: recent posts, career transitions, shared connections = competitive advantage

**People research options:**

### Option A: Manual (MVP)
- Jack identifies hiring manager manually via LinkedIn
- Jack notes any mutual connections or referrals
- Researcher skill gets basic background via web search (company site, LinkedIn public profile)

### Option B: Apify (Phase 2)
- [LinkedIn Jobs & Company Scraper — Apify](https://apify.com/fetchclub/linkedin-jobs-scraper): extracts company profiles, job details, recruiter info
- [Advanced LinkedIn Job Scraper (No Login) — Apify](https://apify.com/harvestapi/linkedin-job-search): no account needed
- Pricing: $1.20 per 1,000 results. New users get $5 free credits.
- Use case: extract hiring manager name from job listing, then search their profile for background/connections
- **Requires:** Apify API key setup. Jack to create account when ready for Phase 2.

**Sources:**
- [Apify LinkedIn Jobs Scraper](https://apify.com/bebity/linkedin-jobs-scraper)
- [Apify Advanced LinkedIn Scraper — No Cookies](https://apify.com/harvestapi/linkedin-job-search)

---

## 5. Application Tracking — Best Practices

**Finding:** Spreadsheet/JSON trackers outperform dedicated tools at low volume (<50 applications). Dedicated tools (Teal, Huntr) add value at higher volume or when team collaboration is needed.

**Minimum viable tracker fields:**
- Company, Role, Source, JD URL, Date Discovered, Date Applied
- Status (pipeline stages), Recruiter name, Referral
- CV version used, Keywords targeted, ATS match score
- Follow-up date, Notes, Outcome

**Future value of tracker data:**
- Pattern recognition: which companies/roles generate responses
- Keyword performance: which keyword sets correlate with interviews
- Source quality: LinkedIn vs Indeed vs direct vs referral response rates
- This is the foundation for the eventual RAG knowledge base (Phase 3)

**Sources:**
- [Track Job Applications Like a Pro 2026 — PitchMeAI](https://pitchmeai.com/blog/track-job-applications-like-a-pro)
- [Job Application Tracker Full Guide 2026 — Yos Career](https://yoscareer.com/how-to-keep-track-of-job-applications-2026-guide/)

---

## 6. Interview Prep — Knowledge Base Approach

**Finding:** RAG (Retrieval-Augmented Generation) over personal knowledge base is the right interview prep pattern. The approach:
1. Store STAR stories + company research as structured context
2. Query at interview prep time: "which of my stories best answers 'tell me about a time you influenced without authority'?"
3. Generate predicted Q&A with prepared answers using context

**Jack's data/professional-profile.json already has this structure:**
- 16 STAR stories with `keywords[]` and `relevance_tags[]` — these are the retrieval hooks
- Story IDs (story-001 to story-016) for reference
- This file IS the knowledge base — no separate RAG infrastructure needed for MVP

**For interview prep generation (MVP approach):**
- Feed relevant STAR stories (filtered by `relevance_tags` matching role) as context
- Feed research-brief.md as company context
- Generate: behavioural Q predictions, suggested STAR answers, questions to ask

**Sources:**
- [How to use AI for your next job interview — Lenny's Newsletter](https://www.lennysnewsletter.com/p/how-to-use-ai-in-your-next-job-interview)
- [If I was interviewing in 2026 here's how I'd leverage AI — Nazuk Jain](https://www.nazukjain.com/if-i-was-interviewing-in-2026-here-69a234e60e73c2001bc23c9b/)

---

## 7. Job Boards & Sources for AI PM Roles

**Primary boards:**
- LinkedIn (Jobs) — most senior PM roles, best for direct application + recruiter discovery
- Indeed — high volume, mixed quality, good for contract/interim
- Otta — tech-focused, London/EU market, senior roles
- Cord.co — tech + startup focused, good for AI/product roles
- Wellfound (formerly AngelList) — startup/scale-up roles
- Contra — contract/freelance platform

**Specialist for contract/interim:**
- Toptal — vetted platform for senior contract
- YunoJuno — UK freelance market
- LinkedIn (contract) — filter by "Contract" type

**For AI PM roles specifically:**
- YCombinator jobs board (work.co) — AI-native companies
- Remote.co — remote-friendly roles
- AI-specific newsletters (TLDR AI, Ben's Bites job boards)

**Jack's confirmed scope:** LinkedIn + Indeed as primary, contract platforms for contract work, permanent at good tech companies. AI PM focus.

---

## 8. Existing Infrastructure Summary (key files for future agents)

| File | Purpose | Notes |
|---|---|---|
| `data/professional-profile.json` | Master KB — 16 STAR stories, 10 skill categories, full work history | JSON Resume v1.2.0 + STAR extension. NEVER edit per application. |
| `cv-generator/cv-data.json` | Current active CV (Feedzai-tailored) | To be replaced by cv-data.base.json workflow |
| `cv-generator/cv-data.json.bak` | Pre-Feedzai original CV | Candidate for cv-data.base.json |
| `cv-generator/generate-cv.js` | Node.js DOCX generator | Needs `--output [path]` parameter added |
| `cv-generator/cv-structure.md` | Formatting spec for generator | Reference doc, no changes needed |
| `docs/features/FEAT-015/working/cv-tailoring-process.md` | 8-step tailoring process | Updated version becomes the `/apply` command |
| `docs/features/FEAT-015/working/validation-checklist.md` | Pre-submission QA | Reuse/update for Phase 1 ATS checker |
| `docs/features/FEAT-015/working/linkedin-experience-profile.md` | Narrative LinkedIn profile | Superseded by professional-profile.json STAR stories |
| `docs/features/FEAT-015/working/implied-requirements-feedzai.md` | Feedzai research bible | Template for research-brief.md |
| `docs/features/FEAT-015/working/feedzai-interview-prep.md` | Feedzai interview prep | Template for interview-prep.md |
