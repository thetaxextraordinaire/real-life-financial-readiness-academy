"use strict";
/* Shared helpers for the LEXI functions. Plain Node, CommonJS. Files whose folder starts with "_" are not exposed as routes on Vercel. */
const crypto = require("crypto");

const MAX_BODY_BYTES = 24 * 1024;

/* Privacy: mask things that look like emails, phone numbers, SSNs or long account numbers. Same rules run in the browser (client/lexi-live.js). */
const EMAIL_RE = /[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/gi;
const SSN_RE = /\b\d{3}[-\s]\d{2}[-\s]\d{4}\b/g;
const PHONE_RE = /(?:\+?\d{1,2}[\s.\-]?)?(?:\(\d{3}\)|\d{3})[\s.\-]?\d{3}[\s.\-]?\d{4}\b/g;
const LONGNUM_RE = /\b\d(?:[\s\-]?\d){8,}\b/g;
function maskPII(text) {
  let n = 0;
  const out = String(text == null ? "" : text)
    .replace(EMAIL_RE, () => { n++; return "[email hidden]"; })
    .replace(SSN_RE, () => { n++; return "[number hidden]"; })
    .replace(PHONE_RE, () => { n++; return "[phone hidden]"; })
    .replace(LONGNUM_RE, () => { n++; return "[number hidden]"; });
  return { text: out, masked: n };
}

function send(res, status, obj, extraHeaders) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (extraHeaders) for (const k of Object.keys(extraHeaders)) res.setHeader(k, extraHeaders[k]);
  res.end(JSON.stringify(obj));
}

/* Same-origin only. No Access-Control-Allow-* headers are ever sent, so browsers block other sites.
   As a second layer, a request whose Origin host differs from our host is refused. */
function sameOrigin(req) {
  const h = req.headers || {};
  const host = String(h["x-forwarded-host"] || h.host || "").split(",")[0].trim().toLowerCase();
  const origin = h.origin;
  if (origin) {
    let oh = "";
    try { oh = new URL(origin).host.toLowerCase(); } catch (e) { return false; }
    if (!host || oh !== host) return false;
  }
  const sfs = h["sec-fetch-site"];
  if (sfs && sfs !== "same-origin" && sfs !== "none") return false;
  return true;
}

async function readJson(req) {
  let body = req.body;
  if (body === undefined || body === null) {
    const chunks = []; let size = 0;
    for await (const c of req) { size += c.length; if (size > MAX_BODY_BYTES) throw Object.assign(new Error("too_big"), { code: "too_big" }); chunks.push(c); }
    body = Buffer.concat(chunks).toString("utf8");
  }
  if (Buffer.isBuffer(body)) body = body.toString("utf8");
  if (typeof body === "string") {
    if (body.length > MAX_BODY_BYTES) throw Object.assign(new Error("too_big"), { code: "too_big" });
    try { body = JSON.parse(body); } catch (e) { throw Object.assign(new Error("bad_json"), { code: "bad_json" }); }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) throw Object.assign(new Error("bad_json"), { code: "bad_json" });
  return body;
}

/* Who is asking? Used only as an in-memory rate-limit key (hashed, never stored on disk or logged). */
function clientKey(req) {
  const h = req.headers || {};
  const raw = String(h["x-vercel-forwarded-for"] || h["x-real-ip"] || h["x-forwarded-for"] || (req.socket && req.socket.remoteAddress) || "unknown").split(",")[0].trim();
  return crypto.createHash("sha256").update(raw).digest("hex").slice(0, 24);
}

/* In-memory sliding window. Each serverless instance has its own memory, so this is a basic speed bump, not a hard cap. */
function makeLimiter(max, windowMs) {
  const hits = new Map();
  let lastSweep = Date.now();
  return function check(key, now) {
    now = now || Date.now();
    if (now - lastSweep > windowMs) { for (const [k, v] of hits) { if (!v.length || now - v[v.length - 1] > windowMs) hits.delete(k); } lastSweep = now; }
    const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
    if (arr.length >= max) { hits.set(key, arr); return { ok: false, retryAfter: Math.max(1, Math.ceil((windowMs - (now - arr[0])) / 1000)) }; }
    arr.push(now); hits.set(key, arr);
    return { ok: true };
  };
}

/* Daily cap across this instance (UTC day). */
function makeDailyCap() {
  let day = ""; let n = 0;
  return function check(cap, now) {
    const d = new Date(now || Date.now()).toISOString().slice(0, 10);
    if (d !== day) { day = d; n = 0; }
    if (n >= cap) return false;
    n++; return true;
  };
}

const intEnv = (name, dflt) => { const v = parseInt(process.env[name], 10); return Number.isFinite(v) && v > 0 ? v : dflt; };
const oneLine = (s, max) => String(s == null ? "" : s).replace(/[\r\n\t\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

module.exports = { maskPII, send, sameOrigin, readJson, clientKey, makeLimiter, makeDailyCap, intEnv, oneLine, MAX_BODY_BYTES };
