# Apify Integration Guide — LinkedIn Research

**Created:** 2026-03-22
**Purpose:** All-in-one reference for adding Apify LinkedIn scraping to a consumer project (e.g., outreach pipeline). Copy this file to the target project repo.

---

## What is Apify?

Apify is a **cloud scraping platform**. You don't host anything — you call their API, actors (pre-built scrapers) run on their servers, and you get structured JSON back. There are 10,000+ actors in their marketplace for different websites.

**Key distinction from Crawl4AI:** Crawl4AI takes a URL and returns raw Markdown (content). Apify LinkedIn actors return structured data — names, titles, companies, job details (meaning). Different tools for different jobs.

---

## Account Setup

1. Sign up at [apify.com](https://apify.com) (free tier: **$5/month in credits**, resets monthly, no rollover)
2. Go to **Settings > Integrations** to find your API token
3. Store the token as an environment variable:
   ```bash
   # Add to your .env or shell profile
   export APIFY_TOKEN="apify_api_xxxxxxxxxxxxx"
   ```

---

## SDK vs MCP — When to Use Which

| | SDK (`apify-client`) | MCP Server |
|---|---|---|
| **What it is** | Python library you `import` in code | Server that gives Claude/AI tools access to Apify |
| **Who calls it** | Your Python code (pipelines, scripts, CLI) | Claude (during conversations or agent workflows) |
| **API key location** | Environment variable in your project | Claude Code MCP config (`~/.claude.json`) |
| **Install** | `uv add apify-client` | `npx @apify/actors-mcp-server` or hosted at `mcp.apify.com` |
| **Use case** | Automated pipeline: "every Monday, search for new jobs" | Interactive research: "Claude, look up this company's employees" |
| **Output** | Python dicts/lists you process in code | Claude reads and summarizes results for you |

**For a consumer project with automated pipelines:** Use the SDK.
**For AI-assisted interactive research:** Use the MCP (or both).
**Both need the same Apify account and API token.**

---

## Option 1: Python SDK Setup

### Install

```bash
uv add apify-client
```

### Basic Usage

```python
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

# Run any actor
result = client.actor("actor-owner/actor-name").call(run_input={
    # Actor-specific parameters (see actor docs on apify.com)
})

# Get results
items = client.dataset(result["defaultDatasetId"]).list_items().items
for item in items:
    print(item)
```

### LinkedIn Examples

**Search for job listings:**
```python
result = client.actor("curious_coder/linkedin-jobs-search-scraper").call(run_input={
    "searchQueries": ["Python developer Barcelona"],
    "maxResults": 50,
})
jobs = client.dataset(result["defaultDatasetId"]).list_items().items
# Each job: title, company, location, description, link, etc.
```

**Look up a company's employees:**
```python
result = client.actor("scrapeflow/linkedin-company-employees-scraper").call(run_input={
    "companyUrls": ["https://www.linkedin.com/company/acme-corp/"],
})
employees = client.dataset(result["defaultDatasetId"]).list_items().items
# Each employee: name, title, location, profile URL
```

**Search for specific people (profile search):**
```python
result = client.actor("harvestapi/linkedin-profile-search").call(run_input={
    "searchTerms": ["CTO fintech Barcelona"],
    "maxPages": 2,  # 25 results per page
})
profiles = client.dataset(result["defaultDatasetId"]).list_items().items
# Each profile: name, headline, location, profile URL
```

**Get full profile details:**
```python
result = client.actor("supreme_coder/linkedin-profile-scraper").call(run_input={
    "profileUrls": ["https://www.linkedin.com/in/someone/"],
})
profile = client.dataset(result["defaultDatasetId"]).list_items().items[0]
# Full profile: experience, education, skills, etc.
```

### Async Support

```python
from apify_client import ApifyClientAsync

async_client = ApifyClientAsync(os.environ["APIFY_TOKEN"])
result = await async_client.actor("actor-name").call(run_input={...})
items = (await async_client.dataset(result["defaultDatasetId"]).list_items()).items
```

### SDK Features
- **Auto-retry:** Up to 8 retries on network errors, 429 rate limits, 500+ errors
- **Async/await:** Use `ApifyClientAsync` for async workflows
- **Clean errors:** Proper exception hierarchy

**SDK Reference:** [docs.apify.com/api/client/python](https://docs.apify.com/api/client/python/)
**PyPI:** [pypi.org/project/apify-client](https://pypi.org/project/apify-client/)
**GitHub:** [github.com/apify/apify-client-python](https://github.com/apify/apify-client-python)

---

## Option 2: MCP Server Setup (for Claude)

The MCP server lets Claude call any Apify actor during conversations — no Python code needed. You say "look up this person on LinkedIn" and Claude does it.

### Hosted MCP (Simplest)

Add to your Claude Code config (`~/.claude.json` or project `.mcp.json`):

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com/sse#YOUR_APIFY_TOKEN"
    }
  }
}
```

Replace `YOUR_APIFY_TOKEN` with your actual token.

### Local MCP (Alternative)

```json
{
  "mcpServers": {
    "apify": {
      "command": "npx",
      "args": ["-y", "@apify/actors-mcp-server"],
      "env": {
        "APIFY_TOKEN": "apify_api_xxxxxxxxxxxxx"
      }
    }
  }
}
```

Requires Node.js v18+.

### What Claude Can Do With the MCP
- Discover actors ("what LinkedIn scrapers are available?")
- Run any actor and retrieve results
- Inspect run status, logs, and datasets
- Access your stored datasets from previous runs

**MCP Docs:** [docs.apify.com/platform/integrations/mcp](https://docs.apify.com/platform/integrations/mcp)
**GitHub:** [github.com/apify/apify-mcp-server](https://github.com/apify/apify-mcp-server)
**NPM:** [@apify/actors-mcp-server](https://www.npmjs.com/package/@apify/actors-mcp-server)

---

## LinkedIn Actors — Recommended

All work **without requiring LinkedIn login or cookies** (lower risk of account issues).

| Actor | ID | Cost | Best For |
|---|---|---|---|
| **LinkedIn Jobs Scraper** | `curious_coder/linkedin-jobs-search-scraper` | ~$0.02/50 results | Job listings by keyword/location |
| **LinkedIn Profile Search** | `harvestapi/linkedin-profile-search` | ~$0.10/page (25 results) | Finding people by role/company/location |
| **LinkedIn Profile Scraper** | `supreme_coder/linkedin-profile-scraper` | ~$3/1K profiles | Full profile details from URL |
| **Company Employees** | `scrapeflow/linkedin-company-employees-scraper` | varies | All public employees of a company |

### Free Tier Budget Estimates ($5/month)

| Use Case | Approximate Capacity |
|---|---|
| Job searches | ~12,500 results |
| Profile searches | ~50 pages (~1,250 results) |
| Full profile lookups | ~1,600 profiles |
| Company employee lists | depends on company size |

These are estimates — actual costs depend on actor compute time and proxy usage. Monitor your usage at [console.apify.com](https://console.apify.com).

---

## Architecture Decision

**This does NOT belong in the scraper-service.** Reasons:

| Scraper Service (Crawl4AI) | Apify LinkedIn |
|---|---|
| Returns content (Markdown) | Returns meaning (structured data) |
| Consumer-agnostic | Domain-specific (LinkedIn) |
| Self-hosted, always-on | Cloud API, on-demand |
| URL in, Markdown out | Actor-specific params in, JSON out |
| Free (infra cost only) | Pay-per-use ($5/mo free tier) |

**Right approach:** Install `apify-client` directly in the consumer project that needs LinkedIn data (e.g., your outreach project). No extra service, no Docker container, no abstraction layer.

---

## Quick Start Checklist

1. [ ] Create Apify account at [apify.com](https://apify.com)
2. [ ] Get API token from Settings > Integrations
3. [ ] Add `APIFY_TOKEN` to project `.env`
4. [ ] `uv add apify-client`
5. [ ] Try a simple actor call (copy a code example above)
6. [ ] (Optional) Add MCP config to Claude Code for interactive use

---

## References

- [Apify Platform](https://apify.com)
- [Apify Pricing](https://apify.com/pricing) — Free: $5/mo, Starter: $39/mo, Scale: $199/mo
- [Apify Python Client Docs](https://docs.apify.com/api/client/python/)
- [Apify Python Client on PyPI](https://pypi.org/project/apify-client/)
- [Apify Python Client on GitHub](https://github.com/apify/apify-client-python)
- [Apify MCP Integration Docs](https://docs.apify.com/platform/integrations/mcp)
- [Apify MCP Server on GitHub](https://github.com/apify/apify-mcp-server)
- [Apify Actor Store](https://apify.com/store) — Browse all 10,000+ actors
- [LinkedIn Profile Scraper](https://apify.com/supreme_coder/linkedin-profile-scraper)
- [LinkedIn Jobs Scraper](https://apify.com/curious_coder/linkedin-jobs-search-scraper)
- [LinkedIn Profile Search](https://apify.com/harvestapi/linkedin-profile-search)
- [LinkedIn Company Employees Scraper](https://apify.com/scrapeflow/linkedin-company-employees-scraper)
