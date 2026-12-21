/* Light accounts. The adult signs in with an email link. A child does not get a login.
   A learner row stores a first name and an age range only. It is never sent to a CRM. */
(function () {
"use strict";
const R = window.RLRA;
const SB_URL = "https://srgubknzyucpyxirvyqj.supabase.co";
const SB_KEY = "sb_publishable_0BBQvihb8A5FnhursuQtSA_cWVJvR4B";
const SESS = "rlra_auth_session";
const AGES = [13, 18, 23, 28, 33, 38, 43, 48, 53, 58, 63, 68, 73, 78, 83, 88];
const A = { status: "loading", email: "", session: null, user: null, householdId: null, learners: [], learnerId: null, active: false, who: "", phase: "who", which: "me", name: "", age: null, consent: false, err: "", busy: false };
let timer = 0;

function headers(token) {
  const h = { apikey: SB_KEY, Authorization: "Bearer " + (token || SB_KEY), "Content-Type": "application/json" };
  return h;
}
async function authFetch(path, opts) {
  const res = await fetch(SB_URL + "/auth/v1" + path, opts);
  const text = await res.text();
  let body = {};
  try { body = text ? JSON.parse(text) : {}; } catch (e) { body = { msg: text }; }
  if (!res.ok) throw new Error(body.msg || body.error_description || body.message || "auth");
  return body;
}
function readSession() {
  try { return JSON.parse(localStorage.getItem(SESS) || "null"); } catch (e) { return null; }
}
function writeSession(s) {
  A.session = s;
  try { if (s) localStorage.setItem(SESS, JSON.stringify(s)); else localStorage.removeItem(SESS); } catch (e) { /* private mode */ }
}
async function refresh() {
  const s = A.session;
  if (!s || !s.refresh_token) return null;
  const body = await authFetch("/token?grant_type=refresh_token", { method: "POST", headers: headers(), body: JSON.stringify({ refresh_token: s.refresh_token }) });
  writeSession({ access_token: body.access_token, refresh_token: body.refresh_token, expires_at: Date.now() + (body.expires_in || 3600) * 1000 });
  return A.session;
}
async function token() {
  const s = A.session;
  if (!s) return null;
  if (s.expires_at && s.expires_at < Date.now() + 60000) await refresh();
  return A.session && A.session.access_token;
}
async function rest(path, opts) {
  const t = await token();
  if (!t) throw new Error("signed out");
  opts = opts || {};
  const h = Object.assign(headers(t), { Prefer: "return=representation" }, opts.headers || {});
  const res = await fetch(SB_URL + "/rest/v1/" + path, { method: opts.method || "GET", body: opts.body, headers: h });
  const text = await res.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch (e) { body = text; }
  if (!res.ok) throw new Error((body && (body.message || body.hint)) || "save");
  return body;
}
function captureHash() {
  const q = new URLSearchParams((location.hash || "").replace(/^#/, ""));
  const access = q.get("access_token");
  if (!access) return false;
  writeSession({ access_token: access, refresh_token: q.get("refresh_token"), expires_at: Date.now() + (parseInt(q.get("expires_in") || "3600", 10) * 1000) });
  history.replaceState(null, "", location.pathname + location.search);
  return true;
}
async function loadUser() {
  const t = await token();
  if (!t) { A.user = null; return; }
  A.user = await authFetch("/user", { headers: headers(t) });
}
function hasProgress(s) {
  if (!s) return false;
  if (s.pre && s.pre.done) return true;
  if (s.name) return true;
  if (s.weeks && Object.keys(s.weeks).length) return true;
  if (s.kcheck && Object.keys(s.kcheck).length) return true;
  if (s.mast && Object.keys(s.mast).length) return true;
  if (s.days && Object.keys(s.days).length) return true;
  return false;
}
function cacheKey(id) { return "rlra_learner_" + id; }
function readCache(id) {
  try { return JSON.parse(localStorage.getItem(cacheKey(id)) || "null"); } catch (e) { return null; }
}
function writeCache(id, state) {
  try { localStorage.setItem(cacheKey(id), JSON.stringify(state)); } catch (e) { /* full */ }
}
async function pullProgress(id) {
  const rows = await rest("learner_progress?learner_id=eq." + id + "&select=state");
  return rows && rows[0] ? rows[0].state : null;
}
async function pushProgress(id, state) {
  const body = { learner_id: id, state: state, updated_at: new Date().toISOString() };
  await rest("learner_progress?on_conflict=learner_id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(body) });
}
async function ensureHousehold() {
  const uid = A.user.id;
  let rows = await rest("households?purchaser_user_id=eq." + uid + "&select=id");
  if (rows && rows[0]) { A.householdId = rows[0].id; return; }
  rows = await rest("households", { method: "POST", body: JSON.stringify({ purchaser_user_id: uid }) });
  A.householdId = rows[0].id;
  await rest("household_members", { method: "POST", body: JSON.stringify({ household_id: A.householdId, user_id: uid, relationship: "purchaser" }) });
}
async function loadLearners() {
  A.learners = await rest("learner_profiles?household_id=eq." + A.householdId + "&select=id,first_name,age_band,consent_at&order=created_at.asc") || [];
}
async function enrollmentActive() {
  try {
    await fetch("/api/account", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + (await token()) } });
  } catch (e) { /* the allowlist helper is optional until the server key is set */ }
  const uid = A.user.id;
  const rows = await rest("enrollments?select=status&or=(user_id.eq." + uid + ",purchaser_user_id.eq." + uid + ")");
  A.active = !!(rows || []).some((r) => r.status === "active");
}
async function adopt(learner) {
  A.learnerId = learner.id;
  try { localStorage.setItem("rlra_current_learner", learner.id); } catch (e) { /* ignore */ }
  const remote = await pullProgress(learner.id);
  const local = readCache(learner.id);
  const device = R.store.load().state;
  const flag = "rlra_merged_" + learner.id;
  let next = remote;
  let merged = false;
  try { merged = localStorage.getItem(flag) === "1"; } catch (e) { merged = false; }
  if (!merged && !hasProgress(remote) && hasProgress(device)) { next = device; try { await pushProgress(learner.id, device); } catch (e) { /* retry on the next save */ } }
  else if (!next && local) next = local;
  try { localStorage.setItem(flag, "1"); } catch (e) { /* ignore */ }
  const fresh = R.store.normalize(next || device);
  fresh.name = learner.first_name;
  fresh.age = learner.age_band;
  if (typeof fresh.discOK !== "string") fresh.discOK = device.discOK;
  writeCache(learner.id, fresh);
  R.store.save(fresh);
  return fresh;
}
async function boot() {
  try {
    captureHash();
    A.session = readSession();
    if (!A.session) {
      if (previewBuild() && /(?:^|[?&])preview=1(?:&|$)/.test(location.search)) { enterGuest(); return; }
      try { const sent = sessionStorage.getItem("rlra_link_sent"); if (sent) { A.email = sent; A.status = "sent"; return; } } catch (e) { /* ignore */ }
      A.status = "out"; return;
    }
    await loadUser();
    await ensureHousehold();
    await enrollmentActive();
    await loadLearners();
    const want = localStorage.getItem("rlra_current_learner");
    const learner = A.learners.find((l) => l.id === want) || A.learners[0];
    if (!learner) { A.status = "setup"; A.phase = "who"; return; }
    const state = await adopt(learner);
    if (!A.active && previewBuild()) { window.RLRA_GUEST = true; A.status = "ready"; return state; }
    A.status = A.active ? "ready" : "locked";
    return state;
  } catch (e) {
    R.log.warn("account", e && e.message);
    A.err = "We could not open your account. Try the link again.";
    A.status = A.session ? "locked" : "out";
  }
}
function sendLink() {
  const email = String(A.email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { A.err = "Type a real email address."; return; }
  A.busy = true; A.err = "";
  const back = location.origin + location.pathname;
  authFetch("/otp?redirect_to=" + encodeURIComponent(back), { method: "POST", headers: headers(), body: JSON.stringify({ email: email, create_user: true }) })
    .then(() => { A.status = "sent"; A.busy = false; try { sessionStorage.setItem("rlra_link_sent", email); } catch (e) { /* ignore */ } if (window.RLRA_render) window.RLRA_render(); })
    .catch(() => { A.busy = false; A.err = "We could not send the link. Check the email and try again."; if (window.RLRA_render) window.RLRA_render(); });
}
function signOut() {
  const s = A.session;
  writeSession(null);
  A.status = "out"; A.user = null; A.learners = []; A.learnerId = null; A.active = false;
  if (s && s.access_token) fetch(SB_URL + "/auth/v1/logout", { method: "POST", headers: headers(s.access_token) }).catch(() => {});
  location.reload();
}
function previewBuild() {
  try {
    const host = location.hostname;
    if (host === "real-life-financial-readiness-acade.vercel.app") return false;
    return host === "localhost" || host === "127.0.0.1" || /\.vercel\.app$/.test(host);
  } catch (e) { return false; }
}
function enterGuest(name) {
  window.RLRA_GUEST = true;
  A.status = "ready";
  A.active = true;
  A.busy = false;
  A.err = "";
  const fresh = R.store.normalize(R.store.load().state);
  if (name) fresh.name = name;
  if (AGES.includes(A.age)) fresh.age = A.age;
  if (typeof fresh.discOK !== "string") fresh.discOK = R.store.today();
  R.store.save(fresh);
  if (window.RLRA_applyState) window.RLRA_applyState(fresh);
}
function finishLearner(learner, state) {
  if (!A.learners.some((l) => l.id === learner.id)) A.learners.push(learner);
  if (A.who === "both" && A.which === "me") {
    A.which = "child"; A.name = ""; A.age = null; A.consent = false; A.phase = "learner"; A.busy = false; A.err = "";
    if (window.RLRA_render) window.RLRA_render();
    return;
  }
  if (!A.active && previewBuild()) { if (state) R.store.save(state); enterGuest(learner.first_name); return; }
  A.status = A.active ? "ready" : "locked";
  A.busy = false; A.err = "";
  if (window.RLRA_applyState) window.RLRA_applyState(state);
}
async function saveLearner() {
  const name = String(A.name || "").trim().slice(0, 40);
  if (!name || !AGES.includes(A.age)) { A.err = "Add a first name and an age range."; if (window.RLRA_render) window.RLRA_render(); return; }
  if (A.age === 13 && !A.consent) { A.err = "A parent needs to say this is OK."; if (window.RLRA_render) window.RLRA_render(); return; }
  A.busy = true; A.err = "";
  if (window.RLRA_render) window.RLRA_render();
  try {
    let learner = null;
    let reused = false;
    if (A.householdId) {
      try { await loadLearners(); } catch (e) { /* use what we already have */ }
      learner = A.learners.find((l) => l.first_name === name && Number(l.age_band) === A.age) || null;
      reused = !!learner;
    }
    if (!learner) {
      const made = await rest("learner_profiles", { method: "POST", body: JSON.stringify({ household_id: A.householdId, first_name: name, age_band: A.age, consent_at: A.age === 13 ? new Date().toISOString() : null }) });
      learner = Array.isArray(made) ? made[0] : made;
    }
    if (!learner || !learner.id) throw new Error("no learner");
    if (A.age === 13 && !(reused && learner.consent_at)) {
      try {
        await rest("consents", { method: "POST", body: JSON.stringify({ learner_profile_id: learner.id, parent_user_id: A.user.id, parent_email: A.user.email, type: "minor_participation", version: "2026-12-11", status: "granted", granted_at: new Date().toISOString(), method: "checkbox" }) });
        learner.consent_at = new Date().toISOString();
      } catch (e) { /* the learner row already records consent_at */ }
    }
    try {
      const profile = { learner_for: A.who === "me" ? "self" : "student", onboarded_at: new Date().toISOString() };
      if (A.who === "me") profile.first_name = name;
      await rest("profiles?id=eq." + A.user.id, { method: "PATCH", body: JSON.stringify(profile) });
    } catch (e) { /* profile bookkeeping must not block the lesson */ }
    if (A.who === "both" && A.which === "me") { finishLearner(learner, null); return; }
    const state = await adopt(learner);
    finishLearner(learner, state);
  } catch (e) {
    if (previewBuild()) { enterGuest(name); return; }
    A.busy = false;
    A.err = "We could not reach the Academy just now. Your name is still here. Tap Save this learner again.";
    if (window.RLRA_render) window.RLRA_render();
  }
}
function previewSkip() {
  if (!previewBuild()) return [];
  return [{ label: "Preview without signing in", fn: () => { enterGuest(); } }];
}
function screen() {
  if (window.RLRA_GUEST) return null;
  if (A.status === "loading") return { title: "One moment", kicker: "Account", env: "river", html: '<h1>One moment</h1><p>LEXI is opening your place.</p>', main: { label: "Please wait", disabled: true, fn: () => {} } };
  if (!A.session || A.status === "out" || A.status === "sent") {
    if (A.status === "sent") return { title: "Check your email", kicker: "Account", env: "river", html: '<h1>Check your email</h1><p>We sent a sign-in link to <b>' + String(A.email).replace(/[&<>"']/g, "") + '</b>. Open it on this device. The link brings you back here.</p>' + (A.err ? '<p class="fb-no">' + A.err + "</p>" : "") + '<p class="instr">The link expires. You can send another one.</p>', main: { label: "Use a different email", fn: () => { A.status = "out"; A.err = ""; try { sessionStorage.removeItem("rlra_link_sent"); } catch (e) { /* ignore */ } if (window.RLRA_render) window.RLRA_render(); } }, links: previewSkip() };
    return { title: "Sign in", kicker: "Account", env: "river", html: '<h1>Sign in</h1><p>Type the email for the adult who bought the Academy, or a parent. We will send a link. There is no password.</p><label class="f" for="em">Email</label><input class="txt" id="em" type="email" autocomplete="email" inputmode="email" value="' + String(A.email).replace(/"/g, "&quot;") + '">' + (A.err ? '<p class="fb-no">' + A.err + "</p>" : "") + '<p class="instr">Use the inbox you can open.</p>', main: { label: A.busy ? "Sending…" : "Send my link", disabled: A.busy, fn: () => { const el = document.getElementById("em"); A.email = el ? el.value : A.email; sendLink(); } }, links: previewSkip(), bind: (root) => { const el = root.querySelector("#em"); if (el) el.oninput = () => { A.email = el.value; A.err = ""; }; } };
  }
  if (!A.learners.length || A.status === "setup") {
    if (A.phase === "who") return { title: "Who is learning?", kicker: "Account", env: "river", html: '<h1>Who is learning?</h1><div class="opts">' + [["me", "Me"], ["child", "My child"], ["both", "Both"]].map(([id, label]) => '<button class="opt" data-who="' + id + '" aria-pressed="' + (A.who === id) + '">' + label + "</button>").join("") + "</div>" + (A.err ? '<p class="fb-no">' + A.err + "</p>" : "") + '<p class="instr">Pick one.</p>', main: { label: "Continue", disabled: !A.who, fn: () => { A.phase = "learner"; A.which = A.who === "child" ? "child" : "me"; if (window.RLRA_render) window.RLRA_render(); } }, bind: (root) => root.querySelectorAll("[data-who]").forEach((b) => b.onclick = () => { A.who = b.dataset.who; if (window.RLRA_render) window.RLRA_render(); }) };
    const minor = A.age === 13;
    const ageGrid = '<div class="opts age-grid">' + AGES.map((a) => '<button type="button" class="opt" data-age="' + a + '" aria-pressed="' + (A.age === a) + '">' + (a >= 88 ? "88–93+" : a + "–" + (a + 4)) + "</button>").join("") + "</div>";
    const parent = minor ? '<button type="button" class="opt" id="okparent" aria-pressed="' + A.consent + '">A parent says this is OK for this child.</button>' : "";
    return { title: "Learner", kicker: "Account", env: "river", html: '<h1>' + (A.which === "child" ? "Your child" : "The learner") + '</h1><p>First name or a nickname only.</p><label class="f" for="ln">First name</label><input class="txt" id="ln" maxlength="40" value="' + String(A.name).replace(/"/g, "&quot;") + '"><p><b>Age range</b></p>' + ageGrid + parent + (A.err ? '<p class="fb-no">' + A.err + "</p>" : "") + '<p class="instr">' + (minor && !A.consent ? "A parent needs to say this is OK." : "Tap Save this learner.") + "</p>", main: { label: A.busy ? "Saving…" : "Save this learner", disabled: A.busy || !AGES.includes(A.age) || (minor && !A.consent), fn: () => { const el = document.getElementById("ln"); A.name = el ? el.value : A.name; saveLearner(); } }, bind: (root) => { const el = root.querySelector("#ln"); if (el) el.oninput = () => { A.name = el.value; A.err = ""; }; root.querySelectorAll("[data-age]").forEach((b) => b.onclick = () => { A.age = +b.dataset.age; if (A.age !== 13) A.consent = false; A.err = ""; if (window.RLRA_render) window.RLRA_render(); }); const c = root.querySelector("#okparent"); if (c) c.onclick = () => { A.consent = !A.consent; A.err = ""; if (window.RLRA_render) window.RLRA_render(); }; } };
  }
  if (!A.active || A.status === "locked") return { title: "Not unlocked yet", kicker: "Account", env: "river", html: '<h1>Your Academy isn\'t unlocked yet</h1><p>This sign-in works. The lessons open after the Academy is unlocked for this email.</p><p>Questions? Write to <a href="mailto:thetaxextraordinaire@gmail.com">thetaxextraordinaire@gmail.com</a>.</p><p class="instr">You can sign out and try another email.</p>', main: { label: "Sign out", fn: signOut }, links: previewSkip() };
  return null;
}
function onSave(state) {
  if (A.status !== "ready" || !A.learnerId || window.RLRA_GUEST) return;
  writeCache(A.learnerId, state);
  clearTimeout(timer);
  timer = setTimeout(() => { pushProgress(A.learnerId, state).catch((e) => R.log.warn("sync", e && e.message)); }, 800);
}
function homeLinks() {
  if (!A.session || A.status !== "ready") return [];
  const links = A.learners.filter((l) => l.id !== A.learnerId).map((l) => ({ label: "Switch to " + l.first_name, fn: () => { adopt(l).then((state) => { if (window.RLRA_applyState) window.RLRA_applyState(state); }); } }));
  links.push({ label: "Sign out", fn: signOut });
  return links;
}
R.account = { screen, onSave, homeLinks, signOut, start: boot, status: () => A.status, preview: (kind) => {
  if (!/[?&]rlra_shot=1(?:&|$)/.test(location.search)) return;
  A.err = ""; A.busy = false;
  if (kind === "sent") { A.status = "sent"; A.email = "parent@example.com"; A.session = null; }
  else if (kind === "setup") { A.status = "setup"; A.phase = "who"; A.who = ""; A.session = { access_token: "shot" }; A.user = { id: "shot", email: "parent@example.com" }; A.learners = []; }
  else if (kind === "locked") { A.status = "locked"; A.active = false; A.session = { access_token: "shot" }; A.user = { id: "shot", email: "parent@example.com" }; A.learners = [{ id: "1", first_name: "Ada", age_band: 13 }]; }
  if (window.RLRA_render) window.RLRA_render();
} };
boot().then((state) => {
  if (state && window.RLRA_applyState) window.RLRA_applyState(state);
  else if (window.RLRA_render) window.RLRA_render();
  else window.RLRA_ACCOUNT_PENDING = state || true;
});
})();
