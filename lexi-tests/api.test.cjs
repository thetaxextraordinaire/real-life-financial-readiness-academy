// Local tests for /api/lexi and /api/contact with fetch stubbed (no network, no real keys).
// Run: node tests/api.test.cjs
"use strict";
const assert = require("assert");
const path = require("path");
const lexi = require("../api/lexi.js");
const contact = require("../api/contact.js");
const C = require("../api/_lib/common.js");

let pass = 0, fail = 0; const failures = [];
const calls = [];                 // every stubbed upstream call, so we can inspect what would be sent
let stub = null;                  // function(url, opts) -> { status, json }
global.fetch = async (url, opts) => {
  calls.push({ url, opts, body: opts && opts.body ? JSON.parse(opts.body) : null });
  const r = await stub(url, opts);
  return { ok: r.status >= 200 && r.status < 300, status: r.status, json: async () => r.json };
};
const logs = []; const origErr = console.error; console.error = (...a) => logs.push(a.join(" "));

let ipn = 100;
function call(handler, { method = "POST", body, headers = {}, ip } = {}) {
  const req = { method, headers: Object.assign({ host: "academy.test", "x-forwarded-for": ip || "9.9.9." + (++ipn) }, headers), body };
  return new Promise((resolve) => {
    const res = { headers: {}, statusCode: 200, setHeader(k, v) { this.headers[k.toLowerCase()] = v; }, end(b) { resolve({ status: this.statusCode, headers: this.headers, body: b ? JSON.parse(b) : null }); } };
    handler(req, res);
  });
}
async function t(name, fn) {
  try { calls.length = 0; await fn(); pass++; console.log("  PASS " + name); }
  catch (e) { fail++; failures.push(name); console.log("  FAIL " + name + "\n       " + (e && e.message)); }
}
const ok200 = (text) => ({ status: 200, json: { content: [{ type: "text", text }], stop_reason: "end_turn" } });
const user = (c) => ({ role: "user", content: c });

(async () => {
  console.log("/api/lexi");
  process.env.ANTHROPIC_API_KEY = "test-key";
  delete process.env.LEXI_MODEL;

  await t("happy path: reply returned, request shape is right", async () => {
    stub = () => ok200("Hello from LEXI");
    const r = await call(lexi, { body: { messages: [user("What is the Academy?")] } });
    assert.strictEqual(r.status, 200); assert.strictEqual(r.body.reply, "Hello from LEXI");
    const c = calls[0]; assert.strictEqual(c.url, "https://api.anthropic.com/v1/messages");
    assert.strictEqual(c.opts.headers["x-api-key"], "test-key");
    assert.strictEqual(c.body.model, "claude-haiku-5-5"); assert.strictEqual(c.body.max_tokens, 400);
    assert.deepStrictEqual(c.body.thinking, { type: "disabled" });
    assert.ok(!("temperature" in c.body) && !("top_p" in c.body));
    const sys = c.body.system[0].text; assert.ok(sys.includes("You are LEXI") && !sys.includes("{{LEXI_KB_JSON}}") && sys.includes('"KB15"'));
    assert.ok(sys.includes("$46") && !sys.includes("$146"));
    assert.strictEqual(r.headers["access-control-allow-origin"], undefined);
  });
  await t("LEXI_MODEL env is used; sonnet-5-5 gets between_tools", async () => {
    process.env.LEXI_MODEL = "claude-sonnet-5-5"; stub = () => ok200("ok");
    await call(lexi, { body: { messages: [user("hi")] } });
    assert.strictEqual(calls[0].body.model, "claude-sonnet-5-5"); assert.deepStrictEqual(calls[0].body.thinking, { type: "between_tools" });
    delete process.env.LEXI_MODEL;
  });
  await t("only the last 10 turns are sent, and the first is a user turn", async () => {
    stub = () => ok200("ok"); const msgs = [];
    for (let i = 0; i < 8; i++) { msgs.push(user("q" + i)); msgs.push({ role: "assistant", content: "a" + i }); }
    msgs.push(user("final"));
    const r = await call(lexi, { body: { messages: msgs } }); assert.strictEqual(r.status, 200);
    const sent = calls[0].body.messages; assert.ok(sent.length <= 10); assert.strictEqual(sent[0].role, "user"); assert.strictEqual(sent[sent.length - 1].content, "final");
  });
  await t("emails and phone numbers are masked before they reach Claude", async () => {
    stub = () => ok200("ok");
    await call(lexi, { body: { messages: [user("mail me at kid@example.com or call 313-555-0142, ssn 123-45-6789")] } });
    const sent = calls[0].body.messages[0].content;
    assert.ok(!/example\.com|313-555|6789/.test(sent), sent); assert.ok(sent.includes("[email hidden]") && sent.includes("[phone hidden]"));
  });
  await t("too-long input (801 chars) is rejected with 400 and nothing is sent upstream", async () => {
    stub = () => ok200("no");
    const r = await call(lexi, { body: { messages: [user("x".repeat(801))] } });
    assert.strictEqual(r.status, 400); assert.strictEqual(r.body.error, "too_long"); assert.strictEqual(calls.length, 0);
    const r2 = await call(lexi, { body: { messages: [user("x".repeat(800))] } }); assert.strictEqual(r2.status, 200);
  });
  await t("bad input: no messages, wrong roles, last turn not from the user", async () => {
    for (const body of [{}, { messages: [] }, { messages: [{ role: "system", content: "x" }] }, { messages: [{ role: "assistant", content: "hi" }] }, { messages: "hello" }]) {
      const r = await call(lexi, { body }); assert.strictEqual(r.status, 400, JSON.stringify(body));
    }
  });
  await t("missing ANTHROPIC_API_KEY returns 503 with a friendly fallback", async () => {
    delete process.env.ANTHROPIC_API_KEY;
    const r = await call(lexi, { body: { messages: [user("hi")] } });
    assert.strictEqual(r.status, 503); assert.strictEqual(r.body.error, "not_configured"); assert.ok(/Contact the Team/.test(r.body.reply)); assert.strictEqual(calls.length, 0);
    const c = await call(lexi, { body: { messages: [user("I want to die")] } }); assert.ok(/988/.test(c.body.reply), "crisis text on fallback");
    process.env.ANTHROPIC_API_KEY = "test-key";
  });
  await t("rate limit: the 21st message in 10 minutes from one IP gets 429", async () => {
    stub = () => ok200("ok"); let last;
    for (let i = 0; i < 20; i++) { last = await call(lexi, { ip: "7.7.7.7", body: { messages: [user("hi " + i)] } }); assert.strictEqual(last.status, 200, "msg " + i); }
    last = await call(lexi, { ip: "7.7.7.7", body: { messages: [user("one more")] } });
    assert.strictEqual(last.status, 429); assert.strictEqual(last.body.error, "rate_limited"); assert.ok(last.headers["retry-after"]);
    const other = await call(lexi, { ip: "7.7.7.8", body: { messages: [user("hi")] } }); assert.strictEqual(other.status, 200);
  });
  await t("daily cap env: stops with 429 once the cap is reached", async () => {
    // fresh module so the daily counter starts at zero
    delete require.cache[require.resolve("../api/lexi.js")]; delete require.cache[require.resolve("../api/_lib/common.js")];
    process.env.LEXI_DAILY_CAP = "2"; const fresh = require("../api/lexi.js"); stub = () => ok200("ok");
    const a = await call(fresh, { body: { messages: [user("1")] } }), b = await call(fresh, { body: { messages: [user("2")] } }), c = await call(fresh, { body: { messages: [user("3")] } });
    assert.deepStrictEqual([a.status, b.status, c.status], [200, 200, 429]); assert.strictEqual(c.body.error, "daily_cap"); delete process.env.LEXI_DAILY_CAP;
  });
  await t("upstream error / network failure / empty answer -> friendly fallback, no crash", async () => {
    stub = () => ({ status: 500, json: {} }); let r = await call(lexi, { body: { messages: [user("hi")] } });
    assert.strictEqual(r.status, 502); assert.ok(r.body.reply.includes("connect you with our team"));
    stub = () => { throw new Error("boom"); }; r = await call(lexi, { body: { messages: [user("hi")] } }); assert.strictEqual(r.status, 502); assert.ok(r.body.reply);
    stub = () => ({ status: 200, json: { content: [], stop_reason: "end_turn" } }); r = await call(lexi, { body: { messages: [user("hi")] } });
    assert.strictEqual(r.status, 200); assert.strictEqual(r.body.fallback, true);
  });
  await t("message text is never logged", async () => {
    logs.length = 0; stub = () => ({ status: 500, json: {} });
    await call(lexi, { body: { messages: [user("SECRETWORD-12345 hello")] } }); assert.ok(logs.length > 0); assert.ok(!logs.join("\n").includes("SECRETWORD"));
  });
  await t("same-origin only: other Origin is 403, same Origin passes, no CORS headers ever", async () => {
    stub = () => ok200("ok");
    let r = await call(lexi, { headers: { origin: "https://evil.example" }, body: { messages: [user("hi")] } }); assert.strictEqual(r.status, 403);
    r = await call(lexi, { headers: { origin: "https://academy.test" }, body: { messages: [user("hi")] } }); assert.strictEqual(r.status, 200);
    r = await call(lexi, { headers: { "sec-fetch-site": "cross-site" }, body: { messages: [user("hi")] } }); assert.strictEqual(r.status, 403);
    r = await call(lexi, { method: "OPTIONS" }); assert.strictEqual(r.status, 204); assert.strictEqual(r.headers["access-control-allow-origin"], undefined);
    r = await call(lexi, { method: "GET" }); assert.strictEqual(r.status, 405);
  });
  await t("JSON string body and an oversized body are handled", async () => {
    stub = () => ok200("ok"); let r = await call(lexi, { body: JSON.stringify({ messages: [user("hi")] }) }); assert.strictEqual(r.status, 200);
    r = await call(lexi, { body: JSON.stringify({ messages: [user("hi")], pad: "x".repeat(30000) }) }); assert.strictEqual(r.status, 413);
    r = await call(lexi, { body: "{not json" }); assert.strictEqual(r.status, 400);
  });

  console.log("/api/contact");
  process.env.RESEND_API_KEY = "re_test"; delete process.env.CONTACT_FROM;
  const good = { name: "Pat", email: "pat@example.com", topic: "Billing", message: "I need help with my order.", isAdult: true, website: "" };
  await t("happy path: Resend is called with the right to/from/reply_to", async () => {
    stub = () => ({ status: 200, json: { id: "1" } });
    const r = await call(contact, { body: good }); assert.strictEqual(r.status, 200); assert.strictEqual(r.body.ok, true);
    const c = calls[0]; assert.strictEqual(c.url, "https://api.resend.com/emails"); assert.strictEqual(c.opts.headers.Authorization, "Bearer re_test");
    assert.deepStrictEqual(c.body.to, ["thetaxextraordinaire@gmail.com"]); assert.ok(c.body.from.includes("onboarding@resend.dev")); assert.strictEqual(c.body.reply_to, "pat@example.com");
    assert.ok(c.body.text.includes("Topic: Billing") && c.body.text.includes("I need help"));
  });
  await t("CONTACT_FROM env is used", async () => {
    process.env.CONTACT_FROM = "Academy <help@ailegacycircle.com>"; stub = () => ({ status: 200, json: {} });
    await call(contact, { body: good }); assert.strictEqual(calls[0].body.from, "Academy <help@ailegacycircle.com>"); delete process.env.CONTACT_FROM;
  });
  await t("missing RESEND_API_KEY returns 503 with a mailto fallback", async () => {
    delete process.env.RESEND_API_KEY; const r = await call(contact, { body: good });
    assert.strictEqual(r.status, 503); assert.strictEqual(r.body.error, "not_configured"); assert.strictEqual(r.body.mailto, "mailto:thetaxextraordinaire@gmail.com"); assert.strictEqual(calls.length, 0);
    process.env.RESEND_API_KEY = "re_test";
  });
  await t("validation: bad email, short message, bad topic, not an adult, name missing", async () => {
    stub = () => ({ status: 200, json: {} });
    const bad = [{ email: "nope" }, { message: "hi" }, { topic: "Other" }, { isAdult: false }, { name: "  " }, { message: "x".repeat(1001) }];
    for (const patch of bad) { const r = await call(contact, { body: Object.assign({}, good, patch) }); assert.strictEqual(r.status, 400, JSON.stringify(patch)); assert.ok(r.body.fields); }
    assert.strictEqual(calls.length, 0);
  });
  await t("honeypot: filled field is silently dropped (200, nothing sent)", async () => {
    stub = () => ({ status: 200, json: {} }); const r = await call(contact, { body: Object.assign({}, good, { website: "http://spam" }) });
    assert.strictEqual(r.status, 200); assert.strictEqual(calls.length, 0);
  });
  await t("rate limit: 6th contact from one IP in an hour gets 429", async () => {
    stub = () => ({ status: 200, json: {} }); let r;
    for (let i = 0; i < 5; i++) { r = await call(contact, { ip: "6.6.6.6", body: good }); assert.strictEqual(r.status, 200); }
    r = await call(contact, { ip: "6.6.6.6", body: good }); assert.strictEqual(r.status, 429);
  });
  await t("Resend failure returns 502 with mailto fallback; header injection is flattened", async () => {
    stub = () => ({ status: 500, json: {} }); let r = await call(contact, { body: good }); assert.strictEqual(r.status, 502); assert.ok(r.body.mailto);
    stub = () => ({ status: 200, json: {} }); await call(contact, { body: Object.assign({}, good, { name: "Pat\r\nBcc: evil@x.com" }) });
    assert.ok(!/[\r\n]/.test(calls[calls.length - 1].body.subject));
  });
  await t("cross-origin contact is refused", async () => { const r = await call(contact, { headers: { origin: "https://evil.example" }, body: good }); assert.strictEqual(r.status, 403); });

  console.log("privacy mask");
  await t("maskPII catches emails, phones, SSNs and long numbers but leaves prices alone", () => {
    const m = C.maskPII("a@b.co 313.555.0142 (313) 555-0142 123-45-6789 4111 1111 1111 1111 and $496 or week 3");
    assert.strictEqual(m.masked, 5); assert.ok(m.text.includes("$496") && m.text.includes("week 3"));
  });
  await t("client and server masks agree (shared vectors)", () => {
    const src = require("fs").readFileSync(path.join(__dirname, "..", "js", "lexi-live.js"), "utf8");
    const m = src.match(/function maskPII[\s\S]*?\n}\n/); const reLines = src.match(/var EMAIL_RE[^\n]*\n[^\n]*\n/)[0];
    const clientMask = new Function(reLines + m[0] + "; return maskPII;")();
    for (const s of ["x@y.com", "call 313-555-0142 now", "ssn 123-45-6789", "card 4111 1111 1111 1111", "I paid $496 on day 12", "Week 7, age 13-17"]) assert.deepStrictEqual(clientMask(s), C.maskPII(s), s);
  });

  console.error = origErr;
  console.log("\n" + pass + " passed, " + fail + " failed");
  if (fail) { console.log("FAILED: " + failures.join("; ")); process.exit(1); }
})();
