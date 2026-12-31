# PainQuarry pricing and billing rules

Canonical source: https://painquarry.pages.dev/#pricing · Live machine-readable copy: https://painquarry.pages.dev/llms.txt · Last verified: 2026-12-26 (USD)

## Plans

| Plan | Price | Cadence | Searches included | Trial | Findings per search |
| --- | --- | --- | --- | --- | --- |
| **Search Pack** | **$15** one-time | one-time purchase | 50, never expire | — | 10 |
| **Pro** (Recommended) | **$19.99** · or **$179.91 / year** (25% off) | every 30 days | 100 every 30 days | 7 days, capped at 25 searches, card required | 10 |
| **Power** | **$59.99** · or **$539.91 / year** (25% off) | every 30 days | 500 every 30 days | — | 20 |
| **Founding Lifetime** | **$199** one-time | launch-week offer: first 100 buyers or 7 days | 100 every 30 days (not unlimited) | — | 10 |

Power is 5× the searches for 3× the price of Pro (~$0.12 vs ~$0.20 per search) and includes everything in Pro.
Founding Lifetime is lifetime access to the founding plan — **not unlimited usage** — and includes everything in Pro; it pays for itself in about 10 billing periods compared with Pro.

## Rules

- **Unit of usage:** 1 Search = 1 query run. AI evidence, saturation, trend and date-range filters never cost extra Searches.
- **Allowances:** Pro, Power and Founding Lifetime allowances reset every **30 days** and do not roll over. Search Packs never expire and work standalone or as a top-up.
- **Findings per search:** up to 10 (Power: up to 20), ranked by evidence.
- **Trial:** Pro includes a card-gated 7-day free trial capped at 25 trial searches. One trial per card or account. Trial searches count against the first paid 30-day allowance after conversion.
- **After the trial or a cancellation:** the workspace becomes read-only for new searches; purchased and saved reports, search history and exported CSVs stay accessible. An unspent Search Pack can still be used.
- **Annual billing:** saves 25% on Pro and Power while keeping the same 30-day search cadence.
- **Rate limit:** 20 searches per minute.
- **No free tier, no credits:** plans are measured in Searches, not opaque credits.
- **Checkout:** Stripe Checkout; pricing links are on the website (`/api/billing/checkout?plan=…&interval=…[&trial=1]`). GitHub sign-in is used for the workspace account.

## What each plan includes

- Multi-subreddit search with source-linked findings
- AI evidence score on every finding
- Saturation filter (how crowded a problem space already is)
- Trend filter with preset and custom date ranges
- Category discovery across subreddits
- Saved reports and search history
- CSV export
- Every finding links back to the original Reddit comment
- 1 Search = 1 query run — all filters included

## In-app resources (sign-in required)

- [Pain Atlas](https://painquarry.pages.dev/atlas) — scores and Reddit source links for all 191 published pain points (requires a signed-in trial or paid workspace)
- [MCP server](https://painquarry.pages.dev/mcp) — read-only MCP access to the same index for Claude, ChatGPT, Cursor and other MCP clients (signed-in sessions only)
- [llms.txt](https://painquarry.pages.dev/llms.txt) and [llms-full.txt](https://painquarry.pages.dev/llms-full.txt)

The full recurring problem and build angle of a report open in the workspace only — there is no free tier. PainQuarry does not guarantee demand; scores are research aids linked to the original threads.
