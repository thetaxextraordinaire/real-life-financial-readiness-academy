// Stub server for the client test. Serves the tryout (READ ONLY) with the two LEXI client files injected into index.html,
// and the REAL /api handlers with fetch stubbed (no network). Start: node tests/stub-server.mjs [port]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const require = createRequire(import.meta.url);
/* After the merge, the tryout is this repo (index.html at the root) and the chat files live in css/ and js/.
   TRYOUT_DIR still overrides that, and a sibling client/ folder is used when this file is run from the unmerged bundle. */
const TRYOUT = process.env.TRYOUT_DIR || root;
const PORT = +(process.argv[2] || process.env.PORT || 8123);

// Stub fetch: Anthropic and Resend. MODE can be switched at runtime with POST /__mode/<name>
let MODE = "ok"; const seen = { lexi: [], resend: [] };
globalThis.fetch = async (url, opts) => {
  const body = JSON.parse(opts.body);
  if (String(url).includes("anthropic.com")) {
    seen.lexi.push(body);
    if (MODE === "claude-down") return { ok: false, status: 500, json: async () => ({}) };
    const last = body.messages[body.messages.length - 1].content;
    let text = "The Academy is a self-guided course. You can finish at your own pace. Come Build With Us.";
    if (/bonus/i.test(last)) text = "A bonus bought alone costs $46 at checkout. Here is the link: https://main.ailegacycircle.com/payment-link/6b0b6618906a8b62055daa19 All four bonuses are included in the $496 Academy.";
    if (/refund/i.test(last)) text = "I know that may not be what you hoped to hear. There are no refunds. We work to make you happy, and if we can't see eye to eye, we will part ways. Tap Contact the Team and tell us.";
    return { ok: true, status: 200, json: async () => ({ content: [{ type: "text", text }], stop_reason: "end_turn" }) };
  }
  seen.resend.push(body);
  if (MODE === "resend-down") return { ok: false, status: 500, json: async () => ({}) };
  return { ok: true, status: 200, json: async () => ({ id: "stub" }) };
};
process.env.ANTHROPIC_API_KEY = "stub"; process.env.RESEND_API_KEY = "stub";
const lexi = require(path.join(root, "api", "lexi.js")), contact = require(path.join(root, "api", "contact.js"));

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".json": "application/json" };
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, "http://x"); let p = decodeURIComponent(u.pathname);
  if (p.startsWith("/__mode/")) { MODE = p.slice(8); res.end("mode " + MODE); return; }
  if (p === "/__seen") { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(seen)); return; }
  if (p === "/api/lexi") return lexi(req, res);
  if (p === "/api/contact") return contact(req, res);
  const bundleCss = path.join(root, "client", "lexi-live.css"), bundleJs = path.join(root, "client", "lexi-live.js");
  if (p === "/css/lexi-live.css" && fs.existsSync(bundleCss)) { res.setHeader("Content-Type", types[".css"]); return res.end(fs.readFileSync(bundleCss)); }
  if (p === "/js/lexi-live.js" && fs.existsSync(bundleJs)) { res.setHeader("Content-Type", types[".js"]); return res.end(fs.readFileSync(bundleJs)); }
  if (p === "/") p = "/index.html";
  const f = path.join(TRYOUT, p);
  if (!f.startsWith(TRYOUT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.statusCode = 404; return res.end("not found"); }
  let data = fs.readFileSync(f);
  if (p === "/index.html") {
    let html = data.toString("utf8");
    if (!html.includes("lexi-live.css")) html = html.replace("</head>", '<link rel="stylesheet" href="css/lexi-live.css"></head>');
    if (!html.includes("lexi-live.js")) html = html.replace("</body>", '<script src="js/lexi-live.js"><\/script></body>');
    data = Buffer.from(html);
  }
  res.setHeader("Content-Type", types[path.extname(f)] || "application/octet-stream"); res.end(data);
});
server.listen(PORT, "127.0.0.1", () => console.log("stub server on http://127.0.0.1:" + PORT));
