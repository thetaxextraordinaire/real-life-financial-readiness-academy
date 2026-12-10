"use strict";
/* POST /api/contact  { name, email, topic, message, isAdult, website }  ->  { ok: true }
   Sends one email to the Academy team through Resend. Nothing is stored. */
const C = require("./_lib/common.js");

const TO_DEFAULT = "thetaxextraordinaire@gmail.com";
const TOPICS = ["Question", "Billing", "School or Group", "Something's wrong"];
const EMAIL_OK = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
const limitPerWindow = C.makeLimiter(C.intEnv("CONTACT_RATE_MAX", 5), C.intEnv("CONTACT_RATE_WINDOW_MIN", 60) * 60 * 1000);

function mailto() { return "mailto:" + (process.env.CONTACT_TO || TO_DEFAULT); }

async function handler(req, res) {
  try {
    if (!C.sameOrigin(req)) return C.send(res, 403, { error: "forbidden" });
    if (req.method === "OPTIONS") { res.statusCode = 204; return res.end(); }
    if (req.method !== "POST") return C.send(res, 405, { error: "method_not_allowed" }, { Allow: "POST, OPTIONS" });

    let b;
    try { b = await C.readJson(req); } catch (e) { return C.send(res, e.code === "too_big" ? 413 : 400, { error: e.code || "bad_json" }); }

    /* Honeypot: real people never see this field. Pretend it worked, send nothing. */
    if (typeof b.website === "string" && b.website.trim() !== "") return C.send(res, 200, { ok: true });

    const rl = limitPerWindow(C.clientKey(req));
    if (!rl.ok) return C.send(res, 429, { error: "rate_limited", retryAfter: rl.retryAfter }, { "Retry-After": String(rl.retryAfter) });

    const name = C.oneLine(b.name, 60), email = C.oneLine(b.email, 120), topic = String(b.topic || "");
    const message = String(b.message == null ? "" : b.message).replace(/\u0000/g, "").trim();
    const fields = {};
    if (b.isAdult !== true) fields.isAdult = "An adult 18+, or a parent or guardian, needs to send this form.";
    if (!name) fields.name = "Please add a name. A first name is enough.";
    if (!EMAIL_OK.test(email)) fields.email = "Please add an email so we can write back.";
    if (!TOPICS.includes(topic)) fields.topic = "Please pick a topic.";
    if (message.length < 5) fields.message = "Please write a few words.";
    if (message.length > 1000) fields.message = "Please keep it under 1000 characters.";
    if (Object.keys(fields).length) return C.send(res, 400, { error: "invalid", fields });

    const key = process.env.RESEND_API_KEY;
    if (!key) return C.send(res, 503, { error: "not_configured", mailto: mailto() });

    const from = process.env.CONTACT_FROM || "Academy Contact <onboarding@resend.dev>";
    const text = ["Contact the Team form (Real Life Readiness Academy)", "", "Topic: " + topic, "Name: " + name, "Email: " + email, "Sent by an adult or parent/guardian: yes", "", message].join("\n");
    const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 15000);
    let r;
    try {
      r = await fetch("https://api.resend.com/emails", { method: "POST", signal: ctl.signal,
        headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [process.env.CONTACT_TO || TO_DEFAULT], reply_to: email, subject: C.oneLine("[RLRA] " + topic + " from " + name, 120), text }) });
    } catch (e) {
      console.error("contact: email request failed:", e && e.name);
      return C.send(res, 502, { error: "send_failed", mailto: mailto() });
    } finally { clearTimeout(timer); }
    if (!r.ok) { console.error("contact: email status", r.status); return C.send(res, 502, { error: "send_failed", mailto: mailto() }); }
    return C.send(res, 200, { ok: true });
  } catch (e) {
    console.error("contact: unexpected error:", e && e.name);
    return C.send(res, 500, { error: "server_error", mailto: mailto() });
  }
}

module.exports = handler;
module.exports._test = { TOPICS };
