#!/usr/bin/env node
// Zero-dependency smoke check for the live PainQuarry site (public surface only — the Pain Atlas
// and MCP server require a signed-in workspace, so this verifies the service is up and that the
// paid research is NOT publicly exposed).
//   node scripts/smoke.mjs [--url=https://painquarry.pages.dev]
const urlArg = process.argv.find((arg) => arg.startsWith("--url="));
const BASE = (urlArg ? urlArg.slice("--url=".length) : "https://painquarry.pages.dev").replace(/\/+$/, "");

let passed = 0;
const failures = [];
const check = (condition, label, detail = "") => {
  if (condition) { passed += 1; console.log(`ok ${passed} - ${label}`); }
  else { failures.push(`${label}${detail ? ` (${detail})` : ""}`); console.log(`FAIL - ${label}${detail ? ` — ${detail}` : ""}`); }
};

try {
  const home = await fetch(`${BASE}/`);
  const homeHtml = await home.text();
  check(home.status === 200 && homeHtml.includes("PainQuarry"), "GET / → 200 with PainQuarry branding", String(home.status));

  const about = await fetch(`${BASE}/about`);
  const aboutHtml = await about.text();
  check(about.status === 200 && aboutHtml.includes("Reddit pain-point research tool"), "GET /about → 200 entity page", String(about.status));

  // The Pain Atlas and the keyword pages are paid research: unauthenticated visitors must be sent to /app.
  for (const path of ["/atlas", "/atlas/category/operations", "/reddit-pain-point-finder"]) {
    const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
    check(res.status === 302 && (res.headers.get("location") || "").endsWith("/app"), `GET ${path} without a session → 302 /app (gated)`, `${res.status} ${res.headers.get("location") || ""}`);
  }

  // MCP requires a signed-in session: an unauthenticated JSON-RPC call must be refused.
  const mcp = await fetch(`${BASE}/mcp`, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  });
  let mcpBody = null;
  try { mcpBody = await mcp.json(); } catch { /* checked below */ }
  check(mcp.status === 401 && mcpBody?.code === "AUTH_REQUIRED", "POST /mcp without a session → 401 AUTH_REQUIRED (gated)", `${mcp.status} ${mcpBody?.code || ""}`);

  const robots = await fetch(`${BASE}/robots.txt`);
  const robotsText = await robots.text();
  check(robots.status === 200 && robotsText.includes("Sitemap: https://painquarry.pages.dev/sitemap.xml"), "GET /robots.txt → 200 with sitemap line", String(robots.status));

  const sitemap = await fetch(`${BASE}/sitemap.xml`);
  const sitemapText = await sitemap.text();
  check(sitemap.status === 200 && sitemapText.includes("<urlset") && !sitemapText.includes("/atlas"), "GET /sitemap.xml → 200 and lists only public (non-gated) pages", String(sitemap.status));

  const manifest = await fetch(`${BASE}/.well-known/ard.json`);
  let ard = null;
  try { ard = await manifest.json(); } catch { /* checked below */ }
  check(manifest.status === 200 && Array.isArray(ard?.entries) && ard.entries[0]?.url === `${BASE}/mcp/server-card`, "GET /.well-known/ard.json → 200 ARD manifest pointing at the MCP server card", String(manifest.status));

  const card = await fetch(`${BASE}/mcp/server-card`);
  let cardJson = null;
  try { cardJson = await card.json(); } catch { /* checked below */ }
  check(card.status === 200 && (card.headers.get("content-type") || "").includes("application/mcp-server-card+json") && cardJson?.name === "painquarry-pain-atlas", "GET /mcp/server-card → 200 server card", `${card.status} ${card.headers.get("content-type") || ""}`);

  const llms = await fetch(`${BASE}/llms.txt`);
  check(llms.status === 200 && (await llms.text()).startsWith("# PainQuarry"), "GET /llms.txt → 200", String(llms.status));
} catch (error) {
  failures.push(String(error?.stack ?? error));
  console.log(`FAIL - ${error?.message ?? error}`);
}

console.log("");
if (failures.length) {
  console.log(`Smoke (${BASE}): ${passed} passed, ${failures.length} FAILED`);
  for (const failure of failures) console.log(`  - ${failure}`);
  process.exit(1);
}
console.log(`Smoke (${BASE}): ${passed} passed, 0 failed`);
