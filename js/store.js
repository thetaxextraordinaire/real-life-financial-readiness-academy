/* RLRA tryout: saved progress (localStorage). Pure helpers, no screen code.
   Saved shape is versioned (RLRA.config.schemaVersion). Older versions are migrated; anything unreadable starts fresh with a friendly notice. */
(function () {
"use strict";
const R = window.RLRA, C = R.config, log = R.log;
const SCHEMA_VERSION = C.schemaVersion;

/** @typedef {{ans:Object<string,*>, conf:?number, done:boolean, score?:Object, date?:string}} Assessment */
/** @typedef {{v:number, name:string, age:?number, route:{v:string}, hist:Object[], weeks:Object<string,{i:number,done:boolean}>, days:Object<string,string>,
 *   pre:Assessment, post:Assessment, notes:Object, mast:Object, prac:Object, kcheck:Object, kc2:Object, base:Object, done:Object, yb:Object<string,string>, sigs:Object}} State */

/** Every key of the saved state, with its default. Nothing else is added later. @returns {State} */
function fresh() {
  return { v: SCHEMA_VERSION, name: "", age: null, why: [], who: [], before: { chips: [], text: "" }, after: { chips: [], text: "" }, pledge: false,
    pre: { ans: {}, conf: null, done: false }, post: { ans: {}, conf: null, done: false }, lane: null, weeks: {}, days: {}, dayData: {}, choices: [],
    calcs: {}, feedback: [], large: false, sound: !!C.soundDefault, rm: false, unlockAll: false, route: { v: "intro" }, hist: [], bonus: {}, plan: [], build: null, life: {},
    notes: {}, yb: {}, prac: {}, mast: {}, done: {}, kcheck: {}, kc2: {}, base: {}, rec: {}, shared: {}, sigs: {},
    discOK: null, introSeen: false, preDone: false, resumeTo: null, streak: null,
    fivef: { day1: {}, week8: {}, day1Done: false, week8Done: false }, drops: 0, practice: {}, riverfrontDone: false };
}
const kind = (x) => x === null ? "null" : Array.isArray(x) ? "array" : typeof x;
const isObj = (x) => kind(x) === "object";

/** Local calendar date on this device (not UTC), as YYYY-MM-DD. */
function today() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

/** Repair types key by key so one bad field can never blank the app. */
function normalize(raw) {
  const d = fresh(), s = Object.assign(fresh(), raw);
  for (const k of Object.keys(d)) {
    const want = kind(d[k]), got = kind(s[k]);
    if (want === "null") continue;                       // nullable fields are checked below
    if (want !== got) s[k] = d[k];
  }
  ["pre", "post"].forEach((p) => { const a = s[p]; if (!isObj(a.ans)) a.ans = {}; if (typeof a.conf !== "number") a.conf = null; a.done = !!a.done; if (a.score && !isObj(a.score)) delete a.score; });
  ["before", "after"].forEach((p) => { const a = s[p]; if (kind(a.chips) !== "array") a.chips = []; if (typeof a.text !== "string") a.text = ""; });
  ["why", "who", "plan"].forEach((k) => { s[k] = s[k].filter((x) => typeof x === "string"); });
  s.choices = s.choices.filter((c) => isObj(c) && typeof c.label === "string");
  s.feedback = s.feedback.filter(isObj);
  s.hist = s.hist.filter((r) => isObj(r) && typeof r.v === "string").slice(-C.historyMax);
  if (!isObj(s.route) || typeof s.route.v !== "string") s.route = { v: "home" };
  if (s.resumeTo !== null && !(isObj(s.resumeTo) && typeof s.resumeTo.v === "string")) s.resumeTo = null;
  if (s.build !== null && !(isObj(s.build) && kind(s.build.problem) === "array" && kind(s.build.privacy) === "array" && kind(s.build.entries) === "array" && isObj(s.build.tests))) s.build = null;
  if (typeof s.discOK !== "string") s.discOK = null;
  if (s.streak !== null && !isObj(s.streak)) s.streak = null;
  if (typeof s.age !== "number" || !Number.isFinite(s.age)) s.age = null;
  else if (!R.ages.includes(s.age)) { const lower = R.ages.filter((a) => a <= s.age); s.age = lower.length ? lower[lower.length - 1] : R.ages[0]; }   // old single-age saves
  Object.keys(s.weeks).forEach((n) => { const w = s.weeks[n]; if (!isObj(w)) { delete s.weeks[n]; return; } w.i = Number.isInteger(w.i) && w.i >= 0 ? w.i : 0; w.done = !!w.done; });
  Object.keys(s.dayData).forEach((d) => { const x = s.dayData[d]; if (!isObj(x) || kind(x.log) !== "array") delete s.dayData[d]; else { if (typeof x.turn !== "string") x.turn = ""; if (typeof x.proj !== "string") x.proj = ""; } });
  ["introSeen", "preDone", "pledge", "large", "sound", "rm", "unlockAll"].forEach((k) => { s[k] = !!s[k]; });
  if (typeof s.name !== "string") s.name = "";
  if (!isObj(s.fivef)) s.fivef = { day1: {}, week8: {}, day1Done: false, week8Done: false };
  if (!isObj(s.fivef.day1)) s.fivef.day1 = {};
  if (!isObj(s.fivef.week8)) s.fivef.week8 = {};
  s.fivef.day1Done = !!s.fivef.day1Done; s.fivef.week8Done = !!s.fivef.week8Done;
  if (typeof s.drops !== "number" || !Number.isFinite(s.drops)) s.drops = 0;
  if (!isObj(s.practice)) s.practice = {};
  s.riverfrontDone = !!s.riverfrontDone;
  s.v = SCHEMA_VERSION;
  return s;
}

/** v1 (tryouts up to v5.4) to v2: Yearbook slots by name, real completion marks, and a flag so the engine re-syncs Weeks 4–8. */
function migrateV1(raw) {
  const ybKeys = ["pre"].concat(R.weeks.map((w) => "w" + w.n), ["grad", "rec"], R.bonuses.map((b) => "b:" + b.id));
  const yb = {};
  if (isObj(raw.yb)) Object.keys(raw.yb).forEach((k) => { const key = ybKeys[+k]; if (key && typeof raw.yb[k] === "string") yb[key] = raw.yb[k]; });
  raw.yb = yb;
  raw.done = {};
  if (isObj(raw.seen) && isObj(raw.weeks)) Object.keys(raw.seen).forEach((k) => { const m = /^w(\d+)s\d+$/.exec(k); if (m && raw.weeks[m[1]] && raw.weeks[m[1]].done) raw.done[k] = 1; });
  delete raw.seen; delete raw.gps; delete raw.mastery; delete raw.lab;
  raw.sigs = {}; raw._fromV1 = true;
  raw.v = 2;
  return raw;
}
const MIGRATIONS = { 1: migrateV1 };

/** @returns {{state: State, notice: (null|"reset"|"migrated")}} */
function load() {
  let text = null;
  try { text = localStorage.getItem(C.storageKey); } catch (e) { log.warn("storage unavailable", e); return { state: fresh(), notice: null }; }
  if (text == null) return { state: fresh(), notice: null };
  let raw;
  try { raw = JSON.parse(text); } catch (e) { log.warn("saved progress unreadable; starting fresh", e); backup(text); return { state: fresh(), notice: "reset" }; }
  if (!isObj(raw)) { backup(text); return { state: fresh(), notice: "reset" }; }
  let v = typeof raw.v === "number" ? raw.v : 1, migrated = false;
  if (v > SCHEMA_VERSION) { backup(text); return { state: fresh(), notice: "reset" }; }        // saved by a newer app
  try { while (v < SCHEMA_VERSION) { const m = MIGRATIONS[v]; if (!m) throw new Error("no migration from v" + v); raw = m(raw); v = raw.v; migrated = true; } }
  catch (e) { log.warn("migration failed; starting fresh", e); backup(text); return { state: fresh(), notice: "reset" }; }
  const fromV1 = !!raw._fromV1; delete raw._fromV1;
  const s = normalize(raw); if (fromV1) s._fromV1 = true;
  return { state: s, notice: migrated ? "migrated" : null };
}
/** Keep one copy of unreadable data so nothing is destroyed silently. */
function backup(text) { try { localStorage.setItem(C.storageKey + "_unreadable_backup", text); } catch (e) { log.warn("could not keep a backup of unreadable progress", e); } }

let failed = false;
function save(s) {
  try { const out = Object.assign({}, s); delete out._fromV1; localStorage.setItem(C.storageKey, JSON.stringify(out)); failed = false; return true; }
  catch (e) { if (!failed) log.warn("could not save progress", e); failed = true; return false; }
}
function clear() { try { localStorage.removeItem(C.storageKey); } catch (e) { log.warn("could not clear progress", e); } }

R.store = { SCHEMA_VERSION, fresh, normalize, load, save, clear, today, saveFailed: () => failed };
})();
