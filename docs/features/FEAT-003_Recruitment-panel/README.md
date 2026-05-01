# FEAT-003: Recruitment Panel

Multi-persona critique engine for any recruitment artifact.

---

## What it does

`/panel` spawns 3–5 independent expert personas as parallel sub-agents. Each evaluates the artifact through its own lens — independently, with no cross-contamination. A synthesis pass then surfaces consensus issues, disagreements between personas, and priority actions.

**Supported artifact types:**
- STAR stories
- CV sections
- Cover letters
- Cold outreach / LinkedIn DMs

---

## Why parallel, not sequential

Sequential review compounds bias — each reviewer is influenced by the one before. Parallel spawning means each persona sees only the artifact and its role context. Disagreements between personas surface real ambiguity in the artifact.

---

## The panel

| Persona | Lens |
|---------|------|
| **Recruiter** | ATS signal density, 30-second skim test, keyword alignment, auto-reject flags |
| **Hiring Manager** | Ownership credibility, probing durability, seniority calibration, committee viability |
| **Career Coach** | STAR craft, narrative proportionality, verbal delivery quality |
| **Devil's Advocate** | Claim stress-testing, alternative interpretations, follow-up vulnerabilities |
| **SME** | Technical/functional credibility, method rationale, domain norms (self-researches via WebSearch) |

Not all 5 run for every artifact type — the roster is mode-specific to reduce noise.

---

## How to use

```
/panel                         ← critique current artifact in context
/panel [paste artifact]        ← critique a specific piece of text
```

Panel output is advisory. Story bank edits and CV changes require your confirmation — the panel never edits files directly.

---

## Quality bar

The panel evaluates against FAANG and elite-tier hiring standards — McKinsey PEI-level story durability, not baseline acceptable. If you're not targeting top-tier roles, the feedback will still be useful but may feel demanding.
