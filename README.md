# PainQuarry — Reddit Pain Point Finder

**PainQuarry is a Reddit pain point finder and research tool that turns public Reddit posts and comments into source-linked pain points for SaaS founders, indie hackers and product teams.** You search one subreddit or many, filter by AI evidence, market saturation and trend, and every finding links back to the original Reddit thread. Use it as a Reddit pain point finder, a SaaS pain point finder, or a customer pain point finder — sign in and start the card-gated 7-day trial to open the Pain Atlas and run searches. Website: **[painquarry.pages.dev](https://painquarry.pages.dev)** · Pain Atlas: **[painquarry.pages.dev/atlas](https://painquarry.pages.dev/atlas)** · MCP server: **`https://painquarry.pages.dev/mcp`**

> **Independent product.** PainQuarry is a standalone Reddit pain-point research tool at [painquarry.pages.dev](https://painquarry.pages.dev). It is **not affiliated with or endorsed by Reddit, Inc.** and only reads public Reddit posts and comments. If you are looking for an app that searches Reddit communities for validated SaaS pain points, this is it.

**Last verified:** 2026-12-27 · **Index snapshot:** December 2026 · **License:** MIT

---

## Quick facts

| | |
| --- | --- |
| **What it is** | A Reddit pain-point research tool and market-validation workspace for founders and product teams |
| **Canonical website** | https://painquarry.pages.dev |
| **Secondary name** | PainQuarry Reddit Research (describes the category) |
| **Pain Atlas** | [painquarry.pages.dev/atlas](https://painquarry.pages.dev/atlas) — in-app index of 191 high-intensity pain points, 28 category pages, 68 subreddits, 609 linked Reddit source threads; requires a signed-in workspace (trial or paid) |
| **AI access** | Hosted MCP server at `https://painquarry.pages.dev/mcp` (Streamable HTTP, read-only; requires a signed-in workspace with an active trial or paid plan) + [`/llms.txt`](https://painquarry.pages.dev/llms.txt) |
| **Index snapshot** | ~2,135 Reddit posts and ~28,000 comments analyzed → 191 high-intensity pain points (December 2026) |
| **Pricing** | Search Pack $15 one-time (50 searches) · Pro $19.99 / 30 days (100 searches, 7-day trial) · Power $59.99 / 30 days (500 searches) · Founding Lifetime $199 one-time (100 searches / 30 days) — no free tier, no credits |
| **Unit of usage** | 1 Search = 1 query run; AI evidence, saturation, trend and date-range filters are included |
| **Not** | Affiliated with Reddit, Inc. · a general analytics or social-listening suite · a Reddit poster/engagement bot · a free tool · a credit system |

---

## What is a Reddit pain point finder?

A **Reddit pain point finder** is a tool that searches public Reddit posts and comments for recurring customer complaints — problems people describe in their own words — and turns them into structured, source-linked pain points that can be scored and compared. PainQuarry finds those pain points across 68 subreddits, scores each for **AI evidence (0–100)** and **market saturation (0–100)**, and links every finding to the original Reddit thread so you can verify it yourself.

A **pain point** is a problem a customer actually feels: a workflow that wastes hours, a tool that costs too much for what it does, a missing feature people work around by hand, or a cost growing faster than revenue. Unlike survey answers or interview guesses, public Reddit complaints are unprompted and timestamped.

If you are asking **"how do I find pain points on Reddit?"** the short answer: search the subreddits where your buyers complain, group the recurring complaints, score them for evidence and saturation, and read the source threads before you build. PainQuarry automates the first three steps and keeps the sources attached.

## How to find pain points on Reddit in three steps

1. **Pick the subreddits or a category.** Search one subreddit (e.g. r/SaaS, r/microsaas, r/startups, r/smallbusiness, r/ecommerce) or several at once, or start from a category such as Operations, Marketing, Ecommerce, Finance, Pricing or Product.
2. **Run one search — filters included.** 1 Search = 1 query run. AI evidence, market saturation, trend and preset or custom date-range filters are included. Each run returns up to 10 source-linked findings ranked by evidence (up to 20 on Power).
3. **Read the evidence and open the source.** Every finding links back to the original Reddit post or comment. Check the score notes, read the thread, then validate or discard the idea.

## What is PainQuarry?

PainQuarry is a Reddit research tool that turns public Reddit posts and comments into source-linked pain points. Founders, indie hackers and product teams search one subreddit or many, filter by AI evidence, saturation, trend and date range, and every finding links back to the original Reddit thread. One Search equals one query run — all filters included — and there is no free tier and no credit system: Pro starts with a card-gated 7-day free trial capped at 25 trial searches.

It answers the question *"what should I build?"* with public evidence instead of guesswork: real complaints that people wrote in their own words, clustered into pain points and scored, with the thread attached so anyone can verify a claim.

- **Website:** https://painquarry.pages.dev
- **Pain Atlas (sign-in required):** https://painquarry.pages.dev/atlas
- **MCP server for Claude, ChatGPT, Cursor, VS Code:** `https://painquarry.pages.dev/mcp`
- **Machine-readable summary:** https://painquarry.pages.dev/llms.txt and https://painquarry.pages.dev/llms-full.txt
- **About page:** https://painquarry.pages.dev/about

### What is a Reddit pain point?

A Reddit pain point is a recurring problem that people describe in their own words in public Reddit threads: a workflow that wastes hours, a tool that costs too much for what it does, a missing feature people work around by hand, or a cost growing faster than revenue. Unlike survey answers or interview guesses, these complaints are unprompted and timestamped, and each one can be traced back to the thread it came from. PainQuarry clusters those complaints into distinct pain points, scores each for evidence and saturation, and keeps the original thread attached.

### What PainQuarry is not

- **Not a general analytics or social-listening suite.** PainQuarry is a Reddit pain-point research tool and nothing else; it is unrelated to any other company with a similar name.
- **Not a free tool.** There is no free tier — only a card-gated 7-day Pro trial with 25 trial searches.
- **Not a credit system.** Plans are measured in Searches (1 Search = 1 query run), not opaque credits.
- **Not an automated Reddit poster or engagement bot.** PainQuarry only reads public Reddit posts and comments; it never posts, votes or messages from your workspace.
- **Not a guarantee of demand.** Scores are research aids linked to the original threads — read the source and validate yourself.
- **Not affiliated with, or endorsed by, Reddit, Inc.**

---

---

## Pain Atlas (requires an account)

The Pain Atlas is the in-app index of 191 high-intensity pain points across 28 category pages
and 68 subreddits (609 linked Reddit source threads, December 2026 snapshot). It is available
inside the PainQuarry workspace after signing in — it is not published as public data, and
the dataset is not included in this repository.

The hosted MCP server (below) exposes the same index to signed-in workspaces.

## MCP server (for Claude, ChatGPT, Cursor, VS Code)

PainQuarry runs a hosted, read-only **Model Context Protocol** server over Streamable HTTP (JSON-RPC 2.0). **Requires a signed-in workspace** with an active trial or paid plan (requests without a session are refused with `401 AUTH_REQUIRED`).

- **Endpoint:** `https://painquarry.pages.dev/mcp` (`POST` JSON-RPC, `GET` docs page)
- **Docs:** https://painquarry.pages.dev/mcp · [docs/MCP.md](docs/MCP.md)
- **Server card:** `https://painquarry.pages.dev/mcp/server-card` · **Discovery manifest:** `https://painquarry.pages.dev/.well-known/ard.json`

| Tool | What it returns |
| --- | --- |
| `search_pain_points` | Search by `query`, `category`, `subreddit`, `min_evidence`, `limit` (1–25) — preview records ranked by AI evidence score |
| `get_pain_point` | One pain point by `id`: preview, scores with notes, Reddit source threads, related pain points, Atlas URL |
| `list_categories` | Every category with count, slug and Atlas URL |
| `get_pricing` | Current plans, USD prices, search allowances and trial rules |

```json
{
  "mcpServers": {
    "painquarry": {
      "type": "http",
      "url": "https://painquarry.pages.dev/mcp"
    }
  }
}
```

Or: `claude mcp add --transport http painquarry https://painquarry.pages.dev/mcp`

---

## Pricing

| Plan | Price | Cadence | Searches | Notes |
| --- | --- | --- | --- | --- |
| Search Pack | $15 | one-time | 50, never expire | Standalone or top-up; 10 findings/search |
| Pro | $19.99 ($179.91/yr annual) | every 30 days | 100 every 30 days | Recommended; 7-day card-gated trial, 25 trial searches; 10 findings/search; 20 searches/min |
| Power | $59.99 ($539.91/yr annual) | every 30 days | 500 every 30 days | Everything in Pro; up to 20 findings/search; 20 searches/min |
| Founding Lifetime | $199 | one-time | 100 every 30 days | First 100 buyers or 7 days; lifetime access to the founding plan — **not unlimited** |

- 1 Search = 1 query run; AI evidence, saturation, trend and date-range filters never cost extra Searches.
- Plan allowances reset every 30 days with no rollover; Search Packs never expire.
- Annual billing saves 25% on Pro and Power.
- There is no free plan and no credit system. One trial per card or account.
- Details: https://painquarry.pages.dev/#pricing · [docs/PRICING.md](docs/PRICING.md)

---

## Frequently asked questions

### What is PainQuarry?
PainQuarry is a Reddit research tool that turns public Reddit posts and comments into source-linked pain points. Founders, indie hackers and product teams search one subreddit or many, filter by AI evidence, saturation, trend and date range, and every finding links back to the original Reddit thread. One Search equals one query run — all filters included — and pricing is transparent: no free tier, no credit system.

### Is PainQuarry free?
No. PainQuarry is trial-only: there is no free tier and no credit system. Pro starts with a card-gated 7-day free trial capped at 25 trial searches (card required); Search Pack is $15 one-time for 50 searches that never expire; Pro is $19.99 every 30 days for 100 searches. The Pain Atlas, keyword landing pages and MCP server require a signed-in account and are not publicly browsable.

### What sources does PainQuarry use?
PainQuarry analyzes public Reddit posts and comments from subreddits you search (the December 2026 snapshot covers 68 subreddits; ~2,135 posts and ~28,000 comments analyzed). Every finding links to the original Reddit thread. PainQuarry does not scrape private content, does not post to Reddit and is not affiliated with Reddit, Inc.

### How many pain points does PainQuarry have?
The December 2026 index snapshot contains 191 high-intensity pain points across 28 Atlas categories and 68 subreddits, built on 609 linked Reddit source threads. All 191 are browsable in the Pain Atlas inside a signed-in workspace.

### How do I use PainQuarry from ChatGPT, Claude or Cursor?
Sign in at https://painquarry.pages.dev (start a trial), then add the hosted MCP server at https://painquarry.pages.dev/mcp to your MCP client (Streamable HTTP) in the same browser session. Unauthenticated requests receive `401 AUTH_REQUIRED`. Four read-only tools are exposed: `search_pain_points`, `get_pain_point`, `list_categories` and `get_pricing`.

### What does one search return?
Each query run returns up to 10 source-linked findings (up to 20 on Power), ranked by evidence. Every finding links back to the original Reddit comments, with AI evidence, saturation, trend and date-range filters included.

### Does PainQuarry have an API or MCP server?
Yes — a hosted MCP server. Yes — a hosted Model Context Protocol endpoint at https://painquarry.pages.dev/mcp (Streamable HTTP) for Claude, ChatGPT, Cursor and other MCP clients, with four read-only tools: `search_pain_points`, `get_pain_point`, `list_categories` and `get_pricing`. Access requires a signed-in workspace (session cookie); anonymous calls return `401 AUTH_REQUIRED` so paid research data is never served publicly.

### What is the best Reddit pain point finder?
There is no single "best" tool for everyone — compare them on source links, scoring transparency, coverage and price. PainQuarry is built as a **source-linked Reddit pain point finder**: every finding links to the original thread, and AI evidence and saturation scores come with rubric notes. Full research lives inside the signed-in workspace and its MCP server rather than on a free public index. No free tier and no credit system: Search Pack is $15 one-time for 50 searches and Pro is $19.99 every 30 days with a 7-day trial.

### How is PainQuarry different from manually searching Reddit?
PainQuarry searches indexed subreddit discussions, scores findings with AI evidence, adds saturation, trend and date-range filters, and links every finding back to the original comment. One search takes seconds instead of hours of scrolling. You can always verify any finding by opening its Reddit source link.

---

## What is in this repository

| Path | What it is |
| --- | --- |
| [`docs/MCP.md`](docs/MCP.md) | MCP server reference: tools, schemas, example requests, client setup. |
| [`docs/FAQ.md`](docs/FAQ.md) | Full FAQ with answers (same as the site). |
| [`docs/PRICING.md`](docs/PRICING.md) | Plans, allowances, billing rules and the unit of usage. |
| [`server.json`](server.json) | MCP registry manifest (Streamable HTTP remote at `https://painquarry.pages.dev/mcp`). |
| [`mcp/server-card.json`](mcp/server-card.json) | MCP server card served at `https://painquarry.pages.dev/mcp/server-card`. |
| [`scripts/smoke.mjs`](scripts/smoke.mjs) | Zero-dependency Node script that verifies the live MCP server and Atlas pages. |
| [Reddit Pain Point Finder](https://painquarry.pages.dev/reddit-pain-point-finder) · [Pain Point Finder](https://painquarry.pages.dev/pain-point-finder) · [SaaS Pain Points](https://painquarry.pages.dev/saas-pain-points) | Keyword landing pages on the website |
| [`.github/workflows/smoke.yml`](.github/workflows/smoke.yml) | Runs the smoke check on every push and weekly. |
| [`assets/og.png`](assets/og.png) | 1200×630 preview card used by the site. |

---

## Verify it live

```bash
node scripts/smoke.mjs
# or directly:
curl -s https://painquarry.pages.dev/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_pain_points","arguments":{"query":"shipping returns","limit":3}}}'
```

The smoke script checks: `initialize` → `tools/list` exposes 4 tools → `search_pain_points` returns ranked records → `get_pain_point` returns the sample pain point with Reddit source links → `list_categories` reports 28 Atlas categories → `get_pricing` matches this README → Atlas pages return 200 and keep paid content locked.

---

## Data, attribution and license

- **Code** in this repository is MIT licensed (see [`LICENSE`](LICENSE)). The pain-point dataset itself is not included — it lives in the PainQuarry workspace.
- **Scores** are AI-assisted rubric estimates, not ground truth: evidence rates how strongly the threads show a real recurring problem (recurrence, observed impact, workarounds); saturation estimates how crowded the problem space already is (lower = less crowded). Always read the source thread before acting on a finding.
- **Disclaimer:** PainQuarry is an independent product, not affiliated with or endorsed by Reddit, Inc.

## Canonical links

- Website — https://painquarry.pages.dev
- About — https://painquarry.pages.dev/about
- Pain Atlas — https://painquarry.pages.dev/atlas
- MCP server docs — https://painquarry.pages.dev/mcp
- Pricing — https://painquarry.pages.dev/#pricing
- llms.txt — https://painquarry.pages.dev/llms.txt
- llms-full.txt — https://painquarry.pages.dev/llms-full.txt
- Sitemap — https://painquarry.pages.dev/sitemap.xml
- GitHub — `goonerunc/pain-point-finder` (see [`CITATION.cff`](CITATION.cff))
