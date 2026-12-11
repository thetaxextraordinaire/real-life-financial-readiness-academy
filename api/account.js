"use strict";
/* Turns on a test enrollment for emails listed in RLRA_TEST_EMAILS.
   Needs SUPABASE_SERVICE_ROLE_KEY. Never log that key. Learners are not written here. */
const { send, sameOrigin, clientKey, makeLimiter } = require("./_lib/common");
const limit = makeLimiter(20, 10 * 60 * 1000);
const URL = process.env.SUPABASE_URL || "https://srgubknzyucpyxirvyqj.supabase.co";
const PUB = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_0BBQvihb8A5FnhursuQtSA_cWVJvR4B";
const COHORT = "8726002a-6abb-4bb6-ac33-03b21ecdbda3";

function allowlist() {
  return String(process.env.RLRA_TEST_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
}

async function sb(path, key, opts) {
  const res = await fetch(URL + path, Object.assign({ headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json", Prefer: "return=representation" } }, opts || {}));
  const text = await res.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch (e) { body = { message: text }; }
  if (!res.ok) throw new Error((body && body.message) || "supabase");
  return body;
}

module.exports = async function account(req, res) {
  if (req.method === "OPTIONS") { res.statusCode = 204; res.end(); return; }
  if (req.method !== "POST") return send(res, 405, { error: "method" });
  if (!sameOrigin(req)) return send(res, 403, { error: "origin" });
  const gate = limit(clientKey(req));
  if (!gate.ok) return send(res, 429, { error: "slow" });
  const auth = String((req.headers.authorization || "")).replace(/^Bearer\s+/i, "");
  if (!auth) return send(res, 401, { error: "signin" });
  let user;
  try { user = await sb("/auth/v1/user", PUB, { headers: { apikey: PUB, Authorization: "Bearer " + auth } }); }
  catch (e) { return send(res, 401, { error: "signin" }); }
  const email = String(user.email || "").toLowerCase();
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!service || !allowlist().includes(email)) return send(res, 200, { ok: true, unlocked: false });
  try {
    const existing = await sb("/rest/v1/enrollments?select=id,status&email=ilike." + encodeURIComponent(email), service);
    if (existing && existing[0]) {
      if (existing[0].status !== "active") await sb("/rest/v1/enrollments?id=eq." + existing[0].id, service, { method: "PATCH", body: JSON.stringify({ status: "active", user_id: user.id, purchaser_user_id: user.id }) });
    } else {
      await sb("/rest/v1/enrollments", service, { method: "POST", body: JSON.stringify({ user_id: user.id, purchaser_user_id: user.id, email: email, cohort_id: COHORT, status: "active", source: "admin", product_name: "Test unlock" }) });
    }
  } catch (e) { return send(res, 200, { ok: true, unlocked: false }); }
  return send(res, 200, { ok: true, unlocked: true });
};
