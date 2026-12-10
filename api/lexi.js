"use strict";
/* POST /api/lexi  { messages: [{ role: "user" | "assistant", content: "..." }] }  ->  { reply: "..." }
   Calls the Anthropic Messages API. Chats are NOT stored and message text is NEVER logged. */
const { SYSTEM_PROMPT } = require("./_lexi/prompt.js");
const C = require("./_lib/common.js");

const API_URL = "https://api.anthropic.com/v1/messages";
const MAX_USER_CHARS = 800;       /* per message */
const MAX_ASSISTANT_CHARS = 1500; /* earlier LEXI replies sent back as context */
const MAX_TURNS = 10;             /* last 10 messages are kept */
const MAX_TOKENS = 400;

/* Same line as the training package fallback, plus the next step. */
const FALLBACK = "I'm having trouble answering right now, and I don't want to guess. Let me connect you with our team. Tap Contact the Team and send us a note.";
const CRISIS_RE = /\b(suicid\w*|kill (?:myself|me)|end (?:my|it all)|want to die|hurt(?:ing)? myself|self[- ]?harm|being abused|abusing me|hits me|not safe)\b/i;
const CRISIS_TEXT = "You matter. If you're in the U.S., you can call or text 988 any time to talk to someone. If you're in danger right now, call 911. Please also tell a trusted adult. You can tap Contact the Team too.";

const limitPerWindow = C.makeLimiter(C.intEnv("LEXI_RATE_MAX", 20), C.intEnv("LEXI_RATE_WINDOW_MIN", 10) * 60 * 1000);
const dailyCap = C.makeDailyCap();

function cleanMessages(input) {
  if (!Array.isArray(input)) return { error: "bad_messages" };
  const out = [];
  for (const m of input.slice(-MAX_TURNS)) {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") return { error: "bad_messages" };
    let text = m.content.replace(/\u0000/g, "").trim();
    if (!text) continue;
    if (m.role === "user") {
      if (text.length > MAX_USER_CHARS) return { error: "too_long" };
      text = C.maskPII(text).text;   /* defense in depth: the browser already masks */
    } else text = text.slice(0, MAX_ASSISTANT_CHARS);
    const last = out[out.length - 1];
    if (last && last.role === m.role) last.content += "\n" + text; else out.push({ role: m.role, content: text });
  }
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return { error: "bad_messages" };
  return { messages: out };
}

function thinkingFor(model) {
  const forced = process.env.LEXI_THINKING;   /* "disabled" | "between_tools" | "none" */
  if (forced === "none") return undefined;
  if (forced === "disabled" || forced === "between_tools") return { type: forced };
  if (/haiku/i.test(model)) return { type: "disabled" };        /* Haiku 5.5 accepts "disabled"; keeps all 400 tokens for the answer */
  if (/sonnet-5-5/i.test(model)) return { type: "between_tools" }; /* Sonnet 5.5 rejects "disabled" */
  return undefined;
}

async function handler(req, res) {
  try {
    if (!C.sameOrigin(req)) return C.send(res, 403, { error: "forbidden" });
    if (req.method === "OPTIONS") { res.statusCode = 204; return res.end(); }
    if (req.method !== "POST") return C.send(res, 405, { error: "method_not_allowed" }, { Allow: "POST, OPTIONS" });

    let body;
    try { body = await C.readJson(req); } catch (e) { return C.send(res, e.code === "too_big" ? 413 : 400, { error: e.code || "bad_json" }); }

    const clean = cleanMessages(body.messages);
    if (clean.error === "too_long") return C.send(res, 400, { error: "too_long", reply: "That message is a bit long for me. Please keep it under " + MAX_USER_CHARS + " characters." });
    if (clean.error) return C.send(res, 400, { error: clean.error });

    const rl = limitPerWindow(C.clientKey(req));
    if (!rl.ok) return C.send(res, 429, { error: "rate_limited", retryAfter: rl.retryAfter, reply: "You're asking fast! Please take a short break and try again in a few minutes." }, { "Retry-After": String(rl.retryAfter) });
    if (!dailyCap(C.intEnv("LEXI_DAILY_CAP", 2000))) return C.send(res, 429, { error: "daily_cap", reply: "LEXI has answered a lot of questions today. Please try again tomorrow, or tap Contact the Team and send us a note." });

    const key = process.env.ANTHROPIC_API_KEY;
    const lastUser = clean.messages[clean.messages.length - 1].content;
    const fallback = CRISIS_RE.test(lastUser) ? CRISIS_TEXT : FALLBACK;
    if (!key) return C.send(res, 503, { error: "not_configured", reply: fallback });

    const model = process.env.LEXI_MODEL || "claude-haiku-5-5";
    const payload = {
      model, max_tokens: MAX_TOKENS,
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      messages: clean.messages
    };
    const th = thinkingFor(model); if (th) payload.thinking = th;

    const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), C.intEnv("LEXI_TIMEOUT_MS", 22000));
    let r;
    try {
      r = await fetch(API_URL, { method: "POST", signal: ctl.signal,
        headers: { "x-api-key": key, "anthropic-version": process.env.ANTHROPIC_VERSION || "2026-10-21", "content-type": "application/json" },
        body: JSON.stringify(payload) });
    } catch (e) {
      console.error("lexi: upstream request failed:", e && e.name);   /* never log message content */
      return C.send(res, 502, { error: "upstream_unreachable", reply: fallback });
    } finally { clearTimeout(timer); }

    if (!r.ok) {
      console.error("lexi: upstream status", r.status);
      return C.send(res, r.status === 429 ? 503 : 502, { error: "upstream_error", reply: fallback });
    }
    let data; try { data = await r.json(); } catch (e) { return C.send(res, 502, { error: "upstream_bad_json", reply: fallback }); }
    const text = Array.isArray(data.content) ? data.content.filter((b) => b && b.type === "text" && typeof b.text === "string").map((b) => b.text).join("\n").trim() : "";
    if (!text || data.stop_reason === "refusal") return C.send(res, 200, { reply: fallback, fallback: true });
    return C.send(res, 200, { reply: text.slice(0, 2000) });
  } catch (e) {
    console.error("lexi: unexpected error:", e && e.name);
    return C.send(res, 500, { error: "server_error", reply: FALLBACK });
  }
}

module.exports = handler;
module.exports._test = { cleanMessages, thinkingFor, FALLBACK, CRISIS_TEXT, MAX_USER_CHARS };
