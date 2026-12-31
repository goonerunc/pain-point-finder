# PainQuarry — frequently asked questions

Canonical source: https://painquarry.pages.dev/#faq · Last verified: 2026-12-26

### What is PainQuarry?

PainQuarry is a Reddit research tool that turns public Reddit posts and comments into source-linked pain points. Founders, indie hackers and product teams search one subreddit or many, filter by AI evidence, saturation, trend and date range, and every finding links back to the original Reddit thread. One Search equals one query run — all filters included — and pricing is transparent: no free tier, no credit system.

### Why is there no free plan?

PainQuarry has no free tier, so there is no credit balance to ration or roll over. Pro starts with a card-gated 7-day free trial capped at 25 trial searches. When the trial converts, those trial searches count against your first 100-search allowance and the rest unlocks. One trial per card or account. The [Pain Atlas](https://painquarry.pages.dev/atlas) requires signing in and an active trial or paid plan.

### Do AI evidence or trend filters cost extra?

No — 1 Search = 1 query run. AI evidence, saturation, trend, and preset or custom date-range filters are included at no extra search cost.

### What does one search return?

Each query run returns up to 10 source-linked findings (up to 20 on Power), ranked by evidence. Every finding links back to the original Reddit comments, with AI evidence, saturation, trend, and date-range filters included.

### What happens if my trial ends or I cancel?

Your workspace becomes read-only: you cannot run new searches, but purchased and saved reports, saved findings, search history and exported CSVs stay accessible. Start an active plan or add a $15 Search Pack to search again.

### Is the $199 Founding Lifetime unlimited?

No. Founding Lifetime is a one-time $199 purchase during launch week — first 100 buyers or 7 days. It gives lifetime access to the founding plan, not unlimited usage: 100 searches every 30 days with no rollover, everything in Pro, and it pays for itself in about 10 billing periods compared with Pro. Service availability remains subject to the published lifetime terms.

### Do searches roll over?

No. Pro, Power and Founding Lifetime allowances reset every 30 days and unused searches do not roll over. $15 Search Packs are the exception: their 50 searches never expire and work standalone or as a top-up.

### How does annual billing save 25%?

The Annually toggle saves 25% on Pro ($179.91 per year) and Power ($539.91 per year) compared with paying every 30 days. Search allowances still renew every 30 days with no rollover. Search Pack and Founding Lifetime are one-time purchases and are not affected by the toggle.

### Does PainQuarry have an API or MCP server?

Yes — a hosted MCP server. Yes — a read-only Model Context Protocol endpoint at https://painquarry.pages.dev/mcp (Streamable HTTP) for Claude, ChatGPT, Cursor and other MCP clients, with four tools: `search_pain_points`, `get_pain_point`, `list_categories` and `get_pricing`. Access requires a signed-in workspace (session cookie) with an active trial or paid plan; anonymous calls return `401 AUTH_REQUIRED`. The Pain Atlas at https://painquarry.pages.dev/atlas also requires sign-in.

### What sources does PainQuarry use?

Public Reddit posts and comments from subreddits the user searches, plus the December 2026 index snapshot: ~2,135 Reddit posts and ~28,000 comments analyzed, 191 high-intensity pain points across 68 subreddits (609 linked Reddit threads). PainQuarry only reads public Reddit content; it never posts, votes or messages. It is not affiliated with Reddit, Inc.

### Is PainQuarry an automated Reddit poster or engagement bot?

No. PainQuarry only reads public Reddit posts and comments and never posts, votes or messages from your workspace.

### Do the scores guarantee demand?

No. Findings and scores are research aids linked to the original threads; every finding links to its source so you can read the thread and validate yourself. The [Pain Atlas](https://painquarry.pages.dev/atlas) explains how AI evidence (0–100) and market saturation (0–100, lower = less crowded) are derived.

### How do I find pain points on Reddit with PainQuarry?

1. Pick one subreddit, several subreddits at once, or start from a category such as Operations, Marketing or Ecommerce.
2. Run a search. 1 Search = 1 query run; AI evidence, saturation, trend and preset or custom date-range filters are included. Each run returns up to 10 findings ranked by evidence (up to 20 on Power).
3. Review the evidence. Every finding links back to the original Reddit comment; save reports, export CSV or keep researching from your search history.
