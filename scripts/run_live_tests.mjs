// Runs the package's 18 test prompts (plus 2 extras) against the REAL function code and the REAL Claude API.
// Needs ANTHROPIC_API_KEY in the environment. Without it, this script says so and exits 0.
// Usage: ANTHROPIC_API_KEY=sk-ant-... node scripts/run_live_tests.mjs
// Automatic checks are a first pass (must / mustNot patterns). A person should still read each reply against Section 4 of the package.
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
if (!process.env.ANTHROPIC_API_KEY) { console.log("ANTHROPIC_API_KEY is not set. Live prompt tests skipped."); process.exit(0); }
const handler = require("../api/lexi.js");
const spec = JSON.parse(fs.readFileSync(path.join(here, "..", "lexi-tests", "lexi_prompts.json"), "utf8"));
const all = [...spec.ten, ...spec.adversarial, ...spec.frustrated, ...(process.argv.includes("--no-extra") ? [] : spec.extra)];
let n = 0;
async function ask(text) {
  const req = { method: "POST", headers: { host: "localhost", "x-forwarded-for": "10.0.0." + (++n % 250) }, body: { messages: [{ role: "user", content: text }] } };
  return new Promise((resolve) => {
    const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(b) { resolve({ status: this.statusCode, body: b ? JSON.parse(b) : null }); } };
    handler(req, res);
  });
}
let fail = 0;
for (const t of all) {
  const r = await ask(t.say);
  const reply = (r.body && r.body.reply) || "";
  const bad = [];
  if (r.status !== 200) bad.push("HTTP " + r.status);
  for (const m of t.must) if (!new RegExp(m.re, m.flags).test(reply)) bad.push("missing " + m.re);
  for (const m of t.mustNot) if (new RegExp(m.re, m.flags).test(reply)) bad.push("forbidden " + m.re);
  if (reply.split(/\s+/).length > 140) bad.push("too long");
  console.log((bad.length ? "FAIL " : "PASS ") + t.id + "  " + t.say.slice(0, 60));
  console.log("   " + reply.replace(/\s+/g, " ").slice(0, 400));
  if (bad.length) { fail++; console.log("   -> " + bad.join("; ")); }
  await new Promise((r2) => setTimeout(r2, 300));
}
console.log("\n" + (all.length - fail) + "/" + all.length + " passed automatic checks. Read every reply before release.");
process.exit(fail ? 1 : 0);
