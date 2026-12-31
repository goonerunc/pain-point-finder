# PainQuarry MCP server

The **PainQuarry MCP server** is a hosted, read-only [Model Context Protocol](https://modelcontextprotocol.io) endpoint that gives AI assistants (Claude, ChatGPT, Cursor, VS Code, Windsurf, …) access to the **PainQuarry Pain Atlas** for authenticated workspaces: 191 validated Reddit pain points with AI evidence and saturation scores, and links to the original Reddit threads.

- **Endpoint:** `https://painquarry.pages.dev/mcp`
- **Transport:** Streamable HTTP (`streamable-http`: JSON-RPC 2.0 over `POST`, JSON responses; no SSE stream)
- **Auth:** required — a signed-in PainQuarry session cookie (active trial or paid plan). Unauthenticated requests receive `401` with `{"error":"Sign in to PainQuarry and start a trial to use the MCP server.","code":"AUTH_REQUIRED"}`. There is no public API key.
- **CORS:** `Access-Control-Allow-Origin: *` on every response; `OPTIONS` → `204`
- **Docs page:** `GET https://painquarry.pages.dev/mcp` (redirects to `/app` unless signed in)
- **Server card:** `GET https://painquarry.pages.dev/mcp/server-card` (`application/mcp-server-card+json`)
- **Discovery manifest (ARD 0.91):** `GET https://painquarry.pages.dev/.well-known/ard.json`

## Connect a client

Generic MCP client config (Claude Desktop, Cursor, VS Code, Windsurf):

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

Claude Code CLI:

```bash
claude mcp add --transport http painquarry https://painquarry.pages.dev/mcp
```

Clients that only accept stdio commands: `npx mcp-remote https://painquarry.pages.dev/mcp`.
ChatGPT desktop: add a connector whose URL is `https://painquarry.pages.dev/mcp`.

## Protocol

| Method | Behaviour |
| --- | --- |
| `initialize` | Negotiates `protocolVersion` (`2025-06-18`, `2025-03-26`, `2024-11-05`; defaults to `2025-06-18`), returns `serverInfo: { name: "painquarry-pain-atlas", version: "1.0.0" }`, `capabilities: { tools: { listChanged: false } }` and usage instructions |
| `notifications/initialized` | `202` with an empty body (notifications never get a JSON-RPC response) |
| `ping` | `{}` |
| `tools/list` | The 4 tools below, each with `inputSchema`, a description and `annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }` |
| `tools/call` | `{ content: [{ type: "text", text: "<JSON>" }], structuredContent: <object>, isError: false }` |

Errors: `-32700` parse error (HTTP 400), `-32600` invalid request, `-32601` method not found, `-32602` invalid params / unknown tool; tool-argument mistakes return `result.isError: true`. HTTP: `415` non-JSON `Content-Type`, `406` unacceptable `Accept`, `413` body over 64 KB, `405` for `DELETE` / SSE-only `GET`. JSON-RPC batches are supported.

## Tools

### `search_pain_points`

Search the Pain Atlas by keyword, category or subreddit. Returns preview records ranked by AI evidence score.

| Argument | Type | Default | Notes |
| --- | --- | --- | --- |
| `query` | string | — | Optional keywords matched against title, preview, themes, subreddits and category |
| `category` | string | — | Exact category name, case-insensitive (e.g. `"Operations"`, `"Ecommerce"`) |
| `subreddit` | string | — | Subreddit name with or without `r/` (e.g. `"SaaS"` or `"r/SaaS"`) |
| `min_evidence` | integer 0–100 | `0` | Only return pain points with an AI evidence score of at least this value |
| `limit` | integer 1–25 | `10` | Clamped to 1–25 |

Response: `{ query, filters, total, count, results: [...], hint? }`. Each record:

```json
{
  "id": "<32-char id>",
  "title": "<pain point headline>",
  "category": "Ecommerce",
  "preview": "<preview text>",
  "evidence": "<0-100>",
  "saturation": "<0-100>",
  "mentions": 3,
  "subreddits": ["ecommerce"],
  "tags": ["shipping", "returns", "margin"],
  "publishedAt": "2026-10-09",
  "sourceCount": 3,
  "url": "https://painquarry.pages.dev/atlas/p/<32-char id>"
}
```

### `get_pain_point`

`{ "id": "<32-char id>" }` → the record above plus `sources` (id, Reddit URL, date), `evidenceNote`, `saturationNote` and `related` pain points. Unknown or missing `id` → `isError: true`.

### `list_categories`

No arguments. Returns `{ totalPainPoints: 191, totalCategories: 57, atlasCategories: 28, categories: [{ name, slug, count, url }] }`. Categories with only one pain point have `url: null`.

### `get_pricing`

No arguments. Returns PainQuarry's current plans and rules in USD:

| Plan | Price | Searches | Trial |
| --- | --- | --- | --- |
| Search Pack | $15 one-time | 50, never expire | — |
| Pro | $19.99 / 30 days · $179.91 / year | 100 / 30 days | 7 days, capped at 25 searches, card required |
| Power | $59.99 / 30 days · $539.91 / year | 500 / 30 days, up to 20 findings/search | — |
| Founding Lifetime | $199 one-time | 100 / 30 days (not unlimited) | first 100 buyers or 7 days |

1 Search = 1 query run, all filters included, no free tier, no credit system.

## Example requests

```bash
# 1 · initialize
curl -s https://painquarry.pages.dev/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"my-client","version":"1.0.0"}}}'

# 2 · tools/list
curl -s https://painquarry.pages.dev/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'

# 3 · tools/call — search
curl -s https://painquarry.pages.dev/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"search_pain_points","arguments":{"query":"shipping returns","limit":5}}}'

# 4 · tools/call — one pain point with sources
curl -s https://painquarry.pages.dev/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_pain_point","arguments":{"id":"<32-char-id>"}}}'
```

## Markdown and discovery

- **Markdown twins:** `/mcp.md`, `/atlas.md`, `/about.md`, `/index.md`, `/atlas/category/<slug>.md` and `/atlas/p/<id>.md`. Any of those HTML URLs also returns Markdown when the request sends `Accept: text/markdown`, with `Vary: Accept` so caches keep the two representations apart.
- **Server card:** `GET https://painquarry.pages.dev/mcp/server-card` (`application/mcp-server-card+json`, SEP-2127 draft proposal).
- **ARD manifest (Agentic Resource Discovery 0.91 draft):** `GET https://painquarry.pages.dev/.well-known/ard.json` — one entry (`urn:air:painquarry.pages.dev:pain-atlas-mcp`) pointing at the server card, with representative queries.
- **robots.txt:** `Content-Signal: search=yes, ai-input=yes, ai-train=yes` in every group and `Agentmap: https://painquarry.pages.dev/.well-known/ard.json`. Unknown `/.well-known/*` and unknown Atlas paths return real 404s.

## What the MCP server does not return

The full recurring problem, the build angle (hypothesis, differentiation, risks, next step) and workspace exports stay in the [PainQuarry workspace](https://painquarry.pages.dev/app). MCP records are the same public data as the Pain Atlas. Limits: 25 results per search, 64 KB request body.
