/* RLRA engine. The adult signs in with a magic link. Progress is saved per learner and kept on this device too. */
(function () {
"use strict";
const R = window.RLRA, C = R.config, $m = R.money;
const app = document.getElementById("app");
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ST = R.store, SC = R.score, MO = R.motion, today = ST.today, log = R.log;
const loaded = ST.load(); let S = loaded.state; let NOTICE = loaded.notice, noticeKey = "", SYNCED = [];
const save = () => { ST.save(S); if (R.account) R.account.onSave(S); };
let T = {}; let curKey = "";
const group = () => R.groups.find((g) => g.ages.includes(S.age)) || R.groups[0];
const ageL = (a) => esc(R.ageLabel(a) || "");
const toggleIn = (a, v, max) => { const j = a.indexOf(v); if (j >= 0) a.splice(j, 1); else if (!max || a.length < max) a.push(v); return a; };
const fill = (s) => String(s).replace(/\{name\}/g, esc(S.name || "Captain")).replace(/\{age\}/g, S.age || 18);
const laneName = (id) => (R.lanes.find((l) => l.id === id) || {}).name || "";
const lane = () => R.lanes.find((l) => l.id === S.lane) || { id: null, name: "", project: "your 30-day project", proof: "the project you pick" };   /* N-04: no silent Money fallback */
/* B-16: ignore a second tap that lands within 250 ms of a navigation tap */
let lastNav = 0;
function tapOk() { const t = performance.now(); if (t - lastNav < 250) return false; lastNav = t; return true; }
/* Resume point is recorded when you navigate (never inside render) */
function trackResume(route) { if (route && route.v === "wk" && R.weeks[route.n - 1]) wkW(route.n).i = route.i || 0; }
function go(route, push = true) { if (push) { S.hist.push(S.route); if (S.hist.length > C.historyMax) S.hist.shift(); } S.route = route; trackResume(route); save(); render(); window.scrollTo(0, 0); }
function back() { const r = S.hist.pop(); S.route = r || { v: "home" }; trackResume(S.route); save(); render(); window.scrollTo(0, 0); }
R._state = () => S; R._go = go;

/* ---------- river world backgrounds (SVG, animated with CSS; still when reduced motion) ---------- */
const bg = (env, opts) => R.motion.bg(env, opts || {});   /* scenery lives in js/motion.js */
const DIM = { lexi: [303, 400], design: [305, 400], legacy: [298, 400] };
const dim = (k) => { const d = DIM[k] || [400, 400]; return ' width="' + d[0] + '" height="' + d[1] + '"'; };
const IMG = (k) => { const key = (!k || k === "design" || k === "legacy" || k === "both" || k === "trio") ? "lexi" : k; return '<img src="' + R.art[key] + '" alt="LEXI the elephant"' + dim("lexi") + '>'; };
const pic = (k, size) => { if (!k || k === "design" || k === "legacy" || k === "both" || k === "trio") k = "lexi"; return '<div class="pic ' + (size || "") + '">' + IMG(k) + "</div>"; };
const say = (who, text) => '<div class="say"><b class="who">' + esc(who) + "</b>" + text + "</div>";
const mapIcon = '<svg class="mapicon" width="56" height="44" viewBox="0 0 56 44" aria-hidden="true"><path d="M2 6 L18 2 L38 8 L54 4 L54 38 L38 42 L18 36 L2 40Z" fill="#f6ecd0" stroke="#7A5F14" stroke-width="2"/><path d="M8 30 C 18 20, 26 30, 34 18 S 46 12, 50 10" stroke="#B69A45" stroke-width="3" fill="none" stroke-dasharray="4 3"/><circle cx="50" cy="10" r="3" fill="#111"/></svg>';

/* ---------- render core ---------- */
/* B-05: one source of truth. The button changes S.sound and starts or stops the sound in the same tap. */
function toggleSound() { S.sound = !S.sound; save(); if (S.sound) R.audio.start(); else R.audio.stop(); render(); }
const SND_ON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9.5h4l5-4v13l-5-4H3z" fill="currentColor"/><path class="sw" d="M15.5 9c1.2 1.2 1.2 4.8 0 6M18 6.5c2.6 2.8 2.6 8.2 0 11" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const SND_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9.5h4l5-4v13l-5-4H3z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function header(title) {
  const initial = esc((S.name || "You").slice(0, 1).toUpperCase());
  return '<header class="top"><button class="nav" data-top="back" aria-label="Back">← Back</button><div class="ttl">' + esc(title || "Real Life Readiness Academy") + '</div>' +
    '<button class="icon" data-top="profile" aria-label="Profile menu" aria-haspopup="dialog" aria-controls="profile">' + initial + '</button><div class="goldbar" aria-hidden="true"><i style="width:' + journeyPct() + '%"></i></div></header>';
}
function journeyPct() {
  const r = S.route || {};
  if (r.v === "intro") return Math.round(((r.i || 0) / 8) * 100);
  if (r.v === "qa" || r.v === "qreview") return Math.round((((r.i || 0) + 1) / 12) * 100);
  if (r.v === "fivef") return Math.round((((r.i || 0) + 1) / 6) * 100);
  if (r.v === "lesson") {
    const cards = R.lessons && R.lessons[r.n] ? R.lessons[r.n].cards.length : 1;
    return Math.round((Math.min(r.i || 0, cards) / cards) * 100);
  }
  const done = R.weeks.filter((w) => S.weeks[w.n] && S.weeks[w.n].done).length;
  return Math.round((done / 8) * 100);
}
function tabBar() {
  const tabs = [["home", "Home"], ["journey", "Journey"], ["toolkit", "Toolkit"], ["gps", "My GPS"], ["lexi", "LEXI"]];
  return '<nav class="tabbar" aria-label="Primary"><ul>' + tabs.map(([id, label]) => '<li><button type="button" data-tab="' + id + '"' + (id === "home" ? ' data-top="home"' : "") + (S.route.v === id ? ' aria-current="page"' : "") + '>' + label + '</button></li>').join("") + "</ul></nav>";
}
function profilePanel() {
  const links = (R.account && R.account.homeLinks) ? R.account.homeLinks().filter((l) => l.label !== "Sign out") : [];
  return '<div class="profile" id="profile" role="dialog" aria-modal="true" aria-labelledby="profileTitle" hidden><h2 id="profileTitle">' + esc(S.name || "Profile") + '</h2><p class="note">' + (S.age ? "Ages " + ageL(S.age) : "Your settings") + "</p>" +
    '<button type="button" data-prof="large">Bigger text: ' + (S.large ? "On" : "Off") + "</button>" +
    '<button type="button" data-prof="sound">Sound: ' + (S.sound ? "On" : "Off") + "</button>" +
    '<button type="button" data-prof="rm">Reduce motion: ' + (S.rm ? "On" : "Off") + "</button>" +
    '<button type="button" data-prof="fb">Feedback</button>' +
    '<button type="button" data-prof="about">About and disclaimer</button>' +
    '<button type="button" data-prof="settings">Settings and start over</button>' +
    links.map((l, i) => '<button type="button" data-switch="' + i + '">' + esc(l.label) + "</button>").join("") +
    (R.account && R.account.status && R.account.status() === "ready" ? '<button type="button" data-prof="out">Sign out</button>' : "") +
    '<button type="button" data-prof="close">Close</button></div>';
}
function enableMain(on) { const b = document.getElementById("mainBtn"); if (b) b.disabled = !on; }
let SCR = null;
const NOTICES = { reset: "Your saved progress couldn't be read on this device, so you're starting fresh.", migrated: "The tryout was updated. Your progress came with you.",
  recovered: "That screen had a problem, so LEXI brought you Home. Your progress is safe." };
function noticeHtml(key) {
  let t = "";
  if (NOTICE) { if (!noticeKey) noticeKey = key; if (noticeKey !== key) { NOTICE = null; noticeKey = ""; } }
  if (NOTICE === "synced") t = (SYNCED.length > 1 ? "Weeks " + SYNCED.join(", ") + " were" : "Week " + SYNCED[0] + " was") + " updated, so " + (SYNCED.length > 1 ? "they start" : "it starts") + " from the first scene. Finished weeks stay finished.";
  else if (NOTICE) t = NOTICES[NOTICE] || "";
  if (ST.saveFailed()) t += (t ? " " : "") + "This device isn't saving your progress right now (storage may be full or in private browsing).";
  return t ? '<div class="notice" role="status">' + esc(t) + "</div>" : "";
}
const FOCUS_ATTRS = ["data-top", "data-link", "data-opt", "data-chip", "data-go", "data-age", "data-q", "data-c", "data-r", "data-n", "data-k", "data-rk", "data-rv", "data-tg", "data-doc", "data-test"];
function focusSel(el) {
  if (!el || el === document.body || !app.contains(el)) return null;
  if (el.id) return "#" + CSS.escape(el.id);
  const parts = FOCUS_ATTRS.filter((a) => el.hasAttribute(a)).map((a) => "[" + a + '="' + CSS.escape(el.getAttribute(a)) + '"]');
  return parts.length ? el.tagName.toLowerCase() + parts.join("") : null;
}
/* B-03: never a blank page. A broken screen falls back to Home; if Home also fails, a recovery card offers Start fresh. */
function render() {
  try { renderUnsafe(); }
  catch (e) {
    log.error("screen failed", S && S.route, e);
    try { S.route = { v: "home" }; curKey = ""; NOTICE = "recovered"; noticeKey = ""; renderUnsafe(); save(); }
    catch (e2) { log.error("home failed", e2); recovery(); }
  }
}
function recovery() {
  app.innerHTML = '<main class="stage"><section class="card enter"><h1 tabindex="-1">Let\'s get you back on the river</h1><p>Your saved progress could not be opened on this device. Start fresh to keep going. Nothing is sent anywhere.</p><button id="mainBtn" class="main gold">Start fresh</button></section></main>';
  document.getElementById("mainBtn").onclick = () => { ST.clear(); location.reload(); };
  const h = app.querySelector("h1"); if (h) h.focus();
}
const introTimers = [];
function clearHoistedSheets() {
  document.querySelectorAll("body > .sheet, body > .sheet-back").forEach((el) => el.remove());
}
function hoistSheets() {
  document.querySelectorAll("#app .sheet-back, #app .sheet").forEach((el) => document.body.appendChild(el));
}
function syncSheetLock() {
  const open = !!document.querySelector(".sheet");
  const body = document.body;
  if (open) {
    if (!body.classList.contains("sheet-lock")) {
      body.dataset.lockY = String(window.scrollY || 0);
      body.classList.add("sheet-lock");
      body.style.top = "-" + body.dataset.lockY + "px";
    }
  } else if (body.classList.contains("sheet-lock")) {
    const y = parseInt(body.dataset.lockY || "0", 10) || 0;
    body.classList.remove("sheet-lock");
    body.style.top = "";
    delete body.dataset.lockY;
    window.scrollTo(0, y);
  }
}
function renderUnsafe() {
  closeAnsCalc();
  closePart();
  clearHoistedSheets();
  document.documentElement.classList.toggle("large", !!S.large);
  document.documentElement.classList.toggle("rm", !!S.rm);
  if (!S.discOK && S.route.v !== "disc" && S.route.v !== "about") S.route = { v: "disc" };
  const gate = (S.discOK && R.account && !window.RLRA_GUEST) ? R.account.screen() : null;
  const key = gate ? ("account:" + (gate.kicker || "") + ":" + (gate.title || "")) : JSON.stringify(S.route), changed = key !== curKey;
  const keepFocus = changed ? null : focusSel(document.activeElement);
  if (changed) { T = {}; introTimers.forEach(clearTimeout); introTimers.length = 0; if (curKey) MO.leave(app); curKey = key; }
  const fn = SCREENS[S.route.v] || SCREENS.home;
  SCR = gate || fn(S.route) || SCREENS.home({});
  const sc = SCR;
  document.title = (sc.title ? sc.title + " | " : "") + "Real Life Readiness Academy";
  let h = header(sc.title);
  if (sc.raw) { h += sc.raw; }
  else {
    h += '<main class="stage' + (sc.fit ? " fit" : "") + (sc.letterbox ? " letterbox" : "") + (sc.dark ? " dark" : "") + '" data-env="' + esc(sc.env || "river") + '">' + noticeHtml(key);
    if (sc.titlecard) h += sc.titlecard;
    if (sc.html != null) {
      h += '<section class="card' + (changed ? " enter" : "") + (sc.cardClass ? " " + sc.cardClass : "") + '">' + (sc.kicker ? '<span class="kicker">' + esc(sc.kicker) + "</span>" : "") + (sc.tools ? payToolsHtml(sc.tools) : "") + sc.html;
      if (sc.main) h += '<button id="mainBtn" class="main' + (sc.main.gold ? " gold" : "") + '"' + (sc.main.disabled ? " disabled" : "") + (sc.main.need ? ' data-need="' + esc(sc.main.need) + '"' : "") + ">" + esc(sc.main.label) + "</button>";
      (sc.links || []).forEach((l, i) => { h += '<button class="link" data-link="' + i + '">' + esc(l.label) + "</button>"; });
      h += "</section>";
    }
    h += "</main>";
  }
  if (!sc.raw && !sc.fit) h += '<footer class="foot">Educational purposes only. Not legal, tax, financial, insurance or investment advice. <button class="flink" data-top="about">About and disclaimer</button></footer>';
  h += tabBar() + profilePanel();
  app.innerHTML = h;
  const eo = Object.assign({}, sc.envOpts || {}); if (sc.mood && !eo.mood) eo.mood = sc.mood;
  MO.setScene(sc.raw ? "river" : (sc.env || "river"), sc.raw ? {} : eo);
  app.querySelectorAll("[data-top]").forEach((b) => b.onclick = () => {
    const a = b.dataset.top;
    if (a === "profile") { const p = document.getElementById("profile"); if (p) { p.hidden = !p.hidden; b.setAttribute("aria-expanded", p.hidden ? "false" : "true"); } return; }
    if (b.hasAttribute("data-tab")) return;
    if (!tapOk()) return;
    if (a === "back") back(); else if (a === "home") go({ v: "home" }); else if (a === "about") go({ v: "about" });
  });
  app.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => { if (tapOk()) go({ v: b.dataset.tab }); });
  app.querySelectorAll("[data-prof]").forEach((b) => b.onclick = () => {
    const a = b.dataset.prof;
    if (a === "close") { const p = document.getElementById("profile"); if (p) p.hidden = true; return; }
    if (a === "large") { S.large = !S.large; save(); render(); }
    else if (a === "sound") toggleSound();
    else if (a === "rm") { S.rm = !S.rm; save(); render(); }
    else if (a === "fb") go({ v: "fb", ctx: "Profile" });
    else if (a === "about") go({ v: "about" });
    else if (a === "settings") go({ v: "settings" });
    else if (a === "out" && R.account) R.account.signOut();
  });
  const switches = (R.account && R.account.homeLinks) ? R.account.homeLinks().filter((l) => l.label !== "Sign out") : [];
  app.querySelectorAll("[data-switch]").forEach((b) => b.onclick = () => { const fn = switches[+b.dataset.switch] && switches[+b.dataset.switch].fn; if (fn) fn(); });
  const mb = document.getElementById("mainBtn"); if (mb && sc.main) mb.onclick = () => { if (tapOk()) sc.main.fn(); };
  app.querySelectorAll("[data-link]").forEach((b) => b.onclick = () => { if (tapOk()) sc.links[+b.dataset.link].fn(); });
  if (sc.bind) sc.bind(app);
  mountAnswerCalcs(app);
  if (sc.tools) bindPayTools(app);
  hoistSheets();
  fitPay(document);
  const sheetOpen = !!document.querySelector(".sheet");
  syncSheetLock();
  /* B-13: keep the keyboard and screen-reader place. A document sheet keeps its own focus. */
  if (!sheetOpen && changed) {
    const hd = app.querySelector(".card h1, .card h2, .titlecard h1, .intro .cap, h1");
    if (hd) { if (!hd.hasAttribute("tabindex")) hd.setAttribute("tabindex", "-1"); try { hd.focus({ preventScroll: true }); } catch (e) { hd.focus(); } }
    const st = document.getElementById("sr-status"); if (st) st.textContent = (sc.title || "") + (hd && hd.textContent && hd.textContent !== sc.title ? ". " + hd.textContent.trim().slice(0, 140) : "");
  } else if (!sheetOpen && keepFocus) { const el = app.querySelector(keepFocus); if (el) try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  MO.afterRender(app, changed, key);
}
function opts(list, picked, multi) { return '<div class="opts" role="group">' + list.map((o, i) => '<button class="opt" data-opt="' + i + '" aria-pressed="' + (multi ? (picked || []).includes(i) : picked === i) + '">' + o + "</button>").join("") + "</div>"; }
function chips(list, picked, attr) { return '<div class="chips">' + list.map((o) => '<button class="chip" data-' + (attr || "chip") + '="' + esc(o) + '" aria-pressed="' + picked.includes(o) + '">' + esc(o) + "</button>").join("") + "</div>"; }
const onOpt = (root, f) => root.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => f(+b.dataset.opt));
const toNum = SC.toNum, scoreOf = SC.scoreOf;
const tagHtml = (t) => '<span class="tag ' + t + '">' + ({ strong: "Strong move", trade: "Works, with trade-offs", costly: "Costly lesson" }[t]) + "</span>";
function numInput(id, val, label) { return (label ? '<label class="f" for="' + id + '">' + esc(label) + "</label>" : '<label class="sr" for="' + id + '">Your answer</label>') + '<input class="txt" id="' + id + '" inputmode="decimal" autocomplete="off" value="' + esc(val == null ? "" : val) + '">'; }

/* ---------- intro: the cinematic river opening ---------- */
const SCREENS = {};
SCREENS.intro = () => {
  const rm = S.rm || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return { title: R.titles.pregameFull, raw: '<main id="intro-main"><h1 class="sr">Real Life Readiness Academy</h1><div class="intro" id="intro">' +
    '<div class="lb" style="top:56px"></div><div class="lb" style="bottom:0"></div>' +
    '<button class="skip" id="skip">Skip intro</button>' +
    '<div class="cap" id="c1" style="top:22%">Every life is a river.</div>' +
    '<div class="cap" id="c2" style="top:30%;font-size:1rem">At the river\'s edge, two friends are about to make different decisions…</div>' +
    '<div class="chars"><img id="i1" src="' + R.art.design + '" alt="Design the owl at the river\'s edge" width="305" height="400"><img id="i3" src="' + R.art.lexi + '" alt="LEXI the elephant holding a map" width="303" height="400"><img id="i2" src="' + R.art.legacy + '" alt="Legacy the key at the river\'s edge" width="298" height="400"></div>' +
    '<div class="bubble" id="bub"><b>LEXI</b> ' + mapIcon + ' "What up doe? Life is like a river. It keeps moving whether you have a plan or not. You can\'t control everything that happens, but you can improve the decisions you make."</div>' +
    '<div class="bottom" id="end" style="opacity:0;transition:opacity 1s"><div class="say" style="text-align:center;background:#fff"><span class="kicker">PRE-GAME</span><br><b style="font-size:1.2rem">Life does not come with a practice round. Now it can.</b><br><span class="motto">EARN. KEEP. GROW. PROTECT.</span></div><button id="mainBtn" class="main gold">Start the journey</button></div></div></main>',
    bind: (root) => {
      const on = (id) => { const e = root.querySelector("#" + id); if (e) { e.classList.add("on"); if (id === "end") e.style.opacity = 1; } };
      const finish = () => { timers.forEach(clearTimeout); ["c1", "i1", "i2", "i3", "bub", "end"].forEach(on); const c2 = root.querySelector("#c2"); if (c2) c2.classList.remove("on"); root.querySelector("#c1").classList.remove("on"); const s = root.querySelector("#skip"); if (s) s.style.display = "none"; };
      root.querySelector("#mainBtn").onclick = () => { S.introSeen = true; go({ v: "pg", i: 0 }); };
      const timers = introTimers;
      root.querySelector("#skip").onclick = finish;
      if (rm) { finish(); return; }
      const tl = [[400, () => on("c1")], [2600, () => { on("c2"); }], [4200, () => { on("i1"); on("i2"); }], [6200, () => { root.querySelector("#c1").classList.remove("on"); root.querySelector("#c2").classList.remove("on"); on("i3"); }], [7400, () => on("bub")], [11500, finish]];
      tl.forEach(([t, f]) => timers.push(setTimeout(() => { if (S.route.v === "intro" && document.getElementById("intro")) f(); }, t)));
    } };
};

/* ---------- Pre-Game (EP01): no time shown; a visualization of where, why, before and after ---------- */
const PG = ["lexi", "name", "age", "crew", "where", "why", "who", "before", "after", "vis", "quote", "pledge", "preq"];
const WHY = ["Family", "Freedom", "Education", "Health", "Helping others", "My business", "Other"];
const WHO = ["Me", "My family", "My kids", "My parents", "My grandkids", "My community", "Future me"];
const BEFORE = ["Confusing", "Stressful", "Okay", "Exciting", "Something I avoid"];
const AFTER = ["Have a plan", "Have savings started", "Understand my taxes", "Feel confident", "Be building something"];
const nextPg = (i) => () => go(i + 1 < PG.length ? { v: "pg", i: i + 1 } : { v: "qa", ph: "pre", i: 0 });
function quoteHtml(k) { const q = R.quotes[k]; return '<blockquote class="say" style="font-size:1.05rem"><b class="who">From the book · ' + esc(q.by) + ", p. " + q.page + "</b>“" + esc(q.text) + "”</blockquote>"; }
SCREENS.pg = (r) => {
  const i = r.i || 0, k = PG[i], kick = "Pre-Game · " + (i < 4 ? "Pause" : i < 11 ? "Ponder" : "Proceed"), title = R.titles.pregameFull;
  const base = { title, kicker: kick };
  if (k === "lexi") return Object.assign(base, { env: "river", html: '<div class="pic lg">' + IMG("lexi") + mapIcon + "</div><h1>Meet LEXI, your AI Wingman</h1>" + say("LEXI", "\"What up doe? I'm LEXI. I help you think. You make the call. I'm an AI character, not a person, and I use pretend numbers only.\"") + '<p class="instr">Meet your AI Wingman.</p>', main: { label: "Hi, LEXI", fn: nextPg(i) } });
  if (k === "name") return Object.assign(base, { env: "boat", html: pic("lexi", "sm") + "<h1>What should I call you, Captain?</h1><p>Just a first name or a nickname. No last name, email or phone.</p>" + '<input class="txt" id="nm" maxlength="20" autocomplete="off" aria-label="First name or nickname" value="' + esc(S.name) + '"><p id="nmw" class="note"></p><p class="instr">Type your first name or a nickname.</p>',
    main: { label: "That's me", disabled: !S.name, fn: () => { go({ v: "pg", i: i + 1 }); } },
    bind: (root) => { const el = root.querySelector("#nm"); el.oninput = () => { let v = el.value.trim(); const bad = /[@0-9]/.test(v) || v.includes(" "); root.querySelector("#nmw").textContent = bad ? R.lexi.private + " First name only." : ""; v = v.split(/\s+/)[0].replace(/[^\p{L}\p{M}'’\-]/gu, "").slice(0, C.maxLen.name); S.name = v; save(); enableMain(!!v); }; } });
  if (k === "age") return Object.assign(base, { env: "river", html: "<h1>Choose your life stage</h1><p>It can be your age now, or an age you want to get ready for. Every story will change to fit it.</p>" + '<div class="ages" role="group" aria-label="Life stages">' + R.ages.map((a) => '<button data-age="' + a + '" aria-pressed="' + (S.age === a) + '" aria-label="Ages ' + ageL(a) + '">' + ageL(a) + "</button>").join("") + "</div>" + (S.age ? '<p class="res"><b>Ages ' + ageL(S.age) + ": " + esc(R.stageTitles[S.age]) + "</b><br>" + esc(group().name) + " stage" + (S.age >= 63 ? ". Tip: open Profile for larger text." : "") + "</p>" : "") + '<p class="instr">Pick the age you want to practice.</p>',
    main: { label: "Use this life stage", disabled: !S.age, fn: () => { if (S.introSeen && !S.pre.done) go({ v: "qa", ph: "pre", i: 0 }); else nextPg(i)(); } }, bind: (root) => root.querySelectorAll("[data-age]").forEach((b) => b.onclick = () => { S.age = +b.dataset.age; save(); render(); }) });
  if (k === "crew") return Object.assign(base, { env: "river", html: pic("lexi", "lg") + "<h1>Same river. Different decisions.</h1>" + say("LEXI", "\"This is Design. He's an owl who designs his own reality. This is Legacy. She's a key who unlocks what's next. Same river. Different decisions. Different destinations.\"") + '<p class="instr">Meet the crew at the river\'s edge.</p>', main: { label: "Nice to meet you", fn: nextPg(i) } });
  if (k === "where") {
    const n = Math.min(T.ov || 0, 7), row = (R.overview || [])[n], last = n === 7;
    return Object.assign(base, { env: "gold", envOpts: { gold: true }, fit: true, html: overviewSlide(row, n), main: { label: last ? "Why does it matter?" : "Next", fn: () => { if (last) { T.ov = 0; nextPg(i)(); } else { T.ov = n + 1; render(); } } },
      links: [{ label: "Back", fn: () => { if (n === 0) go({ v: "pg", i: i - 1 }); else { T.ov = n - 1; render(); } } }, { label: "Skip to start", fn: () => { T.ov = 0; nextPg(i)(); } }] });
  }
  const chipScreen = (h, p, list, field, btn, env) => Object.assign(base, { env, html: pic("lexi", "sm") + "<h1>" + h + "</h1><p>" + p + "</p>" + chips(list, S[field]) + '<p class="instr">Tap one or more.</p>', main: { label: btn, disabled: !S[field].length, fn: nextPg(i) },
    bind: (root) => root.querySelectorAll("[data-chip]").forEach((b) => b.onclick = () => { toggleIn(S[field], b.dataset.chip); save(); render(); }) });
  if (k === "why") return chipScreen("Why are you going?", "Your why is the reason you keep going when the water gets rough. What matters most?", WHY, "why", "Next", "river");
  if (k === "who") return chipScreen("Who will benefit?", "When you get better with money, who else wins?", WHO, "who", "Next", "bridge");
  const bfScreen = (side, h, p, list, btn, env) => Object.assign(base, { env, envOpts: { boat: true }, html: pic("lexi", "sm") + "<h1>" + h + "</h1><p>" + p + "</p>" + chips(list, S[side].chips) + '<label class="f" for="bt">In your own words (one line)</label><input class="txt" id="bt" maxlength="90" autocomplete="off" value="' + esc(S[side].text) + '"><p class="instr">' + (side === "before" ? "Describe today." : "Picture the finish.") + "</p>",
    main: { label: btn, disabled: !(S[side].chips.length || S[side].text), fn: nextPg(i) },
    bind: (root) => { root.querySelectorAll("[data-chip]").forEach((b) => b.onclick = () => { toggleIn(S[side].chips, b.dataset.chip); save(); render(); }); const t = root.querySelector("#bt"); t.oninput = () => { S[side].text = t.value.slice(0, 90); save(); enableMain(!!(S[side].chips.length || S[side].text)); }; } });
  if (k === "before") return bfScreen("before", "Before: your boat today", "Let's be honest about today. Right now, money feels…", BEFORE, "Next", "fog");
  if (k === "after") return bfScreen("after", "After: your boat at graduation", "Now picture graduation day. By then, I will…", AFTER, "Show my picture", "gold");
  if (k === "vis") return Object.assign(base, { env: "gold", envOpts: { gold: true, boat: true }, html: "<h1>" + esc(S.name || "Captain") + ", this is your transformation</h1>" + visHtml("vis") + say("LEXI", "\"Look at that. Same river. Your boat in the fog today. Your boat on the gold route tomorrow. You wrote both of these. Now let's go get the second one.\"") + '<p class="instr">See your transformation.</p>', main: { label: "I can see it", fn: nextPg(i) } });
  if (k === "quote") return Object.assign(base, { env: "river", html: pic("lexi", "sm") + quoteHtml("mindset") + quoteHtml("wealthGap") + '<p class="instr">Read the words from your co-authors.</p>', main: { label: "Next", fn: nextPg(i) } });
  if (k === "pledge") return Object.assign(base, { env: "bridge", html: pic("lexi", "sm") + "<h1>Your pledge</h1>" + '<div class="say"><b class="who">' + esc(S.name || "I") + "</b>I commit to becoming a better version of myself, one decision and one day at a time. I will practice life decisions before they become expensive. I will Find the Leak, Fix the Plan and Build the Legacy.</div><p class=\"instr\">Read your commitment.</p>", main: { label: "I'M IN", gold: true, fn: () => { S.pledge = true; nextPg(i)(); } } });
  if (k === "preq") return Object.assign(base, { env: "nav", kicker: "Pre-Game · Navigation Station", html: pic("lexi", "sm") + "<h1>Find your starting point</h1>" + say("LEXI", "\"Would you start a trip without knowing where you are? These 12 questions find your starting point. It's not you against anyone else. It's You vs. You.\"") + "<p>No pressure. A calculator is ready. You can change answers before you submit.</p><p class=\"instr\">Answer on your own.</p>", main: { label: "Start my 12 questions", fn: () => go({ v: "qa", ph: "pre", i: 0 }) } });
};
function visHtml(id) {
  const g = (side) => (S[side].chips.join(" · ") + (S[side].text ? (S[side].chips.length ? " · " : "") + "“" + S[side].text + "”" : "")) || "…";
  const before = '<span class="ba-tag">BEFORE · TODAY</span><div class="ba-row"><img src="' + R.art.lexi + '" alt=""><p>Money feels: <b>' + esc(g("before")) + "</b></p></div>";
  const after = '<span class="ba-tag">AFTER · GRADUATION</span><div class="ba-row"><img src="' + R.art.lexi + '" alt=""><p>I will: <b>' + esc(g("after")) + "</b></p></div>";
  return MO.ba(before, after, id || "vis", { beforeLine: "Before: money feels " + esc(g("before")), label: "Your before and after" }) +
    '<div class="res"><b>Why:</b> ' + esc(S.why.join(", ") || "—") + " · <b>For:</b> " + esc(S.who.join(", ") || "—") + "<br><b>Destination:</b> the end of the river map, ages " + (ageL(S.age) || "—") + " · " + esc(R.stageTitles[S.age] || "") + "</div>";
}

/* ---------- 12-question check (pre and post). Never shows answers or right/wrong. ---------- */
function answered(a) { return a !== undefined && a !== null && !(Array.isArray(a) && a.length === 0) && a !== ""; }
/* N-10: once submitted, an assessment is frozen */
const frozen = (ph) => ({ title: "Navigation Station", env: "nav", kicker: "Already submitted", html: pic("lexi", "sm") + "<h1>You already submitted these answers</h1><p>Your " + (ph === "pre" ? "starting point" : "graduation") + " answers are saved and can't be changed.</p>", main: { label: ph === "pre" ? "See my results" : "See my growth", fn: () => go(ph === "pre" ? { v: "res", i: 0 } : { v: "fin", i: 1 }) } });
SCREENS.qa = (r) => {
  if (S[r.ph] && S[r.ph].done) return frozen(r.ph);
  const ph = r.ph, P = S[ph], q = R.questions[r.i], a = P.ans[q.id];
  const set = (v) => { P.ans[q.id] = v; save(); };
  const last = r.i === 11, nextR = r.ret || last ? { v: "qreview", ph } : { v: "qa", ph, i: r.i + 1 };
  let body = "";
  if (q.type === "num") body = numInput("qn", a === "unsure" ? "" : a, "Your answer ($)");
  else if (q.type === "one") body = opts(q.opts.map(esc), a);
  else if (q.type === "many") body = opts(q.opts.map(esc), a || [], true);
  else if (q.type === "order") { const o = Array.isArray(a) ? a : []; body = '<div class="opts">' + q.opts.map((t, j) => '<button class="opt" data-opt="' + j + '" aria-pressed="' + o.includes(j) + '">' + (o.includes(j) ? '<span class="n">' + (o.indexOf(j) + 1) + "</span>" : "") + esc(t) + "</button>").join("") + "</div>"; }
  const links = []; if (q.type !== "one") links.push({ label: "I'm not sure yet", fn: () => { set("unsure"); go(nextR); } });
  if (q.type === "order") links.push({ label: "Clear my order", fn: () => { set([]); render(); } });
  return { title: ph === "pre" ? "Pre-Game · Navigation Station" : "Graduation · Navigation Station", env: "nav", kicker: "Question " + (r.i + 1) + " of 12", html: "<h1>" + esc(q.q) + "</h1>" + body + '<p class="instr">' + (q.type === "order" ? "Tap the steps in order." : q.type === "many" ? "Tap all that apply." : "Answer on your own.") + "</p><p class=\"note\">" + R.lexi.quiet + "</p>",
    main: { label: last && !r.ret ? "Review my answers" : r.ret ? "Back to review" : "Next", disabled: !answered(a), fn: () => go(nextR) }, links,
    bind: (root) => {
      if (q.type === "num") { const el = root.querySelector("#qn"); el.oninput = () => { set(el.value.trim()); enableMain(!!el.value.trim()); }; }
      onOpt(root, (j) => { if (q.type === "one") set(j); else if (q.type === "many") { const x = Array.isArray(a) ? a.slice() : []; const p = x.indexOf(j); if (p >= 0) x.splice(p, 1); else x.push(j); set(x); } else { const x = Array.isArray(a) ? a.slice() : []; if (!x.includes(j)) x.push(j); set(x); } render(); });
    } };
};
function calcPad() {
  const keys = [["7", "Seven"], ["8", "Eight"], ["9", "Nine"], ["÷", "Divide"], ["4", "Four"], ["5", "Five"], ["6", "Six"], ["×", "Multiply"], ["1", "One"], ["2", "Two"], ["3", "Three"], ["−", "Subtract"], ["0", "Zero"], [".", "Decimal point"], ["bs", "Backspace"], ["+", "Add"], ["C", "Clear"], ["=", "Equals"]];
  return '<div class="calcbox"><div class="txt" id="cdisp" aria-live="polite">' + esc(T.cexp || "0") + '</div><p class="calc-err" id="cerr">' + (T.cerr || "") + '</p><div class="calcpad">' + keys.map(([k, lab]) => '<button type="button" data-k="' + k + '" aria-label="' + lab + '">' + (k === "bs" ? "⌫" : k) + "</button>").join("") + "</div></div>";
}
/* Small arithmetic parser (no eval): numbers, + − × ÷, left to right with × ÷ first */
function calcEval(e) {
  const toks = String(e).match(/\d+\.?\d*|\.\d+|[+−×÷-]/g); if (!toks || toks.join("") !== String(e).replace(/\s/g, "")) return null;
  const out = [], ops = [], prec = { "+": 1, "−": 1, "-": 1, "×": 2, "÷": 2 };
  const apply = () => { const o = ops.pop(), b = out.pop(), a = out.pop(); if (a == null || b == null) throw 0; if (o === "÷" && b === 0) throw "zero"; out.push(o === "+" ? a + b : o === "×" ? a * b : o === "÷" ? a / b : a - b); };
  try { toks.forEach((t, i) => { if (prec[t]) { if (i === 0 || prec[toks[i - 1]]) { if (t === "−" || t === "-") { out.push(0); ops.push("-"); return; } throw 0; } while (ops.length && prec[ops[ops.length - 1]] >= prec[t]) apply(); ops.push(t); } else out.push(parseFloat(t)); }); while (ops.length) apply(); }
  catch (x) { return x === "zero" ? { error: "zero" } : null; }
  return out.length === 1 && Number.isFinite(out[0]) ? out[0] : null;
}
function calcShown(v) {
  if (v && v.error === "zero") return { err: "You can't divide by zero." };
  if (v == null || typeof v !== "number" || !Number.isFinite(v)) return { err: "Check the math." };
  return { text: String(Math.round(v * 100) / 100) };
}
function bindPad(root) { root.querySelectorAll("[data-k]").forEach((b) => b.onclick = () => { const k = b.dataset.k; pressCalcKey(k); const d = root.querySelector("#cdisp"); if (d) d.textContent = T.cexp || "0"; const err = root.querySelector("#cerr"); if (err) err.textContent = T.cerr || ""; }); }
function pressCalcKey(k) {
  let e = T.cexp || "";
  T.cerr = "";
  if (k === "C") e = "";
  else if (k === "bs") e = e.slice(0, -1);
  else if (k === "=") {
    const shown = calcShown(calcEval(e));
    if (shown.err) T.cerr = shown.err;
    else e = shown.text;
  } else e += k;
  T.cexp = e;
}
SCREENS.qreview = (r) => {
  if (S[r.ph].done) return frozen(r.ph);
  const P = S[r.ph];
  return { title: "Navigation Station", env: "nav", kicker: "Review", html: "<h1>Check your answers</h1><p>Gold dots are answered. Tap any dot to change that answer.</p>" + '<div class="dots">' + R.questions.map((q, j) => '<button data-q="' + j + '" class="' + (answered(P.ans[q.id]) ? "done" : "") + '" aria-label="Question ' + (j + 1) + '">' + (j + 1) + "</button>").join("") + '</div><p class="instr">When you\'re ready, submit.</p>',
    main: { label: "Submit my answers", fn: () => go({ v: "qconf", ph: r.ph }) }, bind: (root) => root.querySelectorAll("[data-q]").forEach((b) => b.onclick = () => go({ v: "qa", ph: r.ph, i: +b.dataset.q, ret: 1 })) };
};
SCREENS.qconf = (r) => {
  if (S[r.ph].done) return frozen(r.ph);
  const P = S[r.ph];
  return { title: "Navigation Station", env: "nav", kicker: "Not scored", html: "<h1>How ready do you feel" + (r.ph === "post" ? " now" : "") + "?</h1><p>1 = not ready yet · 5 = very ready</p>" + '<div class="stars">' + [1, 2, 3, 4, 5].map((n) => '<button data-c="' + n + '" aria-pressed="' + (P.conf === n) + '">' + n + "</button>").join("") + '</div><p class="instr">Tap one.</p>',
    main: { label: r.ph === "pre" ? "See my results" : "See my growth", disabled: !P.conf, fn: () => { const sc = scoreOf(P.ans); P.score = sc; P.done = true; P.date = today(); save(); go(r.ph === "pre" ? { v: "res", i: 0 } : { v: "fin", i: 1 }); } },
    bind: (root) => root.querySelectorAll("[data-c]").forEach((b) => b.onclick = () => { P.conf = +b.dataset.c; save(); render(); }) };
};
function laneBars(sc, sc2) { return R.lanes.map((l) => { const p = Math.round(sc.lanes[l.id] / SC.perLane(l.id) * 100), p2 = sc2 ? Math.round(sc2.lanes[l.id] / SC.perLane(l.id) * 100) : null; const word = (x) => x === 0 ? "Start here" : x === 50 ? "Getting stronger" : "Strong start";
  return '<div class="lane"><div class="lbl"><span>' + esc(l.name) + "</span><span>" + (sc2 ? p + "% → " + p2 + "%" : p + "% · " + word(p)) + '</span></div><div class="bar"><i style="transform:scaleX(' + (sc2 ? p2 : p) / 100 + ')"></i></div>' + (sc2 ? '<div class="bar" style="height:8px;margin-top:3px;opacity:.6"><i style="transform:scaleX(' + p / 100 + ');background:#888"></i></div>' : "") + "</div>"; }).join(""); }
function topThree(sc) { const order = R.lanes.map((l) => l.id); const all = order.every((id) => sc.lanes[id] === SC.perLane(id)); if (all) return order; return order.slice().sort((a, b) => sc.lanes[a] - sc.lanes[b] || order.indexOf(a) - order.indexOf(b)).slice(0, 3); }

/* ---------- results after the pre-assessment ---------- */
SCREENS.res = (r) => {
  const i = r.i || 0, sc = S.pre.score || scoreOf(S.pre.ans), nx = () => go({ v: "res", i: i + 1 }), title = R.titles.pregameFull;
  if (i === 0) return { title, env: "nav", kicker: "Your starting point", html: pic("lexi", "sm") + '<div class="res"><div class="big">' + MO.cu(sc.total) + " of 12</div><b>" + esc(sc.band) + "</b></div>" + say("LEXI", "\"Now we have a starting point. This score does not define you. It shows where to start practicing.\"") + '<p class="note">Two questions can\'t show everything you know about a lane. This is a starting point, not a grade.</p><p class="instr">Look at your starting point.</p>', main: { label: "See my six lanes", fn: nx } };
  if (i === 1) return { title, env: "nav", kicker: "Your six lanes", html: "<h1>Your six lanes</h1>" + laneBars(sc) + '<p class="instr">Look at each lane.</p>', main: { label: "See my top three", fn: nx } };
  if (i === 2) { const top = T.all ? R.lanes.map((l) => l.id) : topThree(sc); const pick = top.indexOf(S.lane);
    return { title, env: "nav", kicker: "Choose your lane", html: "<h1>Your top three lanes to practice</h1>" + opts(top.map((id) => "<b>" + esc(laneName(id)) + "</b>"), pick >= 0 ? pick : null) + say("LEXI", "\"You can't fix everything at once. Pick one lane for your 30-day project. You'll still learn all six.\"") + '<p class="instr">Tap the lane you want for your 30-day project.</p>',
      main: { label: "Choose this lane", disabled: !S.lane, fn: nx }, links: T.all ? [] : [{ label: "See all six lanes", fn: () => { T.all = 1; render(); } }], bind: (root) => onOpt(root, (j) => { S.lane = top[j]; save(); render(); }) }; }
  if (i === 3) return { title, env: "gold", envOpts: { gold: true }, kicker: "Your Day 30 destination", html: "<h1>" + esc(lane().project) + "</h1><p>By Day 30 you'll have built it, one 10-minute lesson at a time.</p><div class=\"res\"><b>Proof it's done:</b> " + esc(lane().proof) + '</div><p class="instr">This is what you\'ll build.</p>', main: { label: "Lock in my lane", fn: nx } };
  if (i === 4) { const v = T.lf; const ok = toNum(v) === 180;
    return { title, env: "boat", envOpts: { leak: true }, kicker: "LeakFinder", html: pic("lexi", "sm") + say("LEXI", "\"Would you notice if $15 disappeared every month? Design didn't. How much is that in one year?\"") + numInput("lf", v, "Your answer ($)") + (T.checked ? (ok ? '<p class="fb-ok">You got it: $15 × 12 = $180. Small leaks add up.</p>' : '<p class="fb-no">Not yet. Try $15 × 12.</p>') : "") + '<p class="instr">Type the yearly amount.</p>',
      main: { label: T.checked && ok ? "Keep going" : "Check my answer", fn: () => { if (T.checked && ok) nx(); else { T.checked = 1; render(); } } }, bind: (root) => { const el = root.querySelector("#lf"); el.oninput = () => { T.lf = el.value; T.checked = 0; }; } }; }
  if (i === 5) return { title, env: "nav", kicker: "Personal Readiness GPS v1", html: keySvg() + "<h1>Your Personal Readiness GPS</h1>" + gpsTable() + say("LEXI", "\"G is Goals. P is Position. S is Steps. The golden key just turned.\"") + '<p class="instr">Here\'s your map.</p>', main: { label: "Add to my Yearbook", gold: true, fn: () => { addYb("pre"); nx(); } } };
  if (i === 6) return { title, env: "night", kicker: "Cliffhanger", html: pic("lexi", "sm") + say("LEXI", "\"Design just got his first job. His first check is coming. But not all of his money is going to make it down the river…\"") + '<p class="tbc">To be continued…</p>', main: { label: "Coming Next", fn: nx } };
  if (i === 7) return damTeaser(["Design and Legacy just got their first paychecks.", "But the money in their hands is less than they expected.", "Where did the rest go?", "Here's the secret: what you earn and what you take home are two different numbers."], "Episode 001: The River Begins With You", "Finish the Pre-Game", () => { S.preDone = true; save(); go({ v: "res", i: 8 }); }, title);
  if (i === 8) return feedbackScreen("Pre-Game", () => go({ v: "home" }), title);
};
const keySvg = () => '<svg class="key" viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="32" r="12" fill="none" stroke="#B69A45" stroke-width="7"/><rect x="30" y="29" width="28" height="7" fill="#B69A45"/><rect x="48" y="36" width="5" height="9" fill="#B69A45"/><rect x="40" y="36" width="5" height="6" fill="#B69A45"/></svg>';
function gpsTable() { const sc = S.pre.score; return '<table class="t"><tr><th>G · Goals</th><td>Why: ' + esc(S.why.join(", ")) + "<br>By graduation I will: " + esc(S.after.chips.join(", ") + (S.after.text ? " · “" + S.after.text + "”" : "")) + "</td></tr><tr><th>P · Position</th><td>Ages " + ageL(S.age) + " · " + esc(R.stageTitles[S.age] || "") + "<br>Starting point: " + (sc ? sc.total + " of 12 (" + esc(sc.band) + ")" : "—") + "<br>Lane: " + esc(laneName(S.lane)) + "</td></tr><tr><th>S · Steps</th><td>8 episodes · 7 daily lessons a week · " + esc(lane().project) + " by Day 30</td></tr></table>"; }
/* Pre-Game teaser: the stage direction is the dam backdrop, not a line of text. Spoken lines use the same .say bubbles and character art as the lessons. */
function damTeaser(script, nextTitle, doneLabel, doneFn, title) {
  const cues = script.filter(Boolean);
  const beat = T.beat || 0, done = beat >= cues.length, cue = done ? "" : cues[beat];
  const rm = S.rm || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const quote = (t) => '"' + t + '"';
  const cast = '<div class="pic cut-cast" aria-hidden="true"><img class="' + (rm ? "on" : "lexi-in") + '" src="' + R.art.lexi + '" alt=""></div>';
  const body = done
    ? cast + '<div class="coming" id="coming"><div class="goldline"></div><p class="cn-k">COMING NEXT</p><h1 tabindex="-1">' + esc(nextTitle) + "</h1></div>"
    : cast + '<div class="say cue-lexi" id="cue"><h1 class="who" tabindex="-1">LEXI</h1><p class="cue-txt" id="cue-txt">' + (rm || T.snap ? esc(quote(cue)) : "") + "</p></div>";
  const advance = () => { T.beat = beat + 1; render(); };
  return { title: title || "Coming Next", env: "dam", kicker: "Post-credit scene", html: '<div class="cut">' + body + "</div>",
    main: done ? { label: doneLabel, gold: true, fn: doneFn } : { label: "Next", fn: advance },
    links: !done && !rm && !T.snap ? [{ label: "Show words now", fn: () => { T.snap = 1; render(); } }] : [],
    bind: (root) => {
      introTimers.forEach(clearTimeout); introTimers.length = 0;
      const live = document.getElementById("sr-status");
      if (live) live.textContent = done ? "Coming next. " + nextTitle : "LEXI. " + quote(cue);
      const stage = root.querySelector(".stage");
      if (stage && !done) stage.addEventListener("click", (e) => { if (e.target.closest("button, a, input, textarea, select, label")) return; if (tapOk()) advance(); });
      if (!done && !rm && !T.snap) {
        const el = root.querySelector("#cue-txt"), text = quote(cue);
        let n = 0;
        const step = () => {
          if (!el || !el.isConnected) return;
          if (T.snap) { el.textContent = text; return; }
          n += 1; el.textContent = text.slice(0, n);
          if (n < text.length) introTimers.push(setTimeout(step, 26));
        };
        step();
      }
    } };
}
function trailerScreen(lines, nextTitle, btn, fn, title) {
  return { title: title || "Coming Next", env: "night", letterbox: true, dark: true, kicker: "Post-credit scene",
    html: '<div style="text-align:center">' + lines.map((l, j) => '<p class="trl" style="animation:fadeup 1s ease both;animation-delay:' + (j * 1.1) + 's">' + esc(l) + "</p>").join("") + '<div class="goldline"></div><p style="font-weight:900;letter-spacing:.2em">COMING NEXT</p><h1>' + esc(nextTitle) + '</h1></div>', main: { label: btn, fn } };
}
function feedbackScreen(ctx, done, title) {
  const f = T.fb || (T.fb = { like: 0, easy: 0, useful: 0, text: "" });
  const row = (k, label) => '<p class="f"><b>' + label + '</b></p><div class="stars" role="group" aria-label="' + label + '">' + [1, 2, 3, 4, 5].map((n) => '<button data-r="' + k + '" data-n="' + n + '" aria-pressed="' + (f[k] === n) + '" aria-label="' + n + ' of 5">' + (f[k] >= n ? "★" : "☆") + "</button>").join("") + "</div>";
  return { title: title || "Feedback", env: "river", kicker: "Optional feedback · " + ctx, html: "<h1>How was this?</h1><p>Tap the stars. First name only. Saved on this device.</p>" + row("like", "How much did you like it?") + row("easy", "How easy was it to understand?") + row("useful", "How useful was it for your life?") + '<label class="f" for="fbt">Short comment (optional)</label><textarea class="txt" id="fbt" maxlength="280" rows="3">' + esc(f.text) + "</textarea>" + (T.saved ? '<p class="fb-ok">Saved on this device. Thank you, ' + esc(S.name) + "!</p>" : "") + '<p class="instr">Tap your ratings, then save.</p>',
    main: { label: T.saved ? "Continue" : "Save my feedback", fn: () => { if (T.saved) return done(); S.feedback.push({ ctx, name: S.name, age: S.age, like: f.like, easy: f.easy, useful: f.useful, text: f.text, date: today() }); save(); T.saved = 1; render(); } },
    links: [{ label: T.saved ? "Share feedback outside the app" : "Skip", fn: () => T.saved ? go({ v: "fbout" }) : done() }, { label: "Give Feedback (opens a new tab)", fn: () => openFb() }],
    bind: (root) => { root.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => { f[b.dataset.r] = +b.dataset.n; render(); }); const t = root.querySelector("#fbt"); t.oninput = () => { f.text = t.value.replace(/\S+@\S+/g, "[removed]").slice(0, 280); }; } };
}
SCREENS.fb = (r) => feedbackScreen(r.ctx || "General", () => back());
SCREENS.fbout = () => {
  const txt = S.feedback.map((f) => f.date + " · " + f.ctx + " · liked " + f.like + "/5 · easy " + f.easy + "/5 · useful " + f.useful + "/5" + (f.text ? " · " + f.text : "")).join("\n") || "No feedback saved yet.";
  return { title: "Feedback outside the app", env: "river", html: "<h1>Share your feedback outside the app</h1><p>Copy your saved feedback (first name and age only) and paste it into the Academy's feedback form or a message.</p>" + '<textarea class="txt" id="fo" rows="6" readonly>' + esc("From " + S.name + " (ages " + ageL(S.age) + ")\n" + txt) + "</textarea>" + (C.feedbackUrl ? '<p><a href="' + esc(C.feedbackUrl) + '" target="_blank" rel="noopener noreferrer">Open the outside feedback form</a></p>' : '<p class="note">The outside feedback form link will be added by the Academy.</p>') + (T.copied === 1 ? '<p class="fb-ok">Copied.</p>' : T.copied === 2 ? '<p class="fb-no">Couldn\'t copy. Select the text and copy it yourself.</p>' : "") + '<p class="instr">Copy, then paste it where the Academy asks.</p>',
    main: { label: "Copy my feedback", fn: () => { const el = document.getElementById("fo"); copyText(el.value, el).then((ok) => { T.copied = ok ? 1 : 2; render(); }); } } };
};

/* N-09: a real link click (works with pop-up blockers) */
function openFb() { if (!C.feedbackUrl) return false; const a = document.createElement("a"); a.href = C.feedbackUrl; a.target = "_blank"; a.rel = "noopener noreferrer"; document.body.appendChild(a); a.click(); a.remove(); return true; }
/* B-12: clipboard is async; fall back to select-and-copy */
async function copyText(text, el) {
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (e) { log.warn("clipboard", e); }
  try { let t = el; if (!t) { t = document.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(t); } t.select(); const ok = document.execCommand("copy"); if (!el) t.remove(); return ok; } catch (e) { log.warn("copy", e); return false; }
}
const seeStub = (txt) => /pay stub|gross pay|net pay/i.test(txt || "") ? [{ label: "See the pay stub", fn: () => go({ v: "stub" }) }] : [];
const STUB_STEPS = [
  { id: "all", h: "How to read a pay stub", say: "This is a pay stub. It shows where every dollar of your paycheck went. Let's look at each part." },
  { id: "period", h: "Pay period", say: "The pay period is the days of work this paycheck covers." },
  { id: "gross", h: "Gross income", say: "Gross income is all the money you earned before anything is taken out." },
  { id: "ytd", h: "Year-to-date", say: "Year-to-date means your totals since January 1." },
  { id: "net", h: "Net income", say: "Net income is the money you actually take home. It is also called take-home pay." },
  { id: "fed", h: "Federal tax", say: "Federal tax is money for the U.S. government. It comes out each payday so you don't owe a big bill later." },
  { id: "ss", h: "Social Security tax", say: "Social Security is money saved for when you retire or if you can't work." },
  { id: "med", h: "Medicare", say: "Medicare is money for health care when you are 65 or older." },
  { id: "state", h: "State tax", say: "State tax is money for your state. Some states don't have this tax." },
  { id: "recap", h: "The equation", say: "Gross minus deductions equals net. $800 minus $160 equals $640." },
  { id: "find", h: "Find take-home pay", say: "Tap the part that shows your take-home pay. This practice does not change your score." }
];
function money2(n) { return "$" + Number(n).toFixed(2); }
function dollarsWords(n) {
  const cents = Math.round(Number(n) * 100), d = Math.floor(Math.abs(cents) / 100), c = Math.abs(cents) % 100;
  const small = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const chunk = (x) => x < 20 ? small[x] : x < 100 ? tens[Math.floor(x / 10)] + (x % 10 ? "-" + small[x % 10] : "") : small[Math.floor(x / 100)] + " hundred" + (x % 100 ? " " + chunk(x % 100) : "");
  const words = chunk(d);
  return words.charAt(0).toUpperCase() + words.slice(1) + " and " + String(c).padStart(2, "0") + "/100 dollars";
}
function stubCell(part, label, value, ytd) {
  return '<div class="ps-part" data-ps="' + part + '" role="region" aria-label="' + esc(label) + '"><span class="ps-badge" aria-hidden="true"></span><span class="ps-lab">' + esc(label) + '</span><b>' + esc(value) + "</b>" + (ytd != null ? "<b>" + esc(ytd) + "</b>" : "") + "</div>";
}
function payStubHtml(step, model) {
  const on = (step && step.id) || "all";
  const m = model || {};
  const rate = m.rate != null ? m.rate : 20;
  const hours = m.hours != null ? m.hours : 40;
  const gross = m.gross != null ? m.gross : Math.round(rate * hours * 100) / 100;
  const dedRows = m.dedRows || [["fed", "Federal tax", 64.8], ["ss", "FICA Social Security", 49.6], ["med", "FICA Medicare", 11.6], ["state", "State tax", 34]];
  const dedSum = Math.round(dedRows.reduce((s, r) => s + Number(r[2]), 0) * 100) / 100;
  const ded = m.ded != null ? m.ded : dedSum;
  const net = m.net != null ? m.net : Math.round((gross - ded) * 100) / 100;
  const spot = on !== "all" && on !== "recap" && on !== "find";
  const mark = (id) => (spot && id === on ? " is-on" : "");
  const hidden = (id) => m.hide === id || ((m.hideTotal || m.hide === "ded") && id === "ded") || (m.hide === "net" && id === "net");
  const cell = (id, n) => hidden(id) ? "?" : money2(n);
  const hideCheck = !!m.hideCheck;
  const netShow = hidden("net") ? "?" : money2(net);
  const dedShow = hidden("ded") ? "?" : money2(ded);
  const logo = '<svg class="chk-logo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="4" fill="#111"/><path d="M8 22V10h6a6 6 0 010 12H8zM16 16h8" fill="none" stroke="#B69A45" stroke-width="2"/></svg>';
  const check = hideCheck ? "" : '<section class="chk" aria-label="Paycheck"><header class="chk-brand">' + logo + '<div><b>Big Box Store</b><small>100 Retail Road · Detroit, MI</small></div><div class="chk-no"><span>Check no. 1007</span><span>Date <b>Mar 20, 2026</b></span></div></header><p class="chk-pay">Pay to the order of <b>Design</b><span class="chk-amt' + mark("net") + '" data-ps="net" aria-label="Net pay ' + esc(netShow) + '">' + esc(netShow) + '</span></p><p class="chk-words">' + esc(hidden("net") ? "" : dollarsWords(net)) + '</p><p class="chk-sign"><span>Authorized signature</span><svg viewBox="0 0 140 28" aria-hidden="true"><path d="M4 18c12-14 18 10 28-2 6 8 10-12 20-4 8 6 14-10 24-2 6 4 10 2 16-6" fill="none" stroke="#1a3a6b" stroke-width="1.4"/></svg></p><p class="micr" aria-label="Fake bank numbers, not a real account">\u2446 021000021 \u2446 00010421 \u2446 1007</p></section><div class="tear" aria-hidden="true"></div>';
  const head = '<table class="stmt-head"><caption class="sr">Employee and pay period</caption><thead><tr><th scope="col">Employee</th><th scope="col">Employee ID</th><th scope="col">Check no.</th><th scope="col">Pay period</th><th scope="col">Pay date</th></tr></thead><tbody><tr class="' + mark("period") + '" data-ps="period"><th scope="row">Design</th><td>10421</td><td>1007</td><td>Mar 1–Mar 14</td><td>Mar 20</td></tr></tbody></table>';
  const incRows = m.noRate ? "" : '<tr class="' + mark("rate") + '" data-ps="rate"><th scope="row">Regular</th><td>' + money2(rate) + "</td><td>" + Number(hours).toFixed(2) + "</td><td>" + cell("gross", gross) + '</td><td class="ytd">' + cell("gross", gross) + "</td></tr>";
  const income = '<table class="earn"><caption>Income</caption><thead><tr><th scope="col">Earnings</th><th scope="col">Rate</th><th scope="col">Hours</th><th scope="col">Current</th><th scope="col" class="ytd ' + mark("ytd") + '" data-ps="ytd">YTD</th></tr></thead><tbody>' + incRows + '<tr class="' + mark("gross") + '" data-ps="gross"><th scope="row">Gross pay</th><td></td><td></td><td>' + cell("gross", gross) + '</td><td class="ytd">' + cell("gross", gross) + "</td></tr></tbody></table>";
  const deductions = '<table class="ded"><caption>Deductions</caption><thead><tr><th scope="col">Deduction</th><th scope="col">Current</th><th scope="col" class="ytd">YTD</th></tr></thead><tbody>' + dedRows.map((r) => '<tr class="' + mark(r[0]) + '" data-ps="' + r[0] + '"><th scope="row">' + esc(r[1]) + "</th><td>" + cell(r[0], r[2]) + '</td><td class="ytd">' + cell(r[0], r[2]) + "</td></tr>").join("") + '<tr class="' + mark("ded") + '" data-ps="ded"><th scope="row">Total deductions</th><td>' + dedShow + '</td><td class="ytd">' + dedShow + "</td></tr></tbody></table>";
  const summary = '<div class="sumbar" role="group" aria-label="Pay summary"><span class="' + mark("gross") + '" data-ps="gross"><small>Gross pay</small><b>' + cell("gross", gross) + '</b></span><span data-ps="ded"><small>Total deductions</small><b>' + dedShow + '</b></span><span class="' + mark("net") + '" data-ps="net"><small>Net pay</small><b>' + netShow + "</b></span></div>";
  const line = (id, label, value) => '<button type="button" class="phone-line' + mark(id) + '" data-ps="' + id + '"><span>' + esc(label) + "</span><b>" + esc(value) + "</b></button>";
  const read = '<article class="paycheck phone-read' + (spot ? " is-spot" : "") + (m.tap ? " can-tap" : "") + '" data-spot="' + esc(on) + '" aria-label="Design paycheck and earnings statement"><header class="phone-doc-h"><b>Big Box Store</b><span>Design · Mar 1–Mar 14 · Pay date Mar 20, 2026</span></header>' +
    "<h2>Earnings</h2>" + (m.noRate ? "" : line("rate", "Regular · " + Number(hours).toFixed(2) + " hours", money2(rate) + " / hour")) + line("gross", "Gross pay", cell("gross", gross)) + line("ytd", "Year to date gross", cell("gross", gross)) + line("period", "Pay period", "Mar 1–Mar 14") +
    "<h2>Taxes and deductions</h2>" + dedRows.map((r) => line(r[0], r[1], cell(r[0], r[2]))).join("") + line("ded", "Total deductions", dedShow) +
    "<h2>Net pay</h2>" + line("net", "Net pay", netShow) + "</article>";
  const wide = '<article class="paycheck-full" aria-hidden="true">' + check + '<section class="stmt" aria-label="Earnings statement"><h2 class="stmt-title">Earnings statement</h2>' + head + '<div class="stmt-cols">' + income + deductions + "</div>" + summary + "</section></article>";
  return docShell(read, wide, "See the full form");
}
function docShell(read, wide, label) {
  return '<div class="doc-shell">' + read + '<button type="button" class="pay-zoom" aria-pressed="false">' + esc(label || "See the full form") + '</button><div class="pay-full" hidden>' + wide + "</div></div>";
}
function fitPay(root) {
  root.querySelectorAll(".doc-shell").forEach((shell) => {
    const btn = shell.querySelector(".pay-zoom"), full = shell.querySelector(".pay-full");
    if (!btn || !full || btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.onclick = () => {
      const open = full.hidden;
      full.hidden = !open;
      btn.textContent = open ? "See the readable form" : "See the full form";
      btn.setAttribute("aria-pressed", open ? "true" : "false");
    };
  });
}
function linkTerms(s) {
  const words = [["take-home pay", "net"], ["Social Security", "ss"], ["adjusted gross income", "agi"], ["standard deduction", "standard"], ["debt-to-income", "dti"], ["loan-to-value", "ltv"], ["down payment", "down"], ["credit report", "report"], ["Form 1040", "form1040"], ["hourly rate", "rate"], ["gross pay", "gross"], ["net pay", "net"], ["Federal tax", "fed"], ["State tax", "state"], ["pay period", "period"], ["deductions", "deduction"], ["deduction", "deduction"], ["Medicare", "med"], ["withholding", "withhold"], ["utilization", "utilization"], ["tradeline", "tradeline"], ["appraisal", "appraisal"], ["collection", "collection"], ["reserves", "reserves"], ["inquiry", "inquiry"], ["FICA", "ss"], ["YTD", "ytd"], ["W-2", "w2"], ["1099", "form1099"], ["W-4", "w4"]];
  const map = {};
  words.forEach(([w, id]) => { map[w.toLowerCase()] = id; });
  const re = new RegExp("\\b(" + words.map(([w]) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\b", "gi");
  return esc(s).replace(re, (m) => '<button type="button" class="glink" data-gloss="' + map[m.toLowerCase()] + '">' + m + "</button>");
}
function markPicked(root, id) {
  if (!id) return;
  root.querySelectorAll('.paycheck [data-ps="' + id + '"]').forEach((el) => el.classList.add("picked"));
}
function qStubHtml(stub, tap) {
  const m = Object.assign({}, stub || {}, { tap: !!tap });
  const id = tap ? "all" : (m.spot || m.hide || "all");
  return payStubHtml({ id: id }, m);
}
function bindGloss(root) {
  root.querySelectorAll("[data-gloss]").forEach((b) => b.onclick = (e) => { e.stopPropagation(); go({ v: "gloss", id: b.dataset.gloss }); });
}
function bindTapStub(root, onPick) {
  root.querySelectorAll(".paycheck [data-ps]").forEach((el) => {
    el.setAttribute("role", "button");
    el.tabIndex = 0;
    const hit = () => onPick(el.getAttribute("data-ps"));
    el.onclick = hit;
    el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(); } };
  });
  fitPay(root);
  bindGloss(root);
}
function questionStub(it) { return it && it.stub ? it.stub : null; }
function needsCalc(it) {
  if (!it) return false;
  if (it.type === "num") return true;
  return /\$|\d/.test((it.q || "") + " " + (it.text || ""));
}
const ICON_CALC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ICON_STUB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function specFromScene(sc) {
  const blank = { stub: {}, reveal: false };
  if (!sc) return blank;
  const itemSpec = (it) => {
    if (!it) return blank;
    const stub = it.stub || {};
    if (it.type === "tap") return { stub: stub, reveal: false };
    return { stub: stub, reveal: !!(stub.hide || stub.spot) };
  };
  if (sc.t === "find") return { stub: sc.stub || {}, reveal: false };
  if (sc.t === "kc" || sc.t === "challenge" || sc.t === "quiz" || sc.t === "baseline") {
    const items = sc.items || [];
    const k = (sc.t === "challenge" || sc.t === "quiz") ? (T.k == null ? -1 : T.k) : (T.k || 0);
    if (k < 0 || k >= items.length) return blank;
    return itemSpec(items[k]);
  }
  if (sc.t === "calc" && sc.id === "w4") return { stub: { spot: "fed" }, reveal: true };
  if (sc.t === "w4form") return { stub: { spot: "fed" }, reveal: true };
  if (sc.stub) return { stub: sc.stub, reveal: !!(sc.stub.hide || sc.stub.spot) };
  return blank;
}
function payMathSpec(sc) {
  if (!sc) return null;
  if (sc.t === "stub" || sc.t === "w4form" || sc.t === "find") return specFromScene(sc);
  if (sc.t === "calc" && (sc.id === "netpay" || sc.id === "w4")) return specFromScene(sc);
  if (sc.stub) return specFromScene(sc);
  if ((sc.t === "kc" || sc.t === "quiz" || sc.t === "challenge" || sc.t === "baseline") && (sc.items || []).some((it) => it.stub)) return specFromScene(sc);
  return null;
}
function payToolsHtml(spec) {
  const open = T.tool;
  const pills = '<div class="tools" role="toolbar" aria-label="Helpers"><button type="button" class="tool" id="toolCalc" aria-haspopup="dialog" aria-expanded="' + (open === "calc" ? "true" : "false") + '" aria-controls="toolSheet">' + ICON_CALC + "<span>Calculator</span></button><button type=\"button\" class=\"tool\" id=\"toolStub\" aria-haspopup=\"dialog\" aria-expanded=\"" + (open === "stub" ? "true" : "false") + '" aria-controls="toolSheet">' + ICON_STUB + "<span>Pay stub</span></button></div>";
  if (open !== "calc" && open !== "stub") return pills;
  const title = open === "calc" ? "Calculator" : "Pay stub";
  const body = open === "calc" ? calcPad() + '<p class="note">The calculator does not fill in or check your answer.</p>' : payStubHtml({ id: spec.reveal ? ((spec.stub && (spec.stub.spot || spec.stub.hide)) || "all") : "all" }, spec.stub || {});
  return pills + '<div class="sheet-back" data-tool-close="1"></div><div class="sheet tool-sheet" id="toolSheet" role="dialog" aria-modal="true" aria-labelledby="toolTitle" tabindex="-1"><div class="sheet-bar"><h2 id="toolTitle">' + title + '</h2><button type="button" class="sheet-close" id="toolClose" aria-label="Close the ' + title.toLowerCase() + '">Close</button></div><div class="sheet-body">' + body + "</div></div>";
}
function bindPayTools(root) {
  const open = (which) => { T.tool = which; T.toolFrom = which === "calc" ? "toolCalc" : "toolStub"; render(); };
  const shut = () => { const id = T.toolFrom || "toolCalc"; T.tool = 0; render(); const b = document.getElementById(id); if (b) b.focus(); };
  const c = root.querySelector("#toolCalc"), s = root.querySelector("#toolStub");
  if (c) c.onclick = () => open("calc");
  if (s) s.onclick = () => open("stub");
  root.querySelectorAll("[data-tool-close]").forEach((el) => { el.onclick = shut; });
  const closeBtn = root.querySelector("#toolClose");
  if (closeBtn) closeBtn.onclick = shut;
  const sheet = root.querySelector("#toolSheet");
  if (window.__toolEsc) document.removeEventListener("keydown", window.__toolEsc);
  window.__toolEsc = (e) => { if (T.tool && e.key === "Escape") { e.preventDefault(); shut(); } };
  document.addEventListener("keydown", window.__toolEsc);
  if (!sheet) return;
  const focusables = () => [...sheet.querySelectorAll("button, [href], input, [tabindex]")].filter((el) => !el.disabled && el.tabIndex >= 0);
  sheet.focus();
  setTimeout(() => { const live = document.getElementById("toolSheet"); if (live && T.tool) live.focus(); }, 40);
  fitPay(root);
  if (T.tool === "calc") bindPad(root);
  sheet.onkeydown = (e) => {
    if (e.key === "Escape") { e.preventDefault(); shut(); return; }
    if (e.key === "Tab") {
      const list = focusables();
      if (!list.length) { e.preventDefault(); return; }
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !sheet.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
      return;
    }
    if (T.tool !== "calc") return;
    const map = { "*": "×", "/": "÷", "-": "−", Enter: "=", "=": "=", c: "C", C: "C", Backspace: "bs" };
    const k = map[e.key] || ((/^[0-9.]$/.test(e.key)) ? e.key : "");
    if (!k || e.target !== sheet) return;
    e.preventDefault();
    if (k === "bs") T.cexp = String(T.cexp || "").slice(0, -1);
    else if (k === "C") T.cexp = "";
    else if (k === "=") { const shown = calcShown(calcEval(T.cexp || "")); T.cerr = shown.err || ""; T.cexp = shown.text || T.cexp; }
    else T.cexp = (T.cexp || "") + k;
    const d = root.querySelector("#cdisp"); if (d) d.textContent = T.cexp || "0";
  };
}
function aidHtml(it) {
  const stub = questionStub(it);
  let h = "";
  if (stub) h += '<details class="stub-fold" open><summary>See the pay stub</summary>' + qStubHtml(stub, false) + "</details>";
  if (needsCalc(it) && !payToolsOn) h += '<button type="button" class="link" id="calcOpen">Calculator</button>' + (T.calc ? '<div class="sheet-back" data-calc-close="1"></div><div class="sheet calc-sheet" role="dialog" aria-modal="true" aria-labelledby="calcTitle" tabindex="-1"><div class="sheet-bar"><h2 id="calcTitle">Calculator</h2><button type="button" class="sheet-close" id="calcClose" aria-label="Close the calculator">Close</button></div><div class="sheet-body">' + calcPad() + "</div></div>" : "");
  return h;
}
function bindAids(root) {
  const open = root.querySelector("#calcOpen");
  if (open) open.onclick = () => { T.calc = 1; render(); };
  const close = root.querySelector("#calcClose");
  if (close) close.onclick = () => { T.calc = 0; render(); };
  root.querySelectorAll("[data-calc-close]").forEach((el) => { el.onclick = () => { T.calc = 0; render(); }; });
  bindPad(root);
  fitPay(root);
  const sheet = root.querySelector(".calc-sheet");
  if (sheet) {
    sheet.focus();
    sheet.onkeydown = (e) => {
      const map = { "*": "×", "/": "÷", "-": "−", Enter: "=", "=": "=", Escape: "esc", c: "C", C: "C", Backspace: "bs" };
      if (e.key === "Escape") { e.preventDefault(); T.calc = 0; render(); return; }
      const k = map[e.key] || ((/^[0-9.]$/.test(e.key)) ? e.key : "");
      if (!k) return;
      e.preventDefault();
      if (k === "bs") { T.cexp = String(T.cexp || "").slice(0, -1); }
      else if (k === "esc") { T.calc = 0; render(); return; }
      else if (k === "C") T.cexp = "";
      else if (k === "=") { const shown = calcShown(calcEval(T.cexp || "")); T.cerr = shown.err || ""; T.cexp = shown.text || T.cexp; }
      else T.cexp = (T.cexp || "") + k;
      const d = root.querySelector("#cdisp"); if (d) d.textContent = T.cexp || "0";
    };
  }
}
function payStubLesson(done) {
  const i = Math.min(T.ps || 0, STUB_STEPS.length - 1), step = STUB_STEPS[i], last = i === STUB_STEPS.length - 1;
  const want = step.id === "find" ? "net" : (step.id === "all" || step.id === "recap" ? "" : step.id);
  const got = !want || T.psHit === want;
  let html = pic("lexi", "sm") + "<h1>" + esc(step.h) + "</h1>";
  if (step.id !== "recap") html += phoneStubHtml();
  else html += '<div class="ps-eq" role="group" aria-label="800 dollars minus 160 dollars equals 640 dollars"><span>Gross<br><b>$800</b></span><span aria-hidden="true">−</span><span>Deductions<br><b>$160</b></span><span aria-hidden="true">=</span><span>Net<br><b>$640</b></span></div>';
  html += say("LEXI", "\"" + esc(step.say) + "\"");
  if (T.psMsg) html += say("LEXI", "\"" + esc(T.psMsg) + "\"");
  if (want) html += '<p class="instr">Tap that line.</p>';
  const go = () => { if (want && T.psHit !== want) return; T.psMsg = ""; T.psHit = ""; if (last) done(); else { T.ps = i + 1; render(); } };
  return { title: "How to read a pay stub", env: "dam", kicker: "Pay stub", html,
    main: { label: last ? "Continue" : "Next", disabled: !got, need: got ? "" : want, fn: go },
    links: [{ label: "Pay stub words", fn: () => go({ v: "gloss", w: 1 }) }],
    bind: (root) => {
      const live = document.getElementById("sr-status");
      if (live) live.textContent = step.h + ". " + step.say;
      if (want && got) root.querySelectorAll('[data-line="' + want + '"]').forEach((el) => el.classList.add("found"));
      if (!want) return;
      bindDocTap(root, null, (id) => {
        if (id === want) { T.psHit = id; T.psMsg = step.id === "find" ? "Yes. That is the money you take home." : "Yes. That is the line."; }
        else { T.psHit = ""; T.psMsg = "Not that line. Look again."; }
        render();
      });
    } };
}
SCREENS.stub = () => payStubLesson(() => back());
function gIcon(name) {
  const s = {
    doc: '<rect x="7" y="3" width="18" height="26" rx="2" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M11 10h10M11 15h10M11 20h6" stroke="#fff" stroke-width="1.6"/>',
    cal: '<rect x="5" y="7" width="22" height="20" rx="2" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M5 13h22M11 4v6M21 4v6" stroke="#B69A45" stroke-width="2"/>',
    coin: '<circle cx="16" cy="16" r="10" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M16 10v12M13 13h5a2 2 0 010 4h-4a2 2 0 000 4h6" stroke="#fff" stroke-width="1.6" fill="none"/>',
    home: '<path d="M6 15 L16 6 L26 15 V26 H6Z" fill="none" stroke="#B69A45" stroke-width="2"/>',
    minus: '<path d="M8 16h16" stroke="#B69A45" stroke-width="3"/>',
    plus: '<path d="M8 16h16M16 8v16" stroke="#B69A45" stroke-width="3"/>',
    flag: '<path d="M8 28V6h14l-2 5 2 5H8" fill="none" stroke="#B69A45" stroke-width="2"/>',
    shield: '<path d="M16 4l10 4v8c0 6-4 10-10 12C10 26 6 22 6 16V8z" fill="none" stroke="#B69A45" stroke-width="2"/>',
    heart: '<path d="M16 26s-9-6-9-12a5 5 0 019-3 5 5 0 019 3c0 6-9 12-9 12z" fill="none" stroke="#B69A45" stroke-width="2"/>',
    pin: '<circle cx="16" cy="12" r="4" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M16 16v12" stroke="#B69A45" stroke-width="2"/>',
    sum: '<path d="M8 8h16L14 16l10 8H8" fill="none" stroke="#B69A45" stroke-width="2"/>',
    clock: '<circle cx="16" cy="16" r="10" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M16 10v7l4 3" stroke="#fff" stroke-width="1.6"/>',
    form: '<rect x="6" y="4" width="20" height="24" rx="2" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M10 12h12M10 17h12M10 22h8" stroke="#fff" stroke-width="1.5"/>',
    card: '<rect x="4" y="8" width="24" height="16" rx="2" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M4 14h24" stroke="#B69A45" stroke-width="2"/>',
    anchor: '<circle cx="16" cy="8" r="3" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M16 11v14M8 20c2 6 14 6 16 0" fill="none" stroke="#B69A45" stroke-width="2"/>',
    percent: '<circle cx="10" cy="10" r="3" fill="none" stroke="#B69A45" stroke-width="2"/><circle cx="22" cy="22" r="3" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M22 8L10 24" stroke="#B69A45" stroke-width="2"/>',
    star: '<path d="M16 4l3 8h8l-6 5 2 8-7-4-7 4 2-8-6-5h8z" fill="none" stroke="#B69A45" stroke-width="1.6"/>',
    flow: '<path d="M4 20c4-8 8 8 12 0s8 8 12 0" fill="none" stroke="#B69A45" stroke-width="2"/>',
    jar: '<path d="M10 10h12v16a6 6 0 01-12 0zM8 10h16" fill="none" stroke="#B69A45" stroke-width="2"/>',
    list: '<path d="M8 8h16M8 16h16M8 24h16" stroke="#B69A45" stroke-width="2"/>',
    house: '<path d="M4 16L16 6l12 10v12H4z" fill="none" stroke="#B69A45" stroke-width="2"/>',
    key: '<circle cx="10" cy="16" r="5" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M14 16h12M22 16v4M18 16v3" stroke="#B69A45" stroke-width="2"/>',
    scale: '<path d="M16 6v20M6 26h20M8 12h16" stroke="#B69A45" stroke-width="2"/><path d="M8 12l-4 8h8zM24 12l-4 8h8z" fill="none" stroke="#B69A45" stroke-width="1.6"/>',
    tool: '<path d="M8 22l10-10 4 4L12 26zM18 8l6 6" stroke="#B69A45" stroke-width="2" fill="none"/>',
    warn: '<path d="M16 4l12 22H4z" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M16 12v6M16 22v2" stroke="#fff" stroke-width="2"/>',
    people: '<circle cx="12" cy="10" r="3" fill="none" stroke="#B69A45" stroke-width="1.6"/><circle cx="21" cy="11" r="2.5" fill="none" stroke="#B69A45" stroke-width="1.6"/><path d="M6 24c1-5 4-7 6-7s5 2 6 7M18 24c.5-4 2-5 4-5 2 0 3 2 4 5" stroke="#B69A45" stroke-width="1.6" fill="none"/>',
    hand: '<path d="M12 16v-6a2 2 0 014 0v6M16 14V8a2 2 0 014 0v8M20 16v-4a2 2 0 014 0v8c0 5-3 8-8 8h-2c-3 0-6-2-6-6v-4a2 2 0 014 0" fill="none" stroke="#B69A45" stroke-width="1.5"/>',
    chat: '<path d="M6 8h20v12H12l-6 5z" fill="none" stroke="#B69A45" stroke-width="2"/>',
    pen: '<path d="M8 24l4-1 12-14-3-3L9 20z" fill="none" stroke="#B69A45" stroke-width="1.6"/>',
    lock: '<rect x="8" y="14" width="16" height="12" rx="2" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M12 14V10a4 4 0 018 0v4" fill="none" stroke="#B69A45" stroke-width="2"/>',
    check: '<circle cx="16" cy="16" r="10" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M10 16l4 4 8-8" fill="none" stroke="#fff" stroke-width="2"/>',
    in: '<path d="M6 16h14M14 10l6 6-6 6" fill="none" stroke="#B69A45" stroke-width="2"/>',
    out: '<path d="M26 16H12M18 10l-6 6 6 6" fill="none" stroke="#B69A45" stroke-width="2"/>',
    spark: '<path d="M16 4l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" fill="none" stroke="#B69A45" stroke-width="1.5"/>'
  };
  return '<svg class="gico" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' + (s[name] || s.doc) + "</svg>";
}
SCREENS.gloss = (r) => {
  const weeks = RLRA.glossWeeks, words = RLRA.gloss;
  if (r && r.id) {
    const term = words.find((t) => t.id === r.id);
    const back = () => go({ v: "gloss", w: term ? term.week : 1 });
    if (!term) return { title: "Glossary", env: "nav", kicker: "Words", html: "<h1>Word not found</h1>", main: { label: "All weeks", fn: () => go({ v: "gloss" }) } };
    return { title: term.word, env: "nav", kicker: "Week " + term.week + " · Word", html: pic("lexi", "sm") + gIcon(term.icon) + "<h1>" + esc(term.word) + "</h1><p>" + esc(term.def) + "</p><p class=\"res\"><b>Example:</b> " + esc(term.ex) + "</p>" + (term.id === "stub" ? "" : ""),
      main: { label: "Back to words", fn: back }, links: term.id === "stub" ? [{ label: "See the pay stub", fn: () => go({ v: "stub" }) }] : (term.id === "w4" || term.id === "withhold" ? [{ label: "See the W-4", fn: () => go({ v: "w4" }) }] : []) };
  }
  if (r && r.w != null) {
    const meta = weeks.find((w) => String(w.id) === String(r.w)) || weeks[0];
    const list = words.filter((t) => String(t.week) === String(r.w));
    const cards = list.map((t) => '<button class="gcard' + (T.g === t.id ? " open" : "") + '" data-g="' + esc(t.id) + '" aria-expanded="' + (T.g === t.id) + '" aria-label="' + esc(t.word) + '">' + gIcon(t.icon) + "<b>" + esc(t.word) + "</b>" + (T.g === t.id ? '<span class="gback"><span>' + esc(t.def) + '</span><span class="ex">' + esc(t.ex) + "</span></span>" : "") + "</button>").join("");
    return { title: meta.label + " words", env: "nav", kicker: meta.label, html: "<h1>" + esc(meta.title) + "</h1><p class=\"instr\">Tap a word.</p><div class=\"ggrid\">" + cards + "</div>",
      main: { label: "All weeks", fn: () => go({ v: "gloss" }) },
      bind: (root) => root.querySelectorAll("[data-g]").forEach((b) => b.onclick = () => { T.g = T.g === b.dataset.g ? "" : b.dataset.g; render(); }) };
  }
  const cards = weeks.map((w) => '<button class="gweek" data-gw="' + esc(w.id) + '"><b>' + esc(w.label) + "</b><span>" + esc(w.title) + "</span></button>").join("");
  return { title: "Glossary", env: "river", kicker: "Words", html: pic("lexi", "sm") + "<h1>Words for each lesson</h1><p>Tap a week. Each card shows one word, what it means, and an example.</p><div class=\"gweeks\">" + cards + "</div>",
    main: { label: "Back to Home", fn: () => go({ v: "home" }) },
    bind: (root) => root.querySelectorAll("[data-gw]").forEach((b) => b.onclick = () => go({ v: "gloss", w: b.dataset.gw })) };
};
SCREENS.disc = () => ({ title: R.disclaimer.title, env: "river", kicker: "Before you begin", html: pic("lexi", "sm") + "<h1>" + esc(R.disclaimer.title) + "</h1>" + R.disclaimer.lines.map((l) => "<p>" + esc(l) + "</p>").join("") + '<p class="instr">Read this, then tap I Understand.</p>', main: { label: "I Understand", gold: true, fn: () => { S.discOK = today(); save(); go(S.introSeen ? { v: "home" } : { v: "intro" }, false); } } });
SCREENS.about = () => ({ title: "About", env: "river", kicker: "About the Academy", bind: (root) => { const b = root.querySelector("[data-tester]"); if (b) b.onclick = () => { S.unlockAll = !S.unlockAll; save(); render(); }; }, html: "<h1>Real Life Readiness Academy</h1><p>Building Wealth and Legacy With AI · by Adriane Mayes and Enyka Gaines</p><p class=\"motto\">" + esc(R.motto) + "</p><h2>" + esc(R.disclaimer.title) + "</h2>" + R.disclaimer.lines.map((l) => "<p>" + esc(l) + "</p>").join("") + '<p class="note">' + esc(C.version) + '. Pretend data only. Progress is saved on this device.</p>' +
  '<h2>Tester tools</h2><p class="note">For Adriane, Enyka and reviewers only. Opens every week so you can review any scene. A certificate earned this way is marked as a tester preview.</p><div class="opts"><button class="opt" data-tester="1" aria-pressed="' + !!S.unlockAll + '">Unlock all weeks (testers): <b>' + (S.unlockAll ? "On" : "Off") + '</b></button></div><p class="instr">Read the disclaimer.</p>', main: { label: S.discOK ? "Back to where I was" : "I Understand", fn: () => { if (!S.discOK) { S.discOK = today(); save(); go({ v: "intro" }, false); } else back(); } }, links: [{ label: "Give Feedback (opens a new tab)", fn: () => openFb() }] });
/* My Records and Documentation Playbook (Yearbook item 17; approved by Adriane, Dec 9). Status only: never real documents, numbers or passwords. */
const RECS = [[1, "Pay stubs and bank statements"], [2, "Credit reports and my debt list"], [3, "Income records (sales, invoices, 1099s)"], [4, "Lease, insurance and housing papers"], [5, "Legacy Vault: insurance, beneficiary forms, wishes"], [6, "Contracts and offer letters"], [7, "Tax records (W-2s, 1099s, returns)"], [8, "Product documents (PRD, test log, prompts)"]];
const RHAVE = ["I have it", "Not yet"], RWHERE = ["Home folder", "Locked box", "Secure digital folder", "A trusted adult keeps it"], RWHO = ["Only me", "A trusted family member", "Parent or guardian", "A professional"];
SCREENS.rec = (r) => {
  const n = r.n || 0, title = "My Records and Documentation Playbook";
  if (n === 0) return { title, env: "nav", kicker: "Yearbook item 17", html: keySvg() + "<h1>My Records and Documentation Playbook</h1><p>Each week adds one kind of record. You mark if you have it, where it's kept and who can reach it.</p>" + '<table class="t"><tr><th>Week</th><th>Record</th><th>Status</th></tr>' + RECS.map(([w, l]) => { const x = S.rec[w] || {}; return "<tr><td>" + w + "</td><td>" + esc(l) + '</td><td class="st">' + (!weekOpen(w) ? "Opens in Week " + w : x.have ? esc(x.have) : "Not started") + "</td></tr>"; }).join("") + '</table><p class="note">Status only. Never type real documents, account numbers or passwords.</p><p class="instr">Start with the first open week.</p>', main: { label: "Update my records", fn: () => go({ v: "rec", n: 1 }) } };
  if (n > 8) { return { title, env: "gold", envOpts: { gold: true }, kicker: "Records saved", html: keySvg() + "<h1>Records checklist saved</h1><p>Added to your Yearbook as item 17. Come back each week to add more.</p>", main: { label: "Back to Home", fn: () => go({ v: "home" }) } }; }
  const [w, label] = RECS[n - 1], x = S.rec[w] || {}, nx = () => go({ v: "rec", n: n + 1 });
  if (!weekOpen(w)) return { title, env: "nav", kicker: "Week " + w + " · Record " + n + " of 8", html: "<h1>" + esc(label) + "</h1><p>This opens when you reach Week " + w + ".</p>", main: { label: "Next", fn: nx } };
  const grp = (k, list, h) => "<h2>" + h + '</h2><div class="chips">' + list.map((o) => '<button class="chip" data-rk="' + k + '" data-rv="' + esc(o) + '" aria-pressed="' + (x[k] === o) + '">' + esc(o) + "</button>").join("") + "</div>";
  return { title, env: "nav", kicker: "Week " + w + " · Record " + n + " of 8", html: "<h1>" + esc(label) + "</h1>" + grp("have", RHAVE, "Do you have it?") + grp("where", RWHERE, "Where is it kept?") + grp("who", RWHO, "Who can reach it?") + '<p class="note">Status only. No real documents, numbers or passwords.</p><p class="instr">Tap one answer in each row.</p>', main: { label: "Save and continue", fn: () => { if (n === 8) addYb("rec"); save(); nx(); } },
    bind: (root) => root.querySelectorAll("[data-rk]").forEach((b) => b.onclick = () => { x[b.dataset.rk] = b.dataset.rv; S.rec[w] = x; save(); render(); }) };
};

/* ---------- progress helpers ---------- */
const wk = (n) => S.weeks[n] || { i: 0, done: false };          /* read-only */
const wkW = (n) => S.weeks[n] || (S.weeks[n] = { i: 0, done: false }); /* for writes */
function weekChallengeCount(n) {
  let count = 0;
  for (let d = (n - 1) * 7 + 1; d <= n * 7; d++) if (S.days[d]) count++;
  return count;
}
function weekChallengesDone(n) { return weekChallengeCount(n) === 7; }
function weekComplete(n) { return !!(S.weeks[n] && S.weeks[n].done && weekChallengesDone(n)); }
function nextChallenge(n) {
  if (!(S.weeks[n] && S.weeks[n].done) && !S.unlockAll) return null;
  for (let d = (n - 1) * 7 + 1; d <= n * 7; d++) if (!S.days[d]) return d;
  return null;
}
const weekOpen = (n) => S.unlockAll || (n === 1 ? !!S.preDone : weekComplete(n - 1));
const dayOpen = (d) => {
  if (S.days[d]) return true;
  if (S.unlockAll) return true;
  const n = Math.ceil(d / 7);
  if (!(S.weeks[n] && S.weeks[n].done)) return false;
  return (d - 1) % 7 === 0 || !!S.days[d - 1];
};
const finOpen = () => S.unlockAll || weekComplete(8);
function addYb(k) { S.yb[k] = today(); save(); }
/* Yearbook chapters, keyed by name (schema v2) */
const YB = [["pre", "Pre-Game", "Personal Readiness GPS"]].concat(R.weeks.map((w) => ["w" + w.n, "Week " + w.n, w.deliverable])).concat([["grad", "Graduation", "Growth Report, Certificate, 90-Day Action Plan and Letter to My Future Self"], ["rec", "Every week", "My Records and Documentation Playbook"]]).concat(R.bonuses.map((b) => ["b:" + b.id, b.num + " (optional)", b.deliverable]));
function nextStep() {
  if (!S.preDone) {
    if (!S.introSeen) return { label: "Start the opening", r: { v: "intro", i: 0 } };
    if (!S.name) return { label: "Tell LEXI your name", r: { v: "pg", i: 1 } };
    if (!S.age) return { label: "Choose a life stage", r: { v: "pg", i: 2 } };
    if (!S.pre.done) return { label: "Continue the 12 questions", r: { v: "qa", ph: "pre", i: 0 } };
    return { label: "Finish your Day 1 blueprint", r: { v: "fivef", when: "day1", i: 0 } };
  }
  for (const w of R.weeks) {
    if (!weekOpen(w.n)) continue;
    if (!wk(w.n).done) return { label: "Continue Week " + w.n + ": " + ((R.lessons[w.n] && R.lessons[w.n].title) || w.title), r: { v: "lesson", n: w.n, i: wk(w.n).i || 0, started: wk(w.n).i ? 1 : 0 } };
    const day = nextChallenge(w.n);
    if (day) return { label: "Week " + w.n + " Mini Challenges · Challenge " + ((day - 1) % 7 + 1) + " of 7", r: { v: "day", d: day, i: 0 } };
  }
  if (finOpen() && !S.post.done) return { label: "Start the Post-Assessment", r: { v: "fin", i: 0 } };
  if (S.post.done && !(S.fivef && S.fivef.week8Done)) return { label: "See Day 1 You vs. Week 8 You", r: { v: "fivef", when: "week8", i: 0 } };
  return { label: "See my certificate", r: { v: "fin", i: 7 } };
}
function isoPrev(iso) {
  const p = iso.split("-").map(Number), dt = new Date(p[0], p[1] - 1, p[2]);
  dt.setDate(dt.getDate() - 1);
  return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
}
function streakDates() {
  const dates = new Set();
  Object.keys(S.days || {}).forEach((k) => { const v = S.days[k]; if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v)) dates.add(v); });
  if (S.streak && Array.isArray(S.streak.dates)) S.streak.dates.forEach((d) => { if (typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)) dates.add(d); });
  return dates;
}
function streakCount() {
  const dates = streakDates();
  const now = today();
  let cursor = dates.has(now) ? now : isoPrev(now);
  if (!dates.has(cursor)) return 0;
  let n = 0;
  while (dates.has(cursor) && n < 4000) { n++; cursor = isoPrev(cursor); }
  return n;
}
function rememberStreak() {
  const dates = Array.from(streakDates());
  S.streak = { n: streakCount(), asOf: today(), dates: dates };
}
function progressStats() {
  const eps = R.weeks.filter((w) => wk(w.n).done).length;
  const days = Object.keys(S.days || {}).filter((k) => S.days[k]).length;
  return { eps: eps, days: days, pct: Math.round(days / C.days * 100), streak: streakCount() };
}
function focusWeek() {
  if (!S.preDone) return null;
  for (const w of R.weeks) if (weekOpen(w.n) && !weekComplete(w.n)) return w;
  return R.weeks[R.weeks.length - 1];
}
function dayButtons(n) {
  const w = R.weeks[n - 1];
  let marked = false;
  return '<div class="dots" aria-label="Days for ' + esc(w.title) + '">' + w.daily.map((name, i) => {
    const d = (n - 1) * 7 + i + 1, done = !!S.days[d], open = dayOpen(d);
    const todayMark = open && !done && !marked;
    if (todayMark) marked = true;
    const cls = done ? "done" : todayMark ? "today" : "";
    return '<button type="button" class="' + cls + '"' + (open ? ' data-go=\'' + JSON.stringify({ v: "day", d: d, i: 0 }) + "'" : " disabled") + ' aria-label="Mini challenge ' + (i + 1) + " " + esc(name) + (done ? ", done" : todayMark ? ", today" : ", locked") + '">' + (i + 1) + "</button>";
  }).join("") + "</div>";
}
function outcomeList(w) {
  return (w.outcomes || []).map((o) => "<li>" + esc(o) + "</li>").join("");
}
function overviewSlide(row, n) {
  if (!row) return "<p>Eight weeks are loading.</p>";
  const done = wk(row.n).done, open = weekOpen(row.n);
  const state = done ? "Done" : open ? "Now" : "Locked";
  const dots = (R.overview || []).map((_, j) => '<i class="' + (j === n ? "on" : "") + '"></i>').join("");
  return '<article class="ovcard"><p class="ovnum">' + (n + 1) + " of 8</p><h1>" + esc(row.short) + "</h1><p class=\"ovtitle\">" + esc(row.title) + "</p><ul class=\"outs\">" + row.outcomes.map((o) => "<li>" + esc(o) + "</li>").join("") + "</ul><p>" + state + '</p><div class="ovdots" aria-hidden="true">' + dots + "</div></article>";
}
let lexiMood = 0;
const LEXI_MOODS = [
  ["Welcoming", "Hey. I am LEXI. You make the call."],
  ["Teaching", "One idea at a time. I will walk the next step with you."],
  ["Thinking", "I am thinking it through with you."],
  ["Encouraging", "You can do the next small step."],
  ["Celebrating", "Look how far you have come."]
];
function bindGo(root) { root.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => go(JSON.parse(b.dataset.go))); }
const TOOLS = {
  docs: { title: "Documents", sub: "Read practice forms from class", blurb: "Open the teaching copies of pay stubs, W-4s, and other papers from each week.", about: "These are practice papers from the lessons. You can read a form here before you use it in class.", tip: "They are pretend. Never type a real Social Security number.", go: { v: "docs" }, start: "Open documents" },
  sim: { title: "Simulator", sub: "Try a pretend money life", blurb: "Practice Grand River choices with made-up dollars and see what changes.", about: "The simulator lets you try a made-up life on the river. The dollars are not a real account.", tip: "Change one choice at a time so you can see the current move.", go: { v: "sim" }, start: "Start simulator" },
  own: { title: "Ownership", sub: "Check if you are ready", blurb: "Walk through what ownership asks of you before you say yes to a payment.", about: "This check helps you see if you can name the real costs of owning. It does not approve a loan.", tip: "Ready means you can name the costs, not just the monthly number.", go: { v: "own" }, start: "Open the check" },
  yb: { title: "Yearbook", sub: "See chapters you finished", blurb: "Look at the chapters saved from episodes you have already finished.", about: "Your yearbook keeps one chapter for each episode you finish. Empty chapters stay empty until the work is done.", tip: "It is built only from what you entered. Nothing is added for you.", go: { v: "yb" }, start: "Open yearbook" },
  gloss: { title: "Glossary", sub: "Learn one money word", blurb: "Read one money word at a time, with a plain meaning and a short example.", about: "Each card is one word, what it means, and an example. Pick a week and read slowly.", tip: "If a word is new, read the example before you move on.", go: { v: "gloss" }, start: "Open the glossary" },
  calc: { title: "Calculators", sub: "Math that lives in class", blurb: "See the names of the math tools. They open inside the lesson that teaches them.", about: "These calculators stay with the week that introduces them. This list names them. It does not run the math by itself.", tip: "Go to that week's lesson when you want to use the numbers.", go: { v: "toolkit", id: "calc" }, start: "See the list" },
  bonus: { title: "Bonus lessons", sub: "Optional stories after a week", blurb: "Extra lessons that open after a week. They never block graduation.", about: "Bonus lessons are optional stories. They unlock after a week, and you can skip them and still finish.", tip: "No price is shown here. A bonus is for learning, not for sale.", go: { v: "toolkit", id: "bonus" }, start: "See bonus lessons" }
};
function toolIcon(id) {
  const p = {
    docs: '<rect x="7" y="4" width="18" height="24" rx="2" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M11 11h10M11 16h10M11 21h6" stroke="#111" stroke-width="1.6"/>',
    sim: '<circle cx="16" cy="16" r="10" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M16 8v8l5 3" stroke="#111" stroke-width="1.8" stroke-linecap="round"/>',
    own: '<path d="M6 14 L16 6 L26 14 V26 H6 Z" fill="none" stroke="#B69A45" stroke-width="2"/>',
    yb: '<path d="M7 6h14a3 3 0 013 3v17H10a3 3 0 00-3 3V6z" fill="none" stroke="#B69A45" stroke-width="2"/>',
    gloss: '<circle cx="14" cy="14" r="7" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M19 19l6 6" stroke="#111" stroke-width="2" stroke-linecap="round"/>',
    calc: '<rect x="6" y="4" width="20" height="24" rx="2" fill="none" stroke="#B69A45" stroke-width="2"/><path d="M10 10h4M18 10h4M10 16h4M18 16h4M10 22h12" stroke="#111" stroke-width="1.6"/>',
    bonus: '<path d="M16 5l2.5 6H25l-5 4 2 7-6-4-6 4 2-7-5-4h6.5z" fill="none" stroke="#B69A45" stroke-width="1.8"/>'
  };
  return '<svg class="tool-ico" viewBox="0 0 32 32" aria-hidden="true">' + (p[id] || p.docs) + "</svg>";
}
function toolCard(id) {
  const t = TOOLS[id];
  return '<button type="button" class="toolcard" data-go=\'' + JSON.stringify({ v: "tool", id: id }) + '\'>' + toolIcon(id) + "<b>" + esc(t.title) + "</b><span>" + esc(t.sub) + "</span></button>";
}
function toolBlurb(id) {
  const t = TOOLS[id];
  return '<button type="button" class="toolcard" data-go=\'' + JSON.stringify({ v: "tool", id: id }) + '\'>' + toolIcon(id) + "<b>" + esc(t.title) + "</b><span>" + esc(t.blurb) + "</span></button>";
}
function riverItems() {
  const items = [{ kind: "pre" }];
  R.weeks.forEach((w) => {
    items.push({ kind: "ep", n: w.n });
    (R.bonuses || []).filter((b) => b.after === w.n).forEach((b) => items.push({ kind: "bonus", id: b.id }));
  });
  items.push({ kind: "grad" });
  return items;
}
function riverButton(item) {
  if (item.kind === "pre") {
    const done = !!S.preDone;
    return '<button type="button" class="stop' + (done ? " done" : "") + '" data-go=\'{"v":"stop","kind":"pre"}\'><span class="dot">P</span><span><b>Start</b><small>Pre-Game' + (done ? " · Done" : " · Start here") + "</small></span></button>";
  }
  if (item.kind === "grad") {
    const open = finOpen();
    return '<button type="button" class="stop' + (open ? "" : " lock") + '" data-go=\'{"v":"stop","kind":"grad"}\'><span class="dot">★</span><span><b>Graduation</b><small>' + esc(R.titles.grad) + (open ? "" : " · Locked") + "</small></span></button>";
  }
  if (item.kind === "bonus") {
    const b = R.bonuses.find((x) => x.id === item.id);
    const open = S.unlockAll || weekComplete(b.after);
    const done = !!S.bonus[b.id];
    return '<button type="button" class="stop' + (done ? " done" : "") + (open ? "" : " lock") + '" data-go=\'' + JSON.stringify({ v: "stop", kind: "bonus", id: b.id }) + '\'><span class="dot">B</span><span><b>' + esc(R.bonusShort[b.id] || "Bonus") + "</b><small>" + esc(b.title) + (done ? " · Done" : open ? "" : " · Locked") + "</small></span></button>";
  }
  const w = R.weeks[item.n - 1], open = weekOpen(w.n), done = wk(w.n).done, now = open && !done;
  return '<button type="button" class="stop' + (done ? " done" : "") + (open ? "" : " lock") + (now ? " now" : "") + '" data-go=\'' + JSON.stringify({ v: "stop", n: w.n }) + '\'><span class="dot">' + w.n + '</span><span><b>' + esc(w.short || w.topic) + "</b><small>" + esc(w.title) + (done ? " · Done" : now ? " · Now" : " · Locked") + "</small></span></button>";
}
SCREENS.home = () => {
  const ns = nextStep(), st = progressStats(), fw = focusWeek(), mood = LEXI_MOODS[lexiMood % LEXI_MOODS.length];
  const preview = riverItems().slice(0, 4).map(riverButton).join("");
  const weekCard = fw ? "<h2>This week</h2><p><b>" + esc(fw.short) + "</b> · " + esc(fw.title) + "</p>" + (outcomeList(fw) ? "<ul class=\"outs\">" + outcomeList(fw) + "</ul>" : "") + dayButtons(fw.n) + '<p class="note">' + weekChallengeCount(fw.n) + " of 7 mini challenges done this week.</p>" : "<h2>This week</h2><p>Pre-Game comes first. Then Week 1 opens.</p>";
  return { title: "Home", env: "river", kicker: "Home", html: '<button type="button" class="lexi-hi" id="lexihi">' + pic("lexi", "sm") + "<span><b>" + esc(mood[0]) + "</b><br>" + esc(mood[1]) + "</span></button><h1>Hey, " + esc(S.name || "Captain") + "!</h1>" +
    '<div class="stats"><div class="stat"><b>' + st.streak + '</b><span>Day streak</span></div><div class="stat"><b>' + st.eps + '/8</b><span>Episodes</span></div><div class="stat"><b>' + st.days + '/56</b><span>' + st.pct + '%</span></div></div>' +
    '<section class="softcard"><b>Your next move</b><p>' + esc(ns.label) + "</p></section>" + weekCard +
    '<button type="button" class="learn" id="replayIntro"><b>Replay the intro video</b><span>Watch the 3-minute welcome again.</span></button>' +
    "<h2>Grand River</h2><div class=\"map preview\">" + preview + "</div><h2>Toolkit</h2><div class=\"toolgrid\">" +
    ["docs", "sim", "own", "yb"].map(toolCard).join("") +
    "</div><div class=\"strip\"><b>" + esc(R.motto) + "</b><p>" + esc(R.mindset) + "</p></div>",
    main: { label: "Continue my journey", fn: () => go(ns.r) },
    bind: (root) => { bindGo(root); const hi = root.querySelector("#lexihi"); if (hi) hi.onclick = () => { lexiMood = (lexiMood + 1) % LEXI_MOODS.length; render(); }; const replay = root.querySelector("#replayIntro"); if (replay) replay.onclick = () => go({ v: "intro", i: 0 }); } };
};
SCREENS.journey = () => ({ title: "Journey", env: "river", kicker: "Journey", html: "<h1>Your river</h1><p>Short names on the path. Tap a stop for the full title.</p><div class=\"map river\">" + riverItems().map(riverButton).join("") + "</div><h2>All 56 days</h2>" + R.weeks.map((w) => "<h2>" + esc(w.short) + "</h2>" + dayButtons(w.n)).join(""),
  main: { label: "What you'll learn", fn: () => go({ v: "learn" }) }, bind: bindGo });
SCREENS.learn = () => {
  const n = Math.min(T.ov || 0, 7), row = (R.overview || [])[n], last = n === 7;
  return { title: "What you'll learn", env: "river", kicker: "Eight weeks", fit: true, html: overviewSlide(row, n),
    main: { label: last ? "Back to Journey" : "Next", fn: () => { if (last) { T.ov = 0; go({ v: "journey" }); } else { T.ov = n + 1; render(); } } },
    links: [{ label: "Back", fn: () => { if (n === 0) go({ v: "journey" }); else { T.ov = n - 1; render(); } } }, { label: "Skip to start", fn: () => { T.ov = 0; go({ v: "journey" }); } }] };
};
SCREENS.stop = (r) => {
  if (r.kind === "pre") return { title: "Pre-Game", env: "river", kicker: "Start", html: "<h1>" + esc(R.titles.pregame) + "</h1><p>" + (S.preDone ? "You finished the Pre-Game." : "This is where you begin.") + "</p>", main: { label: S.preDone ? "Review the Pre-Game" : "Start the Pre-Game", fn: () => go(S.preDone ? { v: "pg", i: 0 } : nextStep().r) } };
  if (r.kind === "grad") { const open = finOpen(); return { title: "Graduation", env: "gold", kicker: "Graduation", html: "<h1>" + esc(R.titles.grad) + "</h1><p>" + (open ? "Same 12 questions. Then your growth report." : "Finish Episode 008 first.") + "</p>", main: { label: open ? "Open Graduation" : "Locked", disabled: !open, fn: () => go({ v: "fin", i: 0 }) } }; }
  if (r.kind === "bonus") {
    const b = R.bonuses.find((x) => x.id === r.id), open = S.unlockAll || !!(b && weekComplete(b.after));
    return { title: b.title, env: b.env, kicker: b.num, html: "<h1>" + esc(b.title) + "</h1><p>" + esc(b.so) + "</p><p class=\"note\">" + (open ? "Optional. It does not block graduation." : "Opens after Week " + b.after + ".") + "</p>", main: { label: open ? "Open this bonus" : "Locked", disabled: !open, fn: () => go({ v: "bonus", id: b.id, i: 0 }) } };
  }
  const w = R.weeks[(r.n || 1) - 1], open = weekOpen(w.n), done = wk(w.n).done;
  return { title: w.title, env: w.env, kicker: "Week " + w.n, html: "<h1>" + esc((R.lessons[w.n] && R.lessons[w.n].title) || w.title) + "</h1><p><b>" + esc(w.short || w.topic) + "</b></p><p>Teach, try, practice, then a 5-question check.</p>" + dayButtons(w.n),
    main: { label: open ? (done ? "Replay this week" : "Start this week") : "Locked", disabled: !open, fn: () => go({ v: "lesson", n: w.n, i: done ? 0 : (wk(w.n).i || 0), started: done || wk(w.n).i ? 1 : 0 }) },
    links: open ? [{ label: "Watch / Replay Week " + w.n + " Kickoff", fn: () => go({ v: "lesson", n: w.n, kick: 1 }) }] : [],
    bind: bindGo };
};
SCREENS.tool = (r) => {
  const t = TOOLS[r.id] || TOOLS.docs;
  return { title: t.title, env: "river", kicker: "Toolkit", fit: true, html: toolIcon(r.id) + "<h1>" + esc(t.title) + "</h1><p>" + esc(t.about) + "</p>" + say("LEXI", "\"" + esc(t.tip) + "\""),
    main: { label: t.start, fn: () => go(t.go) } };
};
SCREENS.toolkit = (r) => {
  const cats = ["docs", "calc", "sim", "own", "gloss", "bonus"];
  if (r.id === "calc") {
    const names = Object.keys(R.calcs || {}).map((id) => '<article class="learn"><b>' + esc(R.calcs[id].title) + "</b><span>Opens inside the week that teaches it.</span></article>");
    return { title: "Calculators", env: "nav", kicker: "Toolkit", html: "<h1>Calculators</h1><p>These stay with the lesson that introduces them. No prices on this list.</p>" + names.join(""), main: { label: "Back to Toolkit", fn: () => go({ v: "toolkit" }) } };
  }
  if (r.id === "bonus") return { title: "Bonus lessons", env: "river", kicker: "Toolkit", html: "<h1>Bonus lessons</h1><p>They also sit on the river, after the week that unlocks them.</p>" + R.bonuses.map((b) => '<button type="button" class="learn" data-go=\'' + JSON.stringify({ v: "stop", kind: "bonus", id: b.id }) + "'><b>" + esc(b.title) + "</b><span>" + esc(b.topic) + "</span></button>").join(""), main: { label: "Back to Toolkit", fn: () => go({ v: "toolkit" }) }, bind: bindGo };
  if (!r.id) return { title: "Toolkit", env: "river", kicker: "Toolkit", html: "<h1>Toolkit</h1><p>Each card says what the tool does. Tap one to read a short intro before it opens.</p><div class=\"toolgrid\">" + cats.map(toolBlurb).join("") + "</div>", main: { label: "Back to Home", fn: () => go({ v: "home" }) }, bind: bindGo };
  return SCREENS.home({});
};
SCREENS.gps = (r) => {
  const rows = [["rec", "Records", "What you have and where it is kept"], ["assess", "Assessments", "Your starting point"], ["growth", "Growth report", "You vs you, at the end"], ["cert", "Certificate", "Opens when the records are complete"], ["plans", "Financial plans", "Your 90-day plan"], ["year", "Yearbook", "Chapters you finish"], ["family", "Family legacy conversations", "Questions, not private papers"]];
  if (r.id === "rec") return { title: "Records", env: "nav", kicker: "My GPS", html: "<h1>Records</h1><p>Status only. No account numbers.</p>", main: { label: "Open my records", fn: () => go({ v: "rec", n: 0 }) } };
  if (r.id === "assess") return { title: "Assessments", env: "nav", kicker: "My GPS", html: "<h1>Assessments</h1><p>" + (S.pre.score ? "Starting point: " + S.pre.score.total + " of 12." : "Your 12 questions set the starting point.") + "</p>", main: { label: S.pre.done ? "See my starting point" : "Not yet", disabled: !S.pre.done, fn: () => go({ v: "res", i: 0 }) } };
  if (r.id === "growth") return { title: "Growth report", env: "gold", kicker: "My GPS", html: "<h1>Growth report</h1><p>" + (S.post.done ? "Your before and after are ready." : "This opens after Graduation.") + "</p>", main: { label: S.post.done ? "Open my growth report" : "Locked", disabled: !S.post.done, fn: () => go({ v: "fin", i: 1 }) } };
  if (r.id === "cert") return { title: "Certificate", env: "river", kicker: "My GPS", html: "<h1>Certificate</h1><p>The certificate follows the records. It is not issued early.</p>", main: { label: "See my certificate", fn: () => go({ v: "fin", i: 7 }) } };
  if (r.id === "plans") return { title: "Financial plans", env: "bridge", kicker: "My GPS", html: "<h1>Financial plans</h1><p>" + (S.lane ? "Your Day 30 project: " + esc(lane().project) + "." : "You pick a lane in the Pre-Game.") + "</p>", main: { label: S.post.done ? "Open my 90-day plan" : "Back to My GPS", fn: () => go(S.post.done ? { v: "fin", i: 3 } : { v: "gps" }) } };
  if (r.id === "year") return { title: "Yearbook", env: "bridge", kicker: "My GPS", html: "<h1>Yearbook</h1><p>Every finished episode adds a chapter.</p>", main: { label: "Open my Yearbook", fn: () => go({ v: "yb" }) } };
  if (r.id === "family") return { title: "Family conversations", env: "bridge", kicker: "My GPS", html: "<h1>Family legacy conversations</h1><p>One kind question you could ask about where important papers are kept. No private details.</p>", main: { label: (S.unlockAll || weekComplete(5)) ? "Open Who Inherits the River?" : "Locked until Week 5", disabled: !(S.unlockAll || weekComplete(5)), fn: () => go({ v: "bonus", id: "estate", i: 0 }) } };
  return { title: "My GPS", env: "nav", kicker: "My GPS", html: "<h1>My GPS</h1><p>Your records. You vs you.</p>" + rows.map(([id, name, note]) => '<button type="button" class="learn" data-go=\'' + JSON.stringify({ v: "gps", id: id }) + "'><b>" + name + "</b><span>" + note + "</span></button>").join(""), main: { label: "Back to Home", fn: () => go({ v: "home" }) }, bind: bindGo };
};
SCREENS.lexi = () => {
  const mood = LEXI_MOODS[lexiMood % LEXI_MOODS.length];
  return { title: "LEXI", env: "river", kicker: "LEXI", html: pic("lexi", "lg") + "<h1>" + esc(mood[0]) + "</h1><p>" + esc(mood[1]) + "</p><div class=\"shortcuts two\">" + LEXI_MOODS.map((m, i) => '<button type="button" class="shortcut" data-mood="' + i + '" aria-pressed="' + (i === lexiMood % LEXI_MOODS.length) + '">' + esc(m[0]) + "</button>").join("") + "</div><p class=\"note\">On a check, LEXI cheers you on and does not give the answer.</p>",
    main: { label: "Ask LEXI", fn: () => { if (window.RLRA_LEXI) window.RLRA_LEXI.open(); } },
    links: [{ label: "Contact the Team", fn: () => { if (window.RLRA_LEXI) window.RLRA_LEXI.openContact(); } }, { label: "Short answers", fn: () => go({ v: "help" }) }],
    bind: (root) => root.querySelectorAll("[data-mood]").forEach((b) => b.onclick = () => { lexiMood = +b.dataset.mood; render(); }) };
};
SCREENS.yb = () => ({ title: "My Personal Legacy Yearbook", env: "bridge", kicker: "You vs. You", html: '<div class="flip"><h1>My Personal Legacy Yearbook</h1>' + '<table class="t"><tr><th>Chapter</th><th>Deliverable</th><th>Status</th></tr>' + YB.map((c) => "<tr><td>" + esc(c[1]) + "</td><td>" + esc(c[2]) + "</td><td>" + (S.yb[c[0]] ? "Added " + esc(S.yb[c[0]]) : "Not finished yet") + "</td></tr>").join("") + "</table>" +
  (Object.keys(S.notes || {}).length ? "<h2>My saved answers</h2><p class=\"small\">" + Object.entries(S.notes).slice(0, 30).map(([k, v]) => "<b>" + esc(k) + ":</b> " + esc(Array.isArray(v) ? v.join(", ") : v)).join("<br>") + "</p>" : "") + '<p class="note">Built only from what you entered. Nothing is made up.</p></div><p class="instr">Every finished episode adds a chapter.</p>', main: { label: "Back to Home", fn: () => go({ v: "home" }) }, links: [{ label: "Open My Records and Documentation Playbook", fn: () => go({ v: "rec", n: 0 }) }] });
SCREENS.settings = () => {
  const tg = (k, label) => '<button class="opt" data-tg="' + k + '" aria-pressed="' + !!S[k] + '">' + label + ": <b>" + (S[k] ? "On" : "Off") + "</b></button>";
  return { title: "Settings", env: "nav", kicker: "Settings", html: "<h1>Settings</h1>" + '<div class="opts">' + tg("large", "Bigger Text") + tg("sound", "Sound") + tg("rm", "Reduce motion") + "</div>" + '<p class="note">' + esc(C.version) + ". Progress is saved in your account and kept on this device too.</p>" + (T.wipe ? '<p class="fb-no">Tap "Start over" again to erase everything on this device.</p>' : "") + '<p class="instr">Tap a setting to turn it on or off.</p>',
    main: { label: "Done", fn: () => go({ v: "home" }) }, links: [{ label: T.wipe ? "Yes, start over" : "Start over on this device", fn: () => { if (!T.wipe) { T.wipe = 1; render(); } else { ST.clear(); try { localStorage.removeItem("rlra_lexi_ok_v1"); } catch (e) {} S = ST.fresh(); location.reload(); } } }],
    bind: (root) => root.querySelectorAll("[data-tg]").forEach((b) => b.onclick = () => { const k = b.dataset.tg; if (k === "sound") return toggleSound(); S[k] = !S[k]; save(); render(); }) };
};
SCREENS.help = () => ({ title: "Ask LEXI", env: "river", kicker: "LEXI help", html: pic("lexi", "sm") + "<h1>What's tricky?</h1>" + opts(R.help.map((h) => esc(h.q)), T.h) + (T.h != null ? say("LEXI", esc(R.help[T.h].a)) : "") + '<p class="instr">Tap a question.</p>', main: { label: "Back to where I was", fn: () => back() }, links: [{ label: "Contact the Team", fn: () => RLRA_LEXI.openContact() }].concat(R.account && R.account.homeLinks().some((l) => l.label === "Sign out") ? [{ label: "Sign out", fn: () => R.account.signOut() }] : []), bind: (root) => onOpt(root, (j) => { T.h = j; render(); }) });
SCREENS.resume = () => ({ title: "Welcome back", env: "river", html: '<h1 class="sr">Real Life Readiness Academy</h1>' + pic("lexi", "sm") + say("LEXI", esc(R.lexi.welcomeBack.replace("{name}", S.name || "Captain").replace("{step}", "your last scene"))) + '<p class="instr">Pick up where you left off.</p>', main: { label: "Keep going", fn: () => { const r = S.resumeTo; S.resumeTo = null; go(r || { v: "home" }); } }, links: [{ label: "Go to Home", fn: () => go({ v: "home" }) }] });

/* ---------- scene engine (weeks and bonuses) ---------- */
const pad = (n) => (n < 10 ? "0" : "") + n;
const ACTS = (no) => no <= 2 ? "Pause" : no <= 4 ? "Ponder" : no <= 7 ? "Find the Leak" : no === 8 ? "Calm Waters" : no <= 12 ? "Fix the Plan" : no <= 16 ? "Build the Legacy" : "Proceed";
const ACT_ENV = { "Pause": null, "Ponder": "river", "Find the Leak": "boat", "Calm Waters": "river", "Fix the Plan": null, "Build the Legacy": "bridge", "Proceed": "night" };
function expandTools(s) {
  const id = s.t === "calc" ? s.id : s.t === "growit" ? s.calc : (s.t === "credit" || s.t === "f1040" || s.t === "builder") ? s.t : "";
  if (!id || id === "w4") return [s];
  return [{ t: "toolwhy", tool: id, no: s.no, title: "Why" }, { t: "toolhow", tool: id, no: s.no, title: "How" }, s];
}
function expandList(list) { const out = []; (list || []).forEach((s) => expandTools(s).forEach((x) => out.push(x))); return out; }
function buildWeek(n) {
  const w = R.weeks[n - 1], out = [{ t: "titlecard" }];
  if (n > 1) out.push({ t: "recap" });
  out.push({ t: "power" });
  w.snips.forEach((s, j) => { expandTools(s).forEach((sc) => out.push(sc)); const nx = w.snips[j + 1]; if (w.n > 8 && s.no === 13 && !(nx && nx.no === 13)) out.push({ t: "stage", no: 13, title: "Your life stage" }); });
  out.push({ t: "trailer" }, { t: "fb" });
  return out;
}
function playbookHtml(w) {
  if (!w.playbook) return "";
  const list = buildWeek(w.n), seen = S.done;   /* B-07: real completion, not just viewed */
  const done = (nos) => nos.every((no) => list.every((s, i) => s.no !== no || seen["w" + w.n + "s" + i]));
  const ch = S.choices.filter((c) => c.week === w.n).slice(-1)[0], ri = list.findIndex((s) => s.t === "rules"), rules = ri >= 0 ? (S.notes["w" + w.n + "s" + ri] || []) : [];
  const kc = S.kc2[w.n], mi = list.findIndex((s) => s.t === "challenge"), m = mi >= 0 ? S.mast["w" + w.n + "s" + mi] : null, d14 = (S.dayData || {})[w.n * 7];
  const gps = [["Goals", (S.why || []).join(", ") || "Not set yet"], ["Position", (kc ? "Knowledge Check " + kc.pct + "%" : "Knowledge Check not taken") + " · " + (m && m.total ? "Challenge " + (m.pts != null ? m.pts + "/100" : m.score + "/" + m.total) : "Challenge not taken")], ["Find the Leak", ch ? ch.label : "Not recorded"], ["Fix the Plan", rules.length ? rules.slice(0, 3).join("; ") + (rules.length > 3 ? "…" : "") : "Not recorded"], ["Steps", d14 && d14.turn ? d14.turn : "Finish Day " + w.n * 7 + " to add your steps"]];
  return "<h2>Your " + esc(w.deliverable) + '</h2><p class="note">Built only from your confirmed responses. Sections you have not finished stay marked Incomplete.</p><table class="t">' + w.playbook.map((p) => "<tr><td>" + p[0] + " · " + esc(p[1]) + "</td><td class=\"st\">" + (done(p[2]) ? "✔&nbsp;Complete" : "Incomplete") + "</td></tr>").join("") + '</table><h2>Personal Readiness GPS update</h2><table class="t">' + gps.map((g) => "<tr><td><b>" + g[0] + "</b></td><td>" + esc(g[1]) + "</td></tr>").join("") + "</table>" + (w.closing ? say("LEXI", "\"" + esc(w.closing) + "\"") : "");
}
/* B-10: a calculator never shows NaN, Infinity or a crash */
function safeRun(c, st) {
  let r = null; try { r = c.run(st); } catch (e) { log.warn("calculator failed", c.title, e); }
  const txt = r && typeof r.main === "string" ? r.main + " " + (r.lines || []).join(" ") : "";
  return !r || /NaN|Infinity|undefined|—/.test(txt) ? { main: "Check your numbers", lines: ["Enter numbers above zero to see a result."] } : { main: r.main, lines: r.lines || [] };
}
function calcBlock(id, preset, key) {
  const c = R.calcs[id], v = {}; c.inputs.forEach(([k, , d]) => v[k] = preset && preset[k] != null ? preset[k] : d);
  const st = T.cv || (T.cv = Object.assign({}, v)); const res = safeRun(c, st);
  return { html: "<h2>" + esc(c.title) + '</h2><p class="note">' + esc(c.src) + "</p>" + c.inputs.map(([k, label]) => numInput("ci_" + k, st[k], label)).join("") + '<div class="res" id="cres"><div class="big" style="font-size:1.15rem">' + esc(res.main) + "</div>" + res.lines.map((l) => "<p>" + esc(l) + "</p>").join("") + "</div>",
    bind: (root) => c.inputs.forEach(([k]) => { const el = root.querySelector("#ci_" + k); el.oninput = () => { const x = toNum(el.value); st[k] = x == null || x < 0 ? 0 : x; const rr = safeRun(c, st); root.querySelector("#cres").innerHTML = '<div class="big" style="font-size:1.15rem">' + esc(rr.main) + "</div>" + rr.lines.map((l) => "<p>" + esc(l) + "</p>").join(""); S.calcs[key || id] = rr.main; save(); }; }) };
}
function dialogue(lines, all) {
  if (!lines || !lines.length) return "";
  const list = all ? lines : [lines[Math.min(T.dlg || 0, lines.length - 1)]];
  return list.map((row) => say("LEXI", "\"" + esc(row[1]) + "\"")).join("");
}
/* M-01: each scene type is its own small renderer; scene() only prepares the shared context and dispatches. */
const SCENES = {};
SCENES.titlecard = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; return { env: w.env, envOpts: { lowerDam: true }, letterbox: true, dark: true, titlecard: '<div class="titlecard"><span class="ep">' + esc(w.ep.toUpperCase()) + " · WEEK " + w.n + '</span><h1>' + esc(w.title) + '</h1>' + (w.so ? '<p class="so">' + esc(w.so) + '</p>' : "") + '<div class="goldline"></div><p class="topic">' + esc(w.topic) + "</p></div>", html: "<p><b>Essential question:</b> " + esc(w.power) + "</p>" + ((w.outcomes && w.outcomes.length) ? "<p><b>This week you will:</b></p><ul class=\"outs\">" + w.outcomes.map((o) => "<li>" + esc(o) + "</li>").join("") + "</ul>" : "") + '<p class="note">90 minutes · 18 snippets · 7 acts. Stop anytime; your place is saved.</p>', main: { label: "Play episode", gold: true, fn: next }, links: [{ label: "Words", fn: () => go({ v: "gloss", w: w.n }) }] }; };
const W4_STEPS = [
  { id: "all", h: "What is a W-4?", say: "A W-4 is a form you fill out when you start a job. It tells your boss how much tax to take out of each paycheck." },
  { id: "s1", h: "Step 1: Your information", say: "Step 1 is your name, address, and filing status. Design is single and has one job, so he checks Single or Married filing separately. Most first-job teens only fill out Step 1 and Step 5." },
  { id: "s2", h: "Step 2: More than one job", say: "Step 2 is for more than one job at the same time, or if you are married and your spouse also works. Design has one job, so he leaves Step 2 blank." },
  { id: "s3", h: "Step 3: Dependents and credits", spot: "s3", say: "The box on the right is the dollar amount for Step 3. Credits for children or other dependents lower the tax taken out of each paycheck. Design has no dependents, so this box stays at $0." },
  { id: "s4a", h: "Step 4(a): Other income", spot: "s4a", say: "Box 4(a) is other income, like interest, that does not already have tax taken out. A bigger number here raises the tax taken out of each paycheck. Design leaves it blank." },
  { id: "s4b", h: "Step 4(b): Deductions", spot: "s4b", say: "Box 4(b) is for deductions above the standard amount. A bigger number here lowers the tax taken out of each paycheck. Design leaves it blank." },
  { id: "s4c", h: "Step 4(c): Extra withholding", spot: "s4c", say: "Box 4(c) is extra tax you ask to be taken out of every paycheck. A bigger number here raises the Federal tax line and lowers take-home pay. Design leaves it at $0 for now." },
  { id: "s5", h: "Step 5: Sign and date", say: "Step 5 is your signature and the date. The form does not count until you sign it. Then you give it to your employer, not to the IRS." },
  { id: "link", h: "The W-4 meets the pay stub", say: "Your W-4 choices change the Federal tax line on your pay stub. Too little withheld means you may owe at tax time. Too much means a bigger refund but smaller paychecks." }
];
function w4FormHtml(step) {
  const spot = step.spot || "";
  const on = (id) => (spot === id ? " is-on" : "");
  const box = (id, label, val) => '<div class="w4box' + on(id) + '" data-w4="' + id + '" data-line="' + id + '" role="button" tabindex="0"><span>' + esc(label) + '</span><b>' + esc(val) + "</b></div>";
  return '<div class="w4-wrap"><article class="w4' + (spot ? " is-spot" : "") + '" aria-label="A simplified Form W-4 for Design">' +
    '<header class="w4-top"><div><b>Form W-4</b><small>Department of the Treasury<br>Internal Revenue Service</small></div><div class="w4-title"><b>Employee\'s Withholding Certificate</b><small>2026 · Training copy · Not for filing</small></div></header>' +
    '<p class="w4-purpose">Complete Form W-4 so your employer can withhold the correct federal income tax from your pay.</p>' +
    '<div class="w4-body"><div class="w4-steps">' +
    '<section class="w4step' + on("s1") + '" data-w4="s1" data-line="s1"><h2>Step 1: Enter Personal Information</h2><p><b>(a)</b> Design</p><p><b>(b)</b> Social security number: XXX-XX-XXXX</p><p>Address: 100 River Road, Detroit, MI 48201</p><p class="w4chk"><span class="tick" aria-hidden="true">✓</span> Single or Married filing separately</p><p class="w4chk">Married filing jointly or Qualifying surviving spouse</p><p class="w4chk">Head of household</p></section>' +
    '<section class="w4step' + on("s2") + '" data-w4="s2" data-line="s2"><h2>Step 2: Multiple Jobs or Spouse Works</h2><p>Complete this step if you hold more than one job, or you are married filing jointly and your spouse also works. Design has one job, so this step is blank.</p></section>' +
    '<section class="w4step' + on("s3") + '" data-w4="s3" data-line="s3"><h2>Step 3: Claim Dependent and Other Credits</h2><p>If your income will be $200,000 or less ($400,000 or less if married filing jointly), add up credits for qualifying children under 17, other dependents, and other credits. Enter the total in the box.</p></section>' +
    '<section class="w4step' + (spot.indexOf("s4") === 0 ? " is-on" : "") + '" data-w4="s4"><h2>Step 4: Other Adjustments</h2><p><b>4(a)</b> Other income (not from jobs).</p><p><b>4(b)</b> Deductions.</p><p><b>4(c)</b> Extra withholding. Enter any additional tax you want withheld each pay period.</p></section>' +
    '<section class="w4step' + on("s5") + '" data-w4="s5" data-line="s5"><h2>Step 5: Sign Here</h2><p>Employee\'s signature: Design</p><p>Date: March 1, 2026</p><p>This form is not valid unless you sign it.</p></section>' +
    '</div><aside class="w4-amts" aria-label="Dollar amount boxes">' +
    box("s3", "3", "$0") + box("s4a", "4(a)", "") + box("s4b", "4(b)", "") + box("s4c", "4(c)", "$0") +
    "</aside></div></article></div>";
}
function w4Lesson(done) {
  const i = Math.min(T.w4 || 0, W4_STEPS.length - 1), step = W4_STEPS[i], last = i === W4_STEPS.length - 1;
  const want = step.id === "all" ? "" : (step.id === "link" ? "fed" : step.id);
  const got = !want || T.w4Hit === want;
  const shown = Object.assign({}, step, { spot: got ? step.spot : "" });
  const html = pic("lexi", "sm") + "<h1>" + esc(step.h) + "</h1>" + (step.id === "link" ? phoneStubHtml() : w4FormHtml(shown)) + say("LEXI", "\"" + esc(step.say) + "\"") + (T.w4Msg ? say("LEXI", "\"" + esc(T.w4Msg) + "\"") : "") + (want ? '<p class="instr">Tap that part.</p>' : "");
  const go = () => { if (want && T.w4Hit !== want) return; T.w4Msg = ""; T.w4Hit = ""; if (last) done(); else { T.w4 = i + 1; render(); } };
  return { title: "What is a W-4?", env: "dam", kicker: "W-4", html, main: { label: last ? "Continue" : "Next", disabled: !got, need: got ? "" : want, fn: go },
    bind: (root) => {
      const live = document.getElementById("sr-status"); if (live) live.textContent = step.h + ". " + step.say;
      if (want && got) root.querySelectorAll('[data-line="' + want + '"]').forEach((el) => el.classList.add("found"));
      if (!want) return;
      bindDocTap(root, null, (id) => {
        if (id === want) { T.w4Hit = id; T.w4Msg = "Yes. That is the part."; }
        else { T.w4Hit = ""; T.w4Msg = "Not that part. Look again."; }
        render();
      });
    } };
}
SCREENS.w4 = () => w4Lesson(() => back());
function toolPrep(id) {
  const custom = (R.toolPrep || {})[id];
  if (custom) return custom;
  const c = R.calcs && R.calcs[id];
  if (!c) return { whyTitle: "Why this tool", why: "Try the numbers before a real choice costs money.", story: "Design uses pretend dollars only.", howTitle: "How it works", bits: [], example: "Use the numbers already filled in. Then change one.", take: "Change one number at a time and watch what moves." };
  const st = {}; c.inputs.forEach(([k, , d]) => st[k] = d);
  let main = ""; try { main = c.run(st).main; } catch (e) { main = ""; }
  return { whyTitle: "Why use this", why: c.title + " lets you try pretend numbers before a real choice.", story: "Design changes one number and watches the result. Nothing here is a real bill.", howTitle: "How the numbers work", bits: c.inputs.map(([, label, d]) => [label, "The example starts at " + d + "."]), example: "With those starting numbers, the result is: " + main, take: "Change one number at a time. The result is a practice answer, not advice." };
}
function toolScreen(kind, sc, X) {
  const p = toolPrep(sc.tool);
  const bits = (p.bits || []).map((b) => "<li><b>" + esc(b[0]) + ".</b> " + esc(b[1]) + "</li>").join("");
  const visual = p.visual === "phone" ? '<div class="ps-eq" role="group" aria-label="With savings versus without savings"><span>With $300 saved<br><b>Pays the repair</b></span><span aria-hidden="true">vs</span><span>With $0 saved<br><b>Has to borrow</b></span></div>' : "";
  const html = pic("lexi", "sm") + "<h1>" + esc(kind === "why" ? p.whyTitle : p.howTitle) + "</h1>" +
    (kind === "why" ? "<p>" + esc(p.why) + "</p>" + visual + say("LEXI", "\"" + esc(p.story) + "\"") : "<ul>" + bits + "</ul>" + '<div class="res"><b>Worked example</b><p>' + esc(p.example) + "</p></div>" + say("LEXI", "\"" + esc(p.take) + "\""));
  return Object.assign(X.base, { title: kind === "why" ? p.whyTitle : p.howTitle, env: "dam", kicker: "Before the tool", html, main: { label: "Next", fn: X.next } });
}
const PLAN_EX = { pay: "640", needs: "320", wants: "192", save: "128", goal: "Save $128 from this check toward a $150 bike repair." };
function planVals(key) {
  const saved = S.notes[key];
  if (saved && typeof saved === "object" && !Array.isArray(saved)) return Object.assign({}, PLAN_EX, saved);
  return Object.assign({}, PLAN_EX);
}
SCENES.w4form = (sc, ctx, X) => Object.assign(X.base, w4Lesson(X.next));
SCENES.toolwhy = (sc, ctx, X) => toolScreen("why", sc, X);
SCENES.toolhow = (sc, ctx, X) => toolScreen("how", sc, X);
SCENES.plan = (sc, ctx, X) => {
  const { key, next, base, head } = X;
  const v = planVals(key);
  const n = (x) => { const t = parseFloat(x); return Number.isFinite(t) ? t : 0; };
  const sum = Math.round((n(v.needs) + n(v.wants) + n(v.save)) * 100) / 100;
  const pay = n(v.pay), gap = Math.round((pay - sum) * 100) / 100;
  const msg = gap === 0 ? "Needs, wants, and savings add up to take-home pay." : gap > 0 ? "$" + gap.toFixed(2) + " of take-home pay is still not given a job." : "This plan is $" + Math.abs(gap).toFixed(2) + " over take-home pay.";
  const field = (id, label) => '<label class="f" for="' + id + '">' + esc(label) + '</label><input class="txt exfield" id="' + id + '" inputmode="decimal" value="' + esc(v[id]) + '">';
  return Object.assign(base, { html: pic("lexi", "sm") + head + '<p class="exlab">Example from LEXI, tap to change it to yours</p>' + field("pay", "Take-home pay ($)") + field("needs", "Needs ($)") + field("wants", "Wants ($)") + field("save", "Savings ($)") +
    '<p class="note" id="planSum">Needs + wants + savings = $' + sum.toFixed(2) + ". Take-home is $" + pay.toFixed(2) + ".</p>" + say("LEXI", "\"" + esc(msg) + "\"") +
    '<label class="f" for="goal">Thought starter</label><textarea class="txt exfield" id="goal" rows="2" maxlength="240">' + esc(v.goal) + "</textarea>",
    main: { label: "Save to my GPS", fn: () => { S.calcs[key] = "Plan " + (S.notes[key] && S.notes[key].pay ? S.notes[key].pay : PLAN_EX.pay); save(); next(); } },
    links: [{ label: "Start with my own numbers", fn: () => { S.notes[key] = { pay: "", needs: "", wants: "", save: "", goal: "" }; save(); render(); } }, { label: "Use LEXI's example", fn: () => { S.notes[key] = Object.assign({}, PLAN_EX); save(); render(); } }],
    bind: (root) => {
      if (S.notes[key] == null) { S.notes[key] = Object.assign({}, PLAN_EX); save(); }
      const read = () => { const o = {}; ["pay", "needs", "wants", "save", "goal"].forEach((id) => { const el = root.querySelector("#" + id); o[id] = el ? el.value : ""; }); S.notes[key] = o; save();
        const nn = (x) => { const t = parseFloat(x); return Number.isFinite(t) ? t : 0; };
        const s2 = Math.round((nn(o.needs) + nn(o.wants) + nn(o.save)) * 100) / 100, p2 = nn(o.pay), g2 = Math.round((p2 - s2) * 100) / 100;
        const line = root.querySelector("#planSum"); if (line) line.textContent = "Needs + wants + savings = $" + s2.toFixed(2) + ". Take-home is $" + p2.toFixed(2) + ".";
        const sayEl = root.querySelector(".say"); if (sayEl) sayEl.lastChild.textContent = g2 === 0 ? "Needs, wants, and savings add up to take-home pay." : g2 > 0 ? "$" + g2.toFixed(2) + " of take-home pay is still not given a job." : "This plan is $" + Math.abs(g2).toFixed(2) + " over take-home pay.";
      };
      ["pay", "needs", "wants", "save", "goal"].forEach((id) => { const el = root.querySelector("#" + id); if (el) el.oninput = read; });
    } });
};
SCENES.stub = (sc, ctx, X) => payStubLesson(X.next);
SCENES.recap = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const p = R.weeks[w.n - 2], ch = S.choices.filter((c) => c.week === w.n - 1).slice(-1)[0];
      return { env: "night", letterbox: true, dark: true, kicker: "Previously on…", html: "<h1>Previously on…</h1><p class=\"note\">" + esc(p.ep + ": " + p.title) + "</p>" + dialogue(p.cliff) + (ch ? '<div class="res">You chose: ' + esc(ch.label) + "</div>" : ""), main: { label: "Continue", fn: next } }; };
const SHIFT_SHORT = {
  "Looks only at the deposit": ["Only sees the deposit", "Reads every line"],
  "Mixes up gross and take-home": ["Mixes up gross and take-home", "Names gross, deductions, net"],
  "Can't tell if the stub is wrong": ["Can't spot mistakes", "Checks gross − deductions = net"],
  "Looks only at the monthly payment": ["Only sees the payment", "Adds the total"],
  "Thinks every deduction is a tax": ["Thinks deductions are tax", "Separates tax and debt"],
  "Ignores the credit report": ["Skips the credit report", "Reads each section"],
  "A job is the only way to earn": ["Only a job pays", "Names more income"],
  "Revenue is profit": ["Revenue is profit", "Subtracts the expenses"],
  "Cash and profit are the same": ["Cash equals profit", "Follows the cash"],
  "The payment is the cost": ["Payment is the cost", "Adds hidden costs"],
  "Approved means affordable": ["Approved means affordable", "Tests take-home pay"],
  "Buying is always better": ["Buying is always better", "Compares rent and buy"],
  "Insurance covers everything": ["Covers everything", "Names the exclusions"],
  "The premium is the whole cost": ["Premium is the cost", "Adds the deductible"],
  "A will controls every account": ["A will controls all", "Checks beneficiaries"],
  "The biggest number wins": ["Biggest number wins", "Subtracts the costs"],
  "A deadline means sign now": ["Deadline means sign now", "Reads before signing"],
  "I built it so I still own it": ["I still own it", "Sees what transfers"],
  "Gross pay is spendable": ["Gross pay is spendable", "Separates withholding"],
  "No form means no tax": ["No form, no tax", "Still counts income"],
  "A deduction refunds the same dollars": ["Deduction means a refund", "Not a credit"],
  "A picture is a product": ["Picture is the product", "Lets someone try"],
  "A plan is a promise of sales": ["Plan means sales", "Plan is not cash"],
  "A certificate appears by itself": ["Certificate appears alone", "Reads the record"],
  "Thinks it's only for wealthy people": ["Only for the wealthy", "Matters at every stage"],
  "Doesn't know what documents exist": ["Doesn't know the papers", "Knows the documents"],
  "Assumes family automatically has authority": ["Assumes family has authority", "Sets up authority"],
  "Important information is scattered": ["Information is scattered", "Has an organization plan"],
  "Doesn't know where to begin": ["Unsure where to start", "Has questions ready"],
  "Focuses on a business name": ["Focuses on the name", "Focuses on the problem"],
  "Assumes people will buy": ["Assumes people will buy", "Plans a test"],
  "Doesn't know what to charge": ["Doesn't know the price", "Knows price and costs"],
  "Confuses revenue with profit": ["Mixes revenue and profit", "Calculates the numbers"],
  "Wants to make money using AI": ["Wants money from AI", "Uses AI for business"],
  "Asks random questions": ["Asks random questions", "Writes clear prompts"],
  "Accepts answers without checking": ["Accepts answers unchecked", "Checks the answers"],
  "Repeats the same instructions": ["Repeats the same words", "Keeps a prompt library"],
  "Does repeat tasks by hand": ["Repeats tasks by hand", "Designs a safe workflow"],
  "Confuses automation with being in charge": ["Automation is in charge", "Keeps a human check"],
  "Thinks the FAFSA is a loan": ["FAFSA is a loan", "Free to file"],
  "Compares award sizes": ["Compares award sizes", "Compares net price"],
  "Borrows first": ["Borrows first", "Uses grants first"],
  "Might pay a website to file": ["Might pay to file", "Files free"]
};
function shiftWords(text, n) {
  return String(text || "").replace(/[.?!]/g, "").split(/\s+/).filter(Boolean).slice(0, n).join(" ");
}
function shiftPair(row) {
  return SHIFT_SHORT[row[0]] || [shiftWords(row[0], 4), shiftWords(row[1], 4)];
}
function stickSvg(mode) {
  const after = mode === "after", go = mode === "go";
  const ink = after ? "#111" : "#777";
  const pose = after || go ? "" : ' transform="translate(8 6) rotate(16 78 90)"';
  const paper = after ? "" : ' opacity="0"';
  const checks = [0, 1, 2].map((k) => '<path class="chk chk' + (k + 1) + '" d="M' + (128) + ' ' + (68 + k * 18) + ' l4 4 l8 -10" fill="none" stroke="#1d6b3a" stroke-width="2.5" stroke-linecap="round"/>').join("");
  return '<svg class="stick' + (go ? " stick-go run" : "") + '" viewBox="0 0 210 140" aria-hidden="true"><g class="pose"' + pose + '>' +
    (after ? "" : '<g class="qs"><text x="18" y="28">?</text><text x="108" y="22">?</text><text x="36" y="78">?</text></g>') +
    '<circle class="head" cx="78" cy="28" r="12" fill="none" stroke="' + ink + '" stroke-width="3"/>' +
    '<path class="limb" d="M78 40 V86" fill="none" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path class="limb" d="M78 52 L54 74" fill="none" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path class="limb armR" d="M78 52 L112 66" fill="none" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path class="limb" d="M78 86 L58 122" fill="none" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path class="limb" d="M78 86 L100 122" fill="none" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path class="gold" d="M66 86 H90" fill="none" stroke="#B69A45" stroke-width="4" stroke-linecap="round"' + (after ? "" : ' opacity="0"') + "/></g>" +
    '<g class="spark"><path d="M8 18 H48 L40 12 M48 18 L40 24" fill="none" stroke="#B69A45" stroke-width="3" stroke-linecap="round"/></g>' +
    '<g class="paper"' + paper + '><rect x="118" y="46" width="72" height="78" rx="6" fill="#fff" stroke="#B69A45" stroke-width="3"/>' + checks + "</g></svg>";
}
function shiftHtml(rows, stub) {
  rows = rows || [];
  const pairs = rows.map(shiftPair);
  const lis = (which) => "<ul class=\"labs " + which + "\">" + pairs.map((p) => "<li>" + esc(p[which === "before" ? 0 : 1]) + "</li>").join("") + "</ul>";
  const meaning = "Before. " + rows.map((r) => r[0]).join(". ") + ". After. " + rows.map((r) => r[1]).join(". ") +
    (stub ? " The after figure stands tall in black and gold and holds a pay stub with checkmarks." : " The after figure stands tall in black and gold and holds a checked paper.");
  const col = (mode, title) => '<div><h2>' + title + "</h2>" + stickSvg(mode) + lis(mode === "before" ? "before" : "after") + "</div>";
  return '<div class="shift"><div class="shift-play" aria-hidden="true">' + stickSvg("go") + '<div class="shift-labs">' + lis("before") + lis("after") + '</div><button type="button" class="shift-replay" data-replay="1">Replay</button></div>' +
    '<div class="shift-still" aria-hidden="true">' + col("before", "Before") + col("after", "After") + "</div>" +
    '<p class="sr">' + esc(meaning) + "</p></div>";
}
function bindShift(root) {
  root.querySelectorAll("[data-replay]").forEach((btn) => btn.onclick = () => {
    const go = btn.parentElement && btn.parentElement.querySelector(".stick-go");
    if (!go) return;
    go.classList.remove("run");
    void go.offsetWidth;
    go.classList.add("run");
  });
}
function powerBody(w) {
  return '<h1>Power question</h1><p class="power-q">' + esc(w.power) + "</p><p><b>One belief:</b> " + esc(w.belief) + "</p><p><b>The river:</b> " + esc(w.analogy) + "</p>" +
    (w.problem ? "<p><b>One problem:</b> " + esc(w.problem) + "</p>" : "") +
    (w.world ? '<table class="t"><tr><th>In the river world</th><th>Means</th></tr>' + w.world.map((x) => "<tr><td>" + esc(x[0]) + "</td><td>" + esc(x[1]) + "</td></tr>").join("") + "</table>" : "") +
    shiftHtml(w.before, w.n === 1) + '<p class="note">Lanes: ' + esc(w.lanes) + '</p><p class="instr">Picture your After.</p>';
}
SCENES.power = (sc, ctx, X) => { const { w, next, ep, base } = X; return Object.assign(base, { fit: true, kicker: ep + " · Pause", env: w.env, html: powerBody(w), main: { label: "Let's go", fn: next }, bind: bindShift }); };
SCENES.opening = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const lines = w.opening || [], i = Math.min(T.dlg || 0, Math.max(lines.length - 1, 0)); const go = () => { if ((T.dlg || 0) < lines.length - 1) { T.dlg = (T.dlg || 0) + 1; render(); } else next(); }; return Object.assign(base, { env: w.env, html: pic("lexi", "sm") + head + (lines[i] ? say("LEXI", "\"" + esc(lines[i][1]) + "\"") : "") + '<p class="instr">Tap Next.</p>', main: { label: "Next", fn: go } }); };
function phoneStubHtml() {
  const row = (id, label, value) => '<button type="button" class="phone-line" data-line="' + id + '"><span>' + esc(label) + "</span><b>" + esc(value) + "</b></button>";
  return '<article class="phone-doc" aria-label="Design paycheck and earnings statement"><header class="phone-doc-h"><b>Big Box Store</b><span>Design · Mar 1–Mar 14 · Pay date Mar 20, 2026</span></header>' +
    row("rate", "Hourly rate", "$20.00") + row("hours", "Hours", "40.00") + row("gross", "Gross pay", "$800.00") +
    row("fed", "Federal tax", "$64.80") + row("ss", "Social Security", "$49.60") + row("med", "Medicare", "$11.60") + row("state", "State tax", "$34.00") +
    row("ded", "Total deductions", "$160.00") + row("net", "Net pay", "$640.00") +
    '<p class="phone-note">Training copy. Pretend dollars only.</p></article>';
}
function phoneW4Html() {
  const row = (id, label, value) => '<button type="button" class="phone-line" data-line="' + id + '"><span>' + esc(label) + "</span><b>" + esc(value) + "</b></button>";
  return '<article class="phone-doc" aria-label="A simple Form W-4 for Design"><header class="phone-doc-h"><b>Form W-4</b><span>Training copy · Design · Not for filing</span></header>' +
    row("s1", "Step 1 · Name and Single", "Design") + row("s2", "Step 2 · More than one job", "Blank") +
    row("s3", "Step 3 · Dependents", "$0") + row("s4c", "Step 4(c) · Extra tax held back", "$0") +
    row("s5", "Step 5 · Sign and date", "Signed") +
    '<p class="phone-note">Training copy. Not a real form.</p></article>';
}
function bindDocTap(root, ask, onHit) {
  root.querySelectorAll("[data-line]").forEach((b) => {
    b.onclick = (e) => { e.stopPropagation(); onHit(b.getAttribute("data-line")); };
    b.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); onHit(b.getAttribute("data-line")); } };
  });
}
SCENES.teach = (sc, ctx, X) => {
  const { next, base, head, cliffH } = X;
  if (sc.asks && sc.asks.length && (sc.doc === "stub" || sc.doc === "w4")) {
    const step = T.ask || 0, done = step >= sc.asks.length, ask = sc.asks[Math.min(step, sc.asks.length - 1)];
    const doc = sc.doc === "w4" ? phoneW4Html() : phoneStubHtml();
    const lead = say("LEXI", "\"" + esc(sc.lines.join(" ")) + "\"");
    const q = done ? "" : say("LEXI", "\"" + esc(ask.q) + "\"");
    const fb = T.bad ? say("LEXI", "\"" + esc(T.bad) + "\"") : (step > 0 ? say("LEXI", "\"" + esc(sc.asks[Math.min(step, sc.asks.length) - 1].ok) + "\"") : "");
    return Object.assign(base, {
      html: pic("lexi", "sm") + head + (sc.doc === "stub" ? "" : lead) + q + doc + fb + cliffH + '<p class="instr">' + (done ? "Tap Next." : "Tap a line.") + "</p>",
      main: { label: "Next", disabled: !done, need: done ? "" : ask.line, fn: () => { if ((T.ask || 0) < sc.asks.length) return; next(); } },
      bind: (root) => {
        sc.asks.slice(0, step).forEach((a) => root.querySelectorAll('[data-line="' + a.line + '"]').forEach((el) => el.classList.add("found")));
        if (done) return;
        bindDocTap(root, ask, (id) => {
          if (id === ask.line) { T.ask = step + 1; T.bad = ""; }
          else T.bad = ask.hint;
          render();
        });
      }
    });
  }
  return Object.assign(base, { html: pic("lexi", "sm") + head + "<ul>" + sc.lines.map((l) => "<li><p>" + esc(l) + "</p></li>").join("") + '</ul>' + cliffH + '<p class="instr">Read the three lines.</p>', main: { label: "Next", fn: next } });
};
SCENES.quote = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; return Object.assign(base, { html: pic("lexi", "sm") + head + quoteHtml(sc.q) + '<p class="instr">Read the words from your co-author.</p>', main: { label: "Next", fn: next } }); };
SCENES.calm = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; return Object.assign(base, { env: "river", html: head + '<div class="calm" aria-hidden="true"></div><p>Breathe in as the circle grows. Breathe out as it shrinks. Three slow breaths.</p><p class="instr">Rest for a moment.</p>', main: { label: "I'm ready", fn: next }, links: [{ label: "Skip the break", fn: next }] }); };
SCENES.find = (sc, ctx, X) => {
  const { next, base, head } = X;
  const picked = T.pick, checked = !!T.sub, ok = checked && picked === sc.line;
  return Object.assign(base, { html: pic("lexi", "sm") + head + "<h2>" + linkTerms(sc.q) + "</h2>" + qStubHtml(sc.stub, true) + (checked ? (ok ? '<p class="fb-ok">You found it. ' + esc(sc.why || "") + "</p>" : '<p class="fb-no">Not that line. Look again.</p>') : "") + '<p class="instr">Tap a line on the pay stub.</p>',
    main: { label: ok ? "Keep going" : "Check", disabled: !picked, fn: () => { if (ok) next(); else { T.sub = 1; render(); } } },
    bind: (root) => { markPicked(root, picked); bindTapStub(root, (id) => { T.pick = id; T.sub = 0; render(); }); } });
};
SCENES.leak = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const o = T.pick, ok = o != null && sc.opts[o].ok;
      return Object.assign(base, { envOpts: { boat: true, leak: !ok }, html: pic("lexi", "sm") + head + "<h2>" + linkTerms(sc.text) + "</h2>" + (sc.stub ? aidHtml({ stub: sc.stub, q: sc.text, type: /\$|\d/.test(sc.text || "") ? "num" : "one" }) : "") + opts(sc.opts.map((x) => esc(x.t)), o) + (o != null ? '<p class="' + (ok ? "fb-ok" : "fb-no") + '">' + (ok ? "You found it. " : "Not yet. ") + esc(sc.opts[o].why) + "</p>" : "") + '<p class="instr">Tap your answer.</p>', main: { label: "Keep going", disabled: !ok, fn: next }, links: seeStub(sc.text), bind: (root) => { onOpt(root, (j) => { T.pick = j; render(); }); bindAids(root); bindGloss(root); } }); };
SCENES.aavd = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const o = T.pick, ok = o != null && sc.opts[o].ok;
      return Object.assign(base, { env: "engine", html: head + say("Sample AI answer", esc(sc.ai)) + "<p><b>A.A.V.D.:</b> Ask · Analyze · Verify · Decide</p><p>" + esc(sc.ask) + "</p>" + opts(sc.opts.map((x) => esc(x.t)), o) + (o != null ? (ok ? '<p class="fb-ok">🟡 Yellow light: verify before you trust. You caught it.</p>' : '<p class="fb-no">Not yet. Look again.</p>') : "") + '<p class="instr">Find the mistake.</p>', main: { label: "Keep going", disabled: !ok, fn: next }, bind: (root) => onOpt(root, (j) => { T.pick = j; render(); }) }); };
SCENES.choice = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const o = T.pick;
      if (o == null) return Object.assign(base, { html: pic("lexi", "sm") + head + "<p>" + esc(sc.setup) + "</p>" + opts(sc.opts.map((x, j) => '<span class="n">' + "ABCD"[j] + "</span>" + esc(x.t))) + '<p class="instr">Make your call.</p>', bind: (root) => onOpt(root, (j) => { T.pick = j; const c = sc.opts[j]; S.choices = S.choices.filter((x) => x.key !== key && !(sc.id && x.id === sc.id)); S.choices.push({ key, id: sc.id, week: w ? w.n : 0, pick: j, tag: c.tag, label: (w ? "Week " + w.n + ": " : "") + c.t + " (" + ({ strong: "Strong move", trade: "Trade-offs", costly: "Costly lesson" }[c.tag]) + ")" }); save(); render(); }) });
      const c = sc.opts[o];
      return Object.assign(base, { env: c.tag === "costly" ? "storm" : c.tag === "strong" ? "gold" : env, envOpts: { gold: c.tag === "strong", redirect: true }, kicker: kick + " · Consequence", html: pic("lexi", "sm") + "<h2>" + esc(c.t) + '</h2><p class="redirect">' + esc(c.res) + "</p>" + tagHtml(c.tag) + say("LEXI", "\"" + esc(c.lexi) + "\"") + cliffH + '<p class="instr">See how the river changed.</p>', main: { label: "Keep going", fn: next }, links: [{ label: "Try another choice (replay)", fn: () => { T.pick = null; render(); } }] }); };
function w4Dial(X) {
  const { next, key, base, head } = X;
  const st = T.cv || (T.cv = { extra: 0, step3: 0 });
  const extra = Math.max(0, Number(st.extra) || 0);
  const per = Math.max(0, Number(st.step3) || 0) / 26;
  const fed = Math.max(0, Math.round((64.8 + extra - per) * 100) / 100);
  const ded = Math.round((fed + 49.6 + 11.6 + 34) * 100) / 100;
  const net = Math.round((800 - ded) * 100) / 100;
  const stub = { dedRows: [["fed", "Federal tax", fed], ["ss", "FICA Social Security", 49.6], ["med", "FICA Medicare", 11.6], ["state", "State tax", 34]], ded, net };
  const note = extra > 0 ? "More tax is held back. The paycheck is smaller. You may get more back later, or owe less." : per > 0 ? "Step 3 credits lower the tax taken out of each paycheck. Too little held back can mean you owe at tax time." : "This is Design's stub with $0 extra withholding and $0 in Step 3.";
  return Object.assign(base, { html: head + "<h2>Try it: Step 4(c) extra withholding</h2><p>Step 4(c) adds dollars to the Federal tax line on every paycheck. Step 3 is optional. A yearly credit is split across 26 paychecks and lowers that line.</p>" + numInput("ci_extra", st.extra, "Step 4(c) extra withholding per paycheck ($)") + numInput("ci_step3", st.step3, "Step 3 credits for the year ($, optional)") + payStubHtml({ id: "fed" }, stub) + say("LEXI", "\"" + esc(note) + "\"") + '<p class="instr">Change a box and watch Federal tax and net pay.</p>',
    main: { label: "Save to my GPS", fn: () => { S.calcs[key] = "Federal $" + fed.toFixed(2) + " · Net $" + net.toFixed(2); save(); next(); } },
    bind: (root) => { ["extra", "step3"].forEach((k) => { const el = root.querySelector("#ci_" + k); if (!el) return; el.oninput = () => { const x = toNum(el.value); st[k] = x == null || x < 0 ? 0 : x; render(); }; }); }
  });
}
SCENES.calc = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; if (sc.id === "w4") return w4Dial(X); const cb = calcBlock(sc.id, sc.preset, key); const take = toolPrep(sc.id).take; return Object.assign(base, { env: env, html: head + (sc.note ? '<p class="note">' + esc(sc.note) + "</p>" : "") + cb.html + say("LEXI", "\"" + esc(take) + "\"") + '<p class="instr">Change the numbers and watch the result.</p>', main: { label: "Save to my GPS", fn: () => { S.calcs[key] = safeRun(R.calcs[sc.id], T.cv).main; save(); next(); } }, links: seeStub(sc.title), bind: cb.bind }); };
SCENES.growit = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const cb = calcBlock(sc.calc, sc.preset, key); return Object.assign(base, { env: "gold", envOpts: { gold: true }, html: head + "<p>" + esc(sc.text) + "</p>" + cb.html + '<p class="instr">Try different numbers.</p>', main: { label: "Next", fn: next }, bind: cb.bind }); };
SCENES.reflect = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const ex = sc.ex || "Design's example: I would start with one small step and then check it."; const v = S.notes[key] != null ? S.notes[key] : ex; return Object.assign(base, { html: pic("lexi", "sm") + head + "<p>" + esc(sc.q) + '</p><p class="exlab">Example from LEXI, tap to change it to yours</p><label class="f" for="rf">Thought starter</label><textarea class="txt exfield" id="rf" rows="3" maxlength="240">' + esc(v) + '</textarea><p class="note">Pretend details only. First names only. This is not scored.</p><p class="instr">Edit the example or keep it, then save.</p>', main: { label: "Save and continue", fn: next }, links: [{ label: "Start with my own numbers", fn: () => { S.notes[key] = ""; save(); render(); } }, { label: "Use LEXI's example", fn: () => { S.notes[key] = ex; save(); render(); } }], bind: (root) => { if (S.notes[key] == null) { S.notes[key] = ex; save(); } const t = root.querySelector("#rf"); t.oninput = () => { S.notes[key] = t.value.slice(0, 240); save(); }; } }); };
SCENES.rules = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const v = S.notes[key] || []; return Object.assign(base, { html: head + "<p>" + esc(sc.q) + "</p>" + chips(sc.opts, v) + cliffH + '<p class="instr">' + (sc.min ? "Choose at least " + sc.min + " (" + v.length + " chosen)." : "Tap all that fit you.") + "</p>", main: { label: "Save and continue", disabled: v.length < (sc.min || 1), fn: () => { if (sc.key === "plan") S.plan = v.slice(); save(); next(); } }, bind: (root) => root.querySelectorAll("[data-chip]").forEach((b) => b.onclick = () => { S.notes[key] = toggleIn((S.notes[key] || []).slice(), b.dataset.chip); save(); render(); }) }); };
const WHEEL = [["Attract", "Get people to notice you.", "A sign for bike tune-ups."], ["Communicate", "Tell them the offer and the price.", "A tune-up is $40 on Saturday."], ["Agree", "You both say yes.", "They book Saturday."], ["Deliver", "You do the work.", "You tune the bike."], ["Record", "Write down the job and the money.", "You write \"$40, tune-up.\""], ["Improve", "Make the next turn better.", "You add a checklist."]];
function wheelHtml(names, hot) {
  const nodes = names.map((name, i) => {
    const ang = (-90 + i * 60) * Math.PI / 180;
    const x = 50 + 40 * Math.cos(ang), y = 50 + 40 * Math.sin(ang);
    return '<div class="wn' + (hot === i ? " on" : "") + '" style="left:' + x.toFixed(2) + '%;top:' + y.toFixed(2) + '%">' + (name ? esc(name) : String(i + 1)) + "</div>";
  }).join("");
  return '<div class="wheel" role="img" aria-label="Six steps in a circle"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="18" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="1.8 1.4"/></svg>' + nodes + "</div>";
}
function wheelGuide() {
  return wheelHtml(WHEEL.map((s) => s[0]), -1) + "<ol class=\"wlist\">" + WHEEL.map((s) => "<li><b>" + esc(s[0]) + ".</b> " + esc(s[1]) + " <span class=\"note\">" + esc(s[2]) + "</span></li>").join("") + "</ol>";
}
SCENES.wheelwhy = (sc, ctx, X) => { const { next, base } = X; return Object.assign(base, { html: pic("lexi", "sm") + "<h1>" + esc(sc.title) + "</h1>" + say("LEXI", "\"A system is a repeatable way to finish a job. The same steps can turn again for every customer.\"") + wheelHtml(WHEEL.map((s) => s[0]), -1) + "<p>Six steps. One circle. Next, one step at a time.</p>", main: { label: "Next", fn: next } }); };
SCENES.wheelhow = (sc, ctx, X) => { const { next, base } = X; const i = Math.min(T.wh || 0, WHEEL.length - 1), step = WHEEL[i], last = i === WHEEL.length - 1;
  return Object.assign(base, { html: pic("lexi", "sm") + "<h1>" + esc(sc.title) + "</h1>" + wheelHtml(WHEEL.map((s) => s[0]), i) + "<h2>" + esc(step[0]) + "</h2><p>" + esc(step[1]) + "</p><p class=\"note\">Example: " + esc(step[2]) + "</p><p class=\"instr\">Step " + (i + 1) + " of " + WHEEL.length + ".</p>", main: { label: last ? "Try the wheel" : "Next step", fn: () => { if (last) next(); else { T.wh = i + 1; render(); } } } }); };
SCENES.wheel = (sc, ctx, X) => { const { next, base, head } = X; const o = T.ord || (T.ord = []), miss = T.miss || 0, nextI = o.length, done = nextI >= WHEEL.length, hint = !done && miss >= 2;
  const names = WHEEL.map((s, i) => (i < nextI || (hint && i === nextI)) ? s[0] : "");
  const prev = nextI ? WHEEL[nextI - 1][0] : "";
  const show = [2, 0, 5, 3, 1, 4];
  const msg = T.bad ? (prev ? "Not yet. What comes after " + prev + "?" : "Not yet. What comes first?") : (done ? "The wheel is complete. It can turn again." : "");
  const look = T.look ? '<div class="sheet-back" data-wclose="1"></div><div class="sheet tool-sheet" id="wheelSheet" role="dialog" aria-modal="true" aria-labelledby="wheelTitle" tabindex="-1"><div class="sheet-bar"><h2 id="wheelTitle">The waterwheel</h2><button type="button" class="sheet-close" id="wclose" aria-label="Close the waterwheel">Close</button></div><div class="sheet-body">' + wheelGuide() + "</div></div>" : "";
  return Object.assign(base, { html: pic("lexi", "sm") + head + "<h2>" + esc(sc.q) + "</h2>" + wheelHtml(names, hint ? nextI : -1) + (msg ? '<p class="' + (done ? "fb-ok" : "fb-no") + '">' + esc(msg) + "</p>" : "") + '<p class="instr">Tap the next step. A wrong tap is only a hint.</p><div class="opts">' + show.map((j) => '<button class="opt" data-opt="' + j + '" aria-pressed="' + o.includes(j) + '"' + (o.includes(j) ? " disabled" : "") + ">" + (o.includes(j) ? '<span class="n">' + (o.indexOf(j) + 1) + "</span>" : "") + esc(WHEEL[j][0]) + "</button>").join("") + "</div>" + look,
    main: { label: "Keep going", disabled: !done, fn: next },
    links: [{ label: "Show me the wheel again", fn: () => { T.look = 1; render(); } }],
    bind: (root) => { onOpt(root, (j) => { if (o.includes(j) || done) return; if (j === nextI) { o.push(j); T.miss = 0; T.bad = 0; } else { T.miss = miss + 1; T.bad = 1; } render(); }); const shut = () => { T.look = 0; render(); }; if (window.__wheelEsc) document.removeEventListener("keydown", window.__wheelEsc); window.__wheelEsc = (e) => { if (T.look && e.key === "Escape") { e.preventDefault(); shut(); } }; document.addEventListener("keydown", window.__wheelEsc); const c = root.querySelector("#wclose"); if (c) c.onclick = shut; root.querySelectorAll("[data-wclose]").forEach((el) => { el.onclick = shut; }); const sheet = root.querySelector("#wheelSheet"); if (sheet) sheet.focus(); } }); };
SCENES.order = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const o = T.ord || (T.ord = []); const done = o.length === sc.steps.length, ok = done && o.every((x, j) => x === j); const show = T.shuf || (T.shuf = [2, 0, 5, 3, 1, 4].filter((x) => x < sc.steps.length));
      return Object.assign(base, { html: head + "<p>" + esc(sc.q) + '</p><div class="opts">' + show.map((j) => '<button class="opt" data-opt="' + j + '" aria-pressed="' + o.includes(j) + '">' + (o.includes(j) ? '<span class="n">' + (o.indexOf(j) + 1) + "</span>" : "") + esc(sc.steps[j]) + "</button>").join("") + "</div>" + (done ? (ok ? '<p class="fb-ok">That\'s a repeatable system.</p>' : '<p class="fb-no">Not yet. Think: what has to happen first?</p>') : "") + '<p class="instr">Tap the steps in order.</p>', main: { label: "Keep going", disabled: !ok, fn: next }, links: [{ label: "Clear", fn: () => { T.ord = []; render(); } }], bind: (root) => onOpt(root, (j) => { if (!o.includes(j)) o.push(j); render(); }) }); };
SCENES.lexi = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const examples = sc.ex || sc.asks.map((a) => "Design's example: " + String(a).replace(/\?$/, ".") ); const saved = S.notes[key]; const v = Array.isArray(saved) ? saved.slice() : examples.slice(); return Object.assign(base, { env: "engine", html: pic("lexi", "sm") + head + '<p class="exlab">Example from LEXI, tap to change it to yours</p><div class="say"><b class="who">The prompt (LEXI answers with prewritten coaching, not live AI)</b>' + esc(sc.prompt) + "</div>" + sc.asks.map((a, j) => '<label class="f" for="lx' + j + '">Thought starter · ' + esc(a) + '</label><input class="txt exfield" id="lx' + j + '" maxlength="160" value="' + esc(v[j] != null ? v[j] : "") + '">').join("") + say("LEXI", "\"Good thinking. I won't decide for you. Check your numbers, then use pretend details only.\"") + '<p class="instr">Edit the examples or keep them, then save. This is not scored.</p>', main: { label: "Save and continue", fn: next }, links: [{ label: "Start with my own numbers", fn: () => { S.notes[key] = sc.asks.map(() => ""); save(); render(); } }, { label: "Use LEXI's example", fn: () => { S.notes[key] = examples.slice(); save(); render(); } }], bind: (root) => { if (!Array.isArray(S.notes[key])) { S.notes[key] = examples.slice(); save(); } const cur = S.notes[key]; sc.asks.forEach((a, j) => { const el = root.querySelector("#lx" + j); el.oninput = () => { cur[j] = el.value.slice(0, 160); S.notes[key] = cur; save(); }; }); } }); };
function kcResultHtml(items, oks, met, target, cert) {
  const c = oks.filter(Boolean).length, total = items.length, pct = total ? Math.round(c / total * 100) : 0;
  const rows = items.map((it, j) => "<tr><td>" + (j + 1) + ". " + esc(it.q) + "</td><td>" + (oks[j] ? "✔" : "Not yet") + "</td></tr>").join("");
  return '<div class="res"><b>Knowledge Check:</b> <span class="big">' + MO.cu(pct, { suffix: "%" }) + "</span><br>" + c + " of " + total + " right</div>" + (met ? '<p class="fb-ok">Target met. That\'s mastery.</p>' : '<p class="fb-no">Not yet ' + target + "%. You can keep going now and retake this anytime." + (cert ? " Your certificate needs " + target + "% on every Knowledge Check and Captain's Challenge." : "") + "</p>") + '<table class="t">' + rows + '</table><p class="note">Answers stay hidden so a retake still measures what you know.</p>';
}
SCENES.kc = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const k = T.k || 0, it = sc.items[k], a = T.a, sub = T.sub; const P = S.prac[key] || {};
      if (k >= sc.items.length) { const oks = sc.items.map((_, j) => !!P[j]), c = oks.filter(Boolean).length, tgt = C.masteryTarget || 80, met = Math.round(c / sc.items.length * 100) >= tgt;
        if (sc.results) return Object.assign(base, { env: met ? "gold" : "nav", envOpts: { gold: met }, kicker: kick + " · Results", html: pic("lexi", "sm") + head + kcResultHtml(sc.items, oks, met, tgt, false), main: { label: "Next", fn: next } });
        return Object.assign(base, { kicker: kick + " · Guided practice", html: head + '<div class="res"><b>Guided practice:</b> ' + c + " of " + sc.items.length + " right on the first try.</div><p class=\"note\">Practice is tracked separately from your independent Captain's Challenge.</p>" + cliffH, main: { label: "Next", fn: next } }); }
      const okNow = sub && SC.isCorrect(it, a);
      const kcBody = it.type === "tap" ? qStubHtml(it.stub, true) : aidHtml(it) + (it.type === "num" ? numInput("kn", a) : opts(it.opts.map(esc), a));
      return Object.assign(base, { kicker: kick + " · Check " + (k + 1) + " of " + sc.items.length, html: pic("lexi", "sm") + head + "<h2>" + linkTerms(it.q) + "</h2>" + kcBody + (sub ? '<p class="' + (okNow ? "fb-ok" : "fb-no") + '">' + (okNow ? "You got it. " : "Not yet. ") + esc(it.why) + "</p>" : "") + '<p class="instr">' + (it.type === "tap" ? "Tap a line on the pay stub, then check." : "Answer, then check.") + "</p>",
        main: { label: sub && okNow ? "Next check" : "Check", disabled: a == null || a === "", fn: () => { if (sub && okNow) { T.k = k + 1; T.a = null; T.sub = 0; render(); return; } T.sub = 1; if (P[k] == null) { P[k] = SC.isCorrect(it, a); S.prac[key] = P; } save(); render(); } },
        links: seeStub(it.q),
        bind: (root) => { bindAids(root); bindGloss(root); if (it.type === "num") { const el = root.querySelector("#kn"); el.oninput = () => { T.a = el.value; T.sub = 0; enableMain(!!el.value); }; } else if (it.type === "tap") { markPicked(root, a); bindTapStub(root, (id) => { T.a = id; T.sub = 0; render(); }); } else onOpt(root, (j) => { T.a = j; T.sub = 0; render(); }); } }); };
SCENES.baseline = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const Bv = S.base[key] || { ans: {} }, k = T.k || 0;
      if (k >= sc.items.length) return Object.assign(base, { kicker: kick + " · Starting point saved", html: head + '<div class="res"><b>Saved.</b> Your starting point is recorded. Answers are not shown here. You will see your growth in the Week ' + (w ? w.n : "") + ' Knowledge Check and the Captain\'s Challenge.</div><p class="note">Ungraded. Separate from the academy\'s 12-question assessment.</p>', main: { label: "Next", fn: next } });
      const it = sc.items[k], a = Bv.ans[k];
      return Object.assign(base, { kicker: kick + " · Question " + (k + 1) + " of " + sc.items.length + " · Ungraded", html: head + "<h2>" + esc(it.q) + "</h2>" + (it.type === "num" ? numInput("bn", a) : opts(it.opts.map(esc), a)) + '<p class="instr">Answer what you think. No right or wrong yet.</p>', main: { label: "Save answer", disabled: a == null || a === "", fn: () => { T.k = k + 1; render(); } },
        bind: (root) => { if (it.type === "num") { const el = root.querySelector("#bn"); el.oninput = () => { Bv.ans[k] = el.value; S.base[key] = Bv; save(); enableMain(!!el.value); }; } else onOpt(root, (j) => { Bv.ans[k] = j; S.base[key] = Bv; save(); render(); }); } }); };
SCENES.quiz = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const tgt = sc.target || C.masteryTarget, best = S.kcheck[key], k = T.k == null ? -1 : T.k, A = T.qa || (T.qa = {});
      if (k === -1) return Object.assign(base, { env: "nav", html: pic("lexi", "sm") + head + "<p>" + sc.items.length + " questions. No hints or answers until you finish. Target: " + tgt + "%.</p>" + (best ? '<div class="res">Your best so far: <b>' + best.pct + "%</b>" + (best.met ? " · Target met" : " · Retake anytime to reach " + tgt + "%") + "</div>" : "") + "<p class=\"note\">Your Knowledge Check score is kept separate from the 12-question assessment, your guided practice and your Captain's Challenge.</p>", main: { label: best ? "Retake the Knowledge Check" : "Start the Knowledge Check", fn: () => { T.k = 0; T.qa = {}; T.res = null; render(); } }, links: best ? [{ label: "Keep going without a retake", fn: next }] : [] });
      if (k >= sc.items.length && T.res) { const g = T.res, met = SC.quizMet(g, tgt);
        return Object.assign(base, { env: met ? "gold" : "nav", envOpts: { gold: met }, kicker: kick + " · Results", html: pic("lexi", "sm") + head + kcResultHtml(sc.items, g.oks, met, tgt, true), main: { label: "Next", fn: next }, links: met ? [] : [{ label: "Retake now", fn: () => { T.k = 0; T.qa = {}; T.res = null; render(); } }] }); }
      const kk = Math.min(Math.max(k, 0), sc.items.length - 1), it = sc.items[kk], a = A[kk], last = kk === sc.items.length - 1;
      const submit = () => { T.calc = 0; if (!last) { T.k = kk + 1; render(); return; }
        const g = SC.grade(sc.items, A), met = SC.quizMet(g, tgt), prev = S.kcheck[key], tries = (prev && prev.tries || 0) + 1;
        S.kcheck[key] = !prev || g.pct >= prev.pct ? { score: g.c, total: g.total, pct: g.pct, met, date: today(), tries, last: g.pct } : Object.assign(prev, { tries, last: g.pct });
        if (w) S.kc2[w.n] = { pct: S.kcheck[key].pct, met: S.kcheck[key].met };
        T.res = g; T.k = sc.items.length; save(); render(); };
      return Object.assign(base, { env: "nav", kicker: kick + " · Question " + (kk + 1) + " of " + sc.items.length, html: "<h2>" + esc(it.q) + "</h2>" + aidHtml(it) + (it.type === "num" ? numInput("qk", a) : opts(it.opts.map(esc), a)) + '<p class="instr">Answer on your own. A calculator is allowed. It does not check your answer.</p>', main: { label: last ? "Submit my answers" : "Next question", disabled: a == null || a === "", fn: submit }, links: seeStub(it.q),
        bind: (root) => { bindAids(root); if (it.type === "num") { const el = root.querySelector("#qk"); el.oninput = () => { A[kk] = el.value; enableMain(!!el.value); }; } else onOpt(root, (j) => { A[kk] = j; render(); }); } }); };
SCENES.challenge = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const k = T.k == null ? -1 : T.k, A = T.ca || (T.ca = {}), best = S.mast[key], tgt = C.masteryTarget;
      if (k === -1) return Object.assign(base, { env: "nav", kicker: kick + " · Independent", html: pic("lexi", "sm") + head + say("LEXI", "\"" + R.lexi.quiet + "\"") + (sc.setup ? '<div class="res">' + esc(sc.setup) + "</div>" : "") + "<p>" + sc.items.length + " tasks. No hints. This measures what you can do on your own. Target: " + (sc.items.some((x) => x.pts) ? (sc.pass || tgt) + " of 100 points" : tgt + "%") + ".</p>" + (best ? '<div class="res">Your best so far: <b>' + (best.pts != null ? best.pts + " of 100" : best.score + " of " + best.total) + "</b>" + (best.pass ? " · Passed" : " · Retake anytime") + "</div>" : "") + "<p class=\"instr\">Show what you can do.</p>", main: { label: best ? "Retake the challenge" : "Start the challenge", fn: () => { T.k = 0; T.ca = {}; T.res = null; render(); } }, links: best ? [{ label: "Keep going without a retake", fn: next }] : [] });
      if (k >= sc.items.length && T.res) { const g = T.res, pass = SC.challengeMet(g, sc);
        const rows = sc.items.map((it, j) => "<tr><td>" + esc(it.skill) + (it.pts ? " (" + it.pts + " pts)" : "") + "</td><td>" + (g.oks[j] ? "✔ Shown" : "Not yet") + "</td></tr>").join("");
        const score = g.rub ? MO.cu(g.pts) + " of 100 points" : MO.cu(g.c) + " of " + g.total;
        const bf = ctx.before || [];
        const wipe = pass && bf.length ? MO.ba('<span class="ba-tag">BEFORE</span><ul>' + bf.map((x) => "<li>" + esc(x[0]) + "</li>").join("") + "</ul>", '<span class="ba-tag">AFTER</span><div class="big">' + score + "</div><ul>" + bf.map((x) => "<li>" + esc(x[1]) + "</li>").join("") + "</ul>", "chal", { beforeLine: "Before: " + esc(bf[0][0]), label: "Your challenge, before and after" }) : '<div class="res"><b>Independent mastery:</b> <span class="big">' + score + "</span></div>";
        return Object.assign(base, { env: pass ? "gold" : "nav", envOpts: { gold: pass }, kicker: kick + " · Results", html: pic("lexi", "sm") + head + wipe + (pass ? '<p class="fb-ok">Passed. You showed it on your own.</p>' : '<p class="fb-no">Not yet' + (g.rub ? " (" + esc(sc.passNote || "pass: " + (sc.pass || tgt) + "+ with every required skill shown") + ")" : " " + tgt + "%") + ". You can keep going now and retake this anytime. Your certificate needs a pass on every Captain's Challenge.</p>") + '<table class="t">' + rows + "</table>", main: { label: "Next", fn: next }, links: pass ? [] : [{ label: "Retake now", fn: () => { T.k = 0; T.ca = {}; T.res = null; render(); } }] }); }
      const kk = Math.min(Math.max(k, 0), sc.items.length - 1), it = sc.items[kk], a = A[kk], last = kk === sc.items.length - 1;
      const submit = () => { T.calc = 0; if (!last) { T.k = kk + 1; render(); return; }
        const g = SC.grade(sc.items, A), pass = SC.challengeMet(g, sc), prev = S.mast[key], tries = (prev && prev.tries || 0) + 1, val = (x) => x.pts != null ? x.pts : x.pct;
        const cur = { score: g.c, total: g.total, pct: g.pct, pts: g.pts, pass, date: today(), tries };
        S.mast[key] = !prev || !prev.total || (pass && !prev.pass) || (pass === !!prev.pass && val(cur) >= val(prev)) ? cur : Object.assign(prev, { tries });
        T.res = g; T.k = sc.items.length; save(); render(); };
      const chBody = it.type === "tap" ? qStubHtml(it.stub, true) : aidHtml(it) + (it.type === "num" ? numInput("cn", a) : opts(it.opts.map(esc), a));
      return Object.assign(base, { env: "nav", kicker: kick + " · Task " + (kk + 1) + " of " + sc.items.length, html: (sc.setup ? '<div class="res">' + esc(sc.setup) + "</div>" : "") + "<p class=\"note\">" + esc(it.skill) + "</p><h2>" + linkTerms(it.q) + "</h2>" + chBody + '<p class="instr">' + (it.type === "tap" ? "Tap a line on the pay stub." : "Answer on your own. The calculator does not fill this in.") + "</p>", main: { label: last ? "Submit my answers" : "Next task", disabled: a == null || a === "", fn: submit }, links: seeStub((it.skill || "") + " " + (it.q || "")),
        bind: (root) => { bindAids(root); bindGloss(root); if (it.type === "num") { const el = root.querySelector("#cn"); el.oninput = () => { A[kk] = el.value; enableMain(!!el.value); }; } else if (it.type === "tap") { markPicked(root, a); bindTapStub(root, (id) => { A[kk] = id; render(); }); } else onOpt(root, (j) => { A[kk] = j; render(); }); } }); };
SCENES.stage = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const g = group(), g16 = R.ageGroupOf(S.age || 18), ss = R.stageScenes[w.n][g.id], o = T.pick;
      return Object.assign(base, { env: "bridge", kicker: ep + " · Build the Legacy · Your life stage", html: "<h1>Ages " + ageL(S.age || 18) + ": " + esc(R.stageTitles[S.age || 18]) + '</h1><p class="note">Ages ' + g16[0] + "–" + (g16[0] === 88 ? "93+" : g16[1]) + " focus: " + esc(g16[2]) + "</p>" + (R.week16 && R.week16[w.n] ? '<p class="note"><b>Week ' + w.n + " at your stage:</b> " + esc(R.week16[w.n][R.ageGroups16.indexOf(g16)] || "") + "</p>" : "") + "<p>" + esc(R.groupHooks[g.id]) + "</p><p>" + fill(esc(ss.story)) + "</p>" + opts(ss.choices.map((c) => esc(c.t)), o) + (o != null ? '<div class="res">' + tagHtml(ss.choices[o].tag) + "<p>" + esc(ss.choices[o].r) + "</p></div>" : "") + '<p class="instr">Make the call at your life stage.</p>', main: { label: "Next", disabled: o == null, fn: () => { S.life[w.n] = o; save(); next(); } }, links: o != null ? [{ label: "Try the other choice", fn: () => { T.pick = 1 - o; render(); } }] : [], bind: (root) => onOpt(root, (j) => { T.pick = j; render(); }) }); };
SCENES.finale = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; return Object.assign(base, { env: "night", kicker: ep + " · Proceed · Snippet 18", html: '<div class="flip">' + keySvg() + "<h1>" + esc(w.deliverable) + '</h1><p>Added to your Personal Legacy Yearbook, Week ' + w.n + ' chapter.</p></div>' + playbookHtml(w) + "<h2>" + esc(sc.title) + "</h2>" + dialogue(w.cliff) + '<p class="tbc">To be continued…</p>', main: { label: "Coming Next", fn: () => { addYb("w" + w.n); next(); } } }); };
SCENES.grm = (sc, ctx, X) => Object.assign(X.base, R.grmView(sc.id, grmApi(X)));
SCENES.cur = (sc, ctx, X) => Object.assign(X.base, R.currentView(sc.id, grmApi(X, 2)));
SCENES.stm = (sc, ctx, X) => Object.assign(X.base, R.streamsView(sc.id, grmApi(X, 3)));
SCENES.dep = (sc, ctx, X) => Object.assign(X.base, R.depthView(sc.id, grmApi(X, 4)));
SCENES.lev = (sc, ctx, X) => Object.assign(X.base, R.leveeView(sc.id, grmApi(X, 5)));
SCENES.brg = (sc, ctx, X) => Object.assign(X.base, R.bridgeView(sc.id, grmApi(X, 6)));
SCENES.dam = (sc, ctx, X) => Object.assign(X.base, R.damView(sc.id, grmApi(X, 7)));
SCENES.arc = (sc, ctx, X) => Object.assign(X.base, R.architectView(sc.id, grmApi(X, 8)));
SCENES.mastery = (sc, ctx, X) => {
  const n = X.w && X.w.n;
  const api = grmApi(X, n || 1);
  const view = n === 8 ? R.architectView("mastery", api) : n === 7 ? R.damView("mastery", api) : n === 6 ? R.bridgeView("mastery", api) : n === 5 ? R.leveeView("mastery", api) : n === 4 ? R.depthView("mastery", api) : n === 3 ? R.streamsView("mastery", api) : n === 2 ? R.currentView("mastery", api) : R.grmView("mastery", api);
  return Object.assign(X.base, view);
};
function grmApi(X, week) {
  const n = week || (X.w && X.w.n) || 1;
  return { T: T, S: S, save: save, render: render, esc: esc, say: say, pic: pic, next: X.next, key: X.key, today: today, addYb: addYb, enableMain: enableMain, go: go, copyText: copyText,
    goChapter: (id, wk) => { const w = wk || n; const list = buildWeek(w), i = list.findIndex((s) => s.id === id); if (i >= 0) go({ v: "wk", n: w, i: i }); } };
}
function screenApi() {
  return { T: T, S: S, save: save, render: render, esc: esc, say: say, pic: pic, go: go, today: today, addYb: addYb, enableMain: enableMain };
}
SCREENS.docs = () => R.streamsScreen("docs", screenApi());
SCREENS.sim = (r) => R.streamsScreen("sim", screenApi(), r);
SCREENS.own = () => R.streamsScreen("own", screenApi());
SCENES.trailer = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; const nt = w.n < 8 ? R.weeks[w.n].ep + ": " + R.weeks[w.n].title : "Graduation: Ownership and Legacy — The End Is Only the Beginning"; return trailerScreen(w.trailer, nt, "Finish the episode", () => { wkW(w.n).done = true; save(); next(); }); };
SCENES.fb = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; return feedbackScreen(ep, () => go({ v: "home" })); };
SCENES.credit = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; return creditScene(base, head, next); };
SCENES.f1040 = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; return labScene(base, head, next); };
SCENES.builder = (sc, ctx, X) => { const { w, next, key, ep, nm, kick, env, base, head, cliffH } = X; return builderScene(base, head, next); };
let payToolsOn = false;
function scene(sc, ctx) {
  const lines = Array.isArray(sc.d) ? sc.d : null;
  const rawNext = ctx.next;
  if (lines && lines.length > 1) ctx = Object.assign({}, ctx, { next: () => { if ((T.dlg || 0) < lines.length - 1) { T.dlg = (T.dlg || 0) + 1; render(); } else rawNext(); } });
  const { w, next, key, ep } = ctx, nm = S.name || "Captain";
  const kick = sc.no ? ep + " · " + ACTS(sc.no) + " · " + (sc.span || (sc.t === "builder" ? "Snippets 09–12" : "Snippet " + pad(sc.no))) : ep;
  const env = sc.env || (sc.no ? ACT_ENV[ACTS(sc.no)] : null) || (w && w.env) || "river";
  const base = { kicker: kick + (R.lexiModes && R.lexiModes[sc.t] ? " · " + R.lexiModes[sc.t] + " mode" : ""), env, mood: sc.no && ACTS(sc.no) === "Find the Leak" ? "choppy" : undefined };
  const onLast = !lines || (T.dlg || 0) >= lines.length - 1;
  const head = (sc.title ? "<h1>" + esc(sc.title) + "</h1>" : "") + (sc.d ? dialogue(sc.d) : "") + (sc.note && sc.t !== "calc" && sc.t !== "growit" ? '<p class="note">' + esc(sc.note) + "</p>" : "");
  const cliffH = sc.cliff && onLast ? '<div class="cliffline">' + dialogue(sc.cliff, true) + "</div>" : "";
  const X = { w, next, key, ep, nm, kick, env, base, head, cliffH };
  const f = SCENES[sc.t];
  if (f) return f(sc, ctx, X);
  return Object.assign(base, { html: "<p>…</p>", main: { label: "Next", fn: next } });
}
/* B-07: a scene counts as complete only when its work is saved */
function markDone(key, sc) {
  const has = (o) => o != null && (typeof o === "string" ? !!o.trim() : Array.isArray(o) ? o.some((x) => x && String(x).trim()) : Object.keys(o).length > 0);
  const ok = sc.t === "reflect" || sc.t === "lexi" || sc.t === "rules" ? has(S.notes[key]) : sc.t === "quiz" ? !!S.kcheck[key] : (sc.t === "challenge" || sc.t === "mastery") ? !!S.mast[key] : sc.t === "kc" ? has(S.prac[key]) : sc.t === "baseline" ? has(S.base[key] && S.base[key].ans) : true;
  if (ok) S.done[key] = 1;
}
SCREENS.wk = (r) => {
  const w = R.weeks[r.n - 1], list = buildWeek(r.n), i = Math.min(r.i || 0, list.length - 1), sc = list[i];
  const key = "w" + r.n + "s" + i;
  payToolsOn = !!payMathSpec(sc);
  const out = scene(sc, { w, ep: w.ep, key, before: w.before, next: () => { markDone(key, sc); go(i + 1 < list.length ? { v: "wk", n: r.n, i: i + 1 } : { v: "home" }); } });
  out.title = w.ep + " · " + w.title;
  out.tools = payToolsOn ? (r.n === 1 ? specFromScene(sc) : payMathSpec(sc)) : null;
  if (out.tools && out.links) out.links = out.links.filter((l) => l.label !== "See the pay stub");
  return out;
};
SCREENS.bonus = (r) => {
  const b = R.bonuses.find((x) => x.id === r.id), scenes = expandList(b.scenes), i = r.i || 0, n = scenes.length, nx = () => go({ v: "bonus", id: b.id, i: i + 1 }), ttl = b.num + " · " + b.title;
  if (i >= n) return { title: ttl, env: "gold", envOpts: { gold: true }, kicker: b.num + " · Complete", html: keySvg() + "<h1>" + esc(b.deliverable) + "</h1><p>Bonus complete. It's in your Yearbook (Volume II). Bonuses are optional and never block graduation.</p><p class=\"motto\">" + esc(R.motto) + "</p>", main: { label: "Back to Home", fn: () => { S.bonus[b.id] = true; addYb("b:" + b.id); save(); go({ v: "home" }); } } };
  const sc = scenes[i], kick = b.num + (sc.k ? " · " + sc.k : "") + " · " + (i + 1) + " of " + n;
  if (sc.t === "btitle") return { title: ttl, env: b.env, letterbox: true, dark: true, titlecard: '<div class="titlecard"><span class="ep">' + esc(b.num.toUpperCase()) + " · " + esc(b.topic.toUpperCase()) + "</span><h1>" + esc(b.title) + '</h1><p class="so">' + esc(b.so) + '</p><div class="goldline"></div><p class="topic">Included with the Academy. Optional.</p></div>', html: "<p><b>Power question:</b> " + esc(b.power) + '</p><p class="note">90-minute episode plus 7 daily lessons. Optional. Your place is saved.</p>', main: { label: "Play the bonus", gold: true, fn: nx } };
  if (sc.t === "bpower") return { title: ttl, env: b.env, kicker: kick + " · Pause", fit: true, html: '<h1>Power question</h1><p class="power-q">' + esc(b.power) + "</p><p><b>One belief:</b> " + esc(b.belief) + "</p><p><b>One problem:</b> " + esc(b.problem) + "</p>" + shiftHtml(b.before, false) + '<p class="instr">Picture your After.</p>', main: { label: "Let's go", fn: nx }, bind: bindShift };
  if (sc.t === "share") return { title: ttl, env: "gold", envOpts: { gold: true }, kicker: kick, html: pic("lexi", "sm") + "<h1>Share your challenge results</h1><p>Tell Adriane and Enyka how your challenge went and what you think of this bonus. The form opens in a new tab.</p>" + '<p class="note">Share only what you choose. Never include personal details, account numbers or passwords.</p><p class="instr">Tap Share My Results.</p>', main: { label: "Share My Results", gold: true, fn: () => { openFb(); S.shared[b.id] = 1; save(); nx(); } }, links: [{ label: "Skip for now", fn: nx }] };
  if (sc.t === "bdeliv") { const done = b.scenes.slice(0, i).filter((x) => x.k && /Daily|Snippet|Knowledge|Challenge/.test(x.k)).length; return { title: ttl, env: "night", kicker: kick, html: '<div class="flip">' + keySvg() + "<h1>" + esc(b.deliverable) + '</h1><p>Added to your Personal Legacy Yearbook, Volume II.</p></div><h2>' + esc(sc.title) + "</h2>" + dialogue(sc.d) + '<table class="t"><tr><th>#</th><th>Section</th></tr>' + b.sections.map((x, j) => "<tr><td>" + pad(j + 1) + "</td><td>" + esc(x) + "</td></tr>").join("") + '</table><p class="note">' + esc(b.sectionNote) + " Built only from what you entered (" + done + " steps finished).</p>", main: { label: "Finish the bonus", gold: true, fn: nx } }; }
  payToolsOn = false;
  const out = scene(sc, { w: null, ep: b.num, key: "b" + b.id + i, before: b.before, next: nx });
  out.title = ttl; out.kicker = kick + (out.kicker && / mode$/.test(out.kicker) ? " · " + out.kicker.split(" · ").pop() : ""); if (!sc.env) out.env = out.env && out.env !== "river" ? out.env : b.env; return out;
};

/* ---------- Real-document tours: Form 1040, credit report, mortgage ---------- */
function docFit(inner, label) {
  return docShell('<article class="docsheet readable" aria-label="' + esc(label) + '">' + inner + "</article>", '<article class="docsheet fullform" aria-label="' + esc(label) + ' full form">' + inner + "</article>", "See the full form");
}
function docTour(key, steps, draw) {
  return (sc, ctx, X) => {
    const { next, base } = X, i = Math.min(T[key] || 0, steps.length - 1), step = steps[i], last = i === steps.length - 1;
    return Object.assign(base, { html: pic("lexi", "sm") + "<h1>" + esc(step.h) + "</h1>" + draw(step) + (step.extra || "") + say("LEXI", "\"" + linkTerms(step.say) + "\"") + '<p class="instr">Part ' + (i + 1) + " of " + steps.length + ".</p>",
      main: { label: last ? "Continue" : "Next", fn: () => { if (last) { T[key] = 0; next(); } else { T[key] = i + 1; render(); } } },
      bind: (root) => { fitPay(root); bindGloss(root); } });
  };
}
function f1040Draw(step) {
  const p = R.lab1040.profiles.design, V = labValues(p), money = (n) => "$" + Number(n).toLocaleString("en-US");
  const row = (id, label, val) => '<div class="frow' + (step.spot === id ? " is-on" : "") + '" data-line="' + id + '"><span>' + label + "</span><b>" + val + "</b></div>";
  const block = (id, inner) => '<div class="fblock' + (step.spot === id ? " is-on" : "") + '">' + inner + "</div>";
  const form = '<div class="f1040' + (step.spot ? " is-spot" : "") + '"><header class="fhead"><b>Form 1040</b><div><b>U.S. Individual Income Tax Return</b><small>2025 · SAMPLE · Training only · Do not file</small></div><b>Department of the Treasury<br>Internal Revenue Service</b></header>' +
    block("who", "<p><b>Your first name</b> Design<br><b>Home address</b> 100 River Road, Detroit, MI 48201<br><b>Social security number</b> XXX-XX-XXXX</p>") +
    block("status", "<p><b>Filing status</b></p><p><span class=\"tick\">✓</span> Single</p><p>Married filing jointly</p><p>Head of household</p>") +
    block("dep", "<p><b>Dependents</b> None on this practice return.</p>") +
    "<h3>Income</h3>" +
    row("1a", "1a Wages, salaries, tips. W-2, box 1", money(V.wages)) +
    row("2b", "2b Taxable interest. 1099-INT, box 1", money(V.interest)) +
    row("9", "9 Total income", money(V.agi)) +
    row("11", "11 Adjusted gross income", money(V.agi)) +
    row("12", "12 Standard deduction (single, 2025)", money(V.std)) +
    row("15", "15 Taxable income", money(V.taxable)) +
    "<h3>Tax and payments</h3>" +
    row("16", "16 Tax. 2025 Tax Table, Single", money(V.tax)) +
    row("24", "24 Total tax", money(V.tax)) +
    row("25a", "25a Federal income tax withheld. W-2, box 2", money(V.withheld)) +
    row("33", "33 Total payments", money(V.withheld)) +
    row("34", "34 Refund", money(V.refund)) +
    row("37", "37 Amount you owe", "$0") +
    block("sign", "<p><b>Sign here</b> Design · <b>Date</b> April 10, 2026</p><p>Your return is not complete until you sign it. This copy is practice. Do not send it.</p>") +
    "</div>";
  const src = step.src === "w2" ? '<div class="srcard"><b>W-2 · Riverside Bike Shop (fictional)</b><p>Box 1 Wages ' + money(V.wages) + "</p><p>Box 2 Federal income tax withheld " + money(V.withheld) + "</p></div>" : step.src === "int" ? '<div class="srcard"><b>1099-INT · River Bank (fictional)</b><p>Box 1 Interest income ' + money(V.interest) + "</p></div>" : "";
  return docFit(form, "Sample 2025 Form 1040 for Design") + src;
}
const F1040_STEPS = [
  { h: "What is a Form 1040?", say: "Form 1040 is the paper where a person reports income and figures the tax for the year. This is Design's practice copy. It is not filed." },
  { h: "Name, address, and SSN", spot: "who", say: "The top is who the return is about. The Social Security number is masked. Never type a real one here." },
  { h: "Filing status", spot: "status", say: "Filing status is the box that matches how you file. Design checks Single. That choice helps pick the standard deduction." },
  { h: "Dependents", spot: "dep", say: "Dependents are people you support, such as a child. Design has none on this practice return, so that area stays empty." },
  { h: "Line 1a, wages", spot: "1a", src: "w2", say: "Line 1a is wages. It comes from box 1 of the W-2. Design's box 1 is $48,000." },
  { h: "Line 2b, interest", spot: "2b", src: "int", say: "Line 2b is taxable interest. It comes from box 1 of the 1099-INT. Design's bank paid $120." },
  { h: "Total income", spot: "9", say: "Line 9 adds the income lines. $48,000 plus $120 is $48,120. Nothing else is subtracted yet, so line 11, adjusted gross income, is the same." },
  { h: "Standard deduction", spot: "12", say: "Line 12 is the standard deduction. For a single filer in 2025, that set amount is $15,750. It lowers the income that tax is figured on." },
  { h: "Taxable income", spot: "15", say: "Line 15 is taxable income. $48,120 minus $15,750 is $32,370." },
  { h: "The tax", spot: "16", say: "Line 16 is the tax. You match line 15 to the 2025 Tax Table, Single column. This row shows $3,647. There are no other taxes here, so line 24, total tax, is also $3,647." },
  { h: "Tax already paid", spot: "25a", src: "w2", say: "Line 25a is federal income tax already held back. It comes from box 2 of the W-2. Design's box 2 is $4,200. That is also his total payments." },
  { h: "Refund or amount owed", spot: "34", say: "If payments are bigger than the tax, line 34 is the refund. $4,200 minus $3,647 is $553. Line 37, the amount you owe, is $0." },
  { h: "Sign and date", spot: "sign", say: "The last step is your signature and the date. A real return is not finished until you sign it. This one stays in the practice lab." }
];
SCENES.f1040tour = docTour("f1040i", F1040_STEPS, f1040Draw);
function histGrid(markAt) {
  let cells = "";
  for (let m = 0; m < 24; m++) { const late = m === markAt; cells += '<i class="ph ' + (late ? "late" : "ok") + '">' + (late ? "30" : "OK") + "</i>"; }
  return '<div class="phist" aria-label="24 months of payments">' + cells + "</div>";
}
function creditDraw(step) {
  const on = (id) => step.spot === id ? " is-on" : "";
  const card = (id, title, body) => '<section class="crsec' + on(id) + '"><h3>' + title + "</h3>" + body + "</section>";
  const report = '<div class="creport' + (step.spot ? " is-spot" : "") + '"><header class="crtop"><b>SAMPLE</b><div><b>Consumer credit report</b><small>North Credit Bureau · fictional · not a real bureau</small></div><span>March 20, 2026</span></header><p class="crnote">Modeled on a free report from AnnualCreditReport.com. Every name and number is made up.</p>' +
    card("date", "Report date and bureau", "<p>Prepared March 20, 2026 by North Credit Bureau. A free report can also come from the other nationwide bureaus. Order yours only at AnnualCreditReport.com.</p>") +
    card("who", "Personal information", "<p><b>Name</b> Design Owl</p><p><b>Also shown</b> D. Owl</p><p><b>Addresses</b> 14 Riverbend Ct, Detroit, MI · 902 Palm Way, Tampa, FL</p><p><b>Employer</b> Riverside Bike Shop</p>") +
    card("sum", "Summary", "<p>Open accounts: 3 · Closed accounts: 1</p><p>Open balances: card $700 · auto loan $6,200</p>") +
    card("card", "Account · River Bank card ****4291", "<p>Open · Revolving · Limit $1,000 · Balance $700 · Status: open</p><p>Utilization on this card: $700 ÷ $1,000 = 70%.</p>" + histGrid(8) + "<p class=\"crkey\">OK = on time · 30 = 30 days late · 60 = 60 days late</p>") +
    card("auto", "Account · Cardinal Auto Loan ****8820", "<p>Open · Installment · Borrowed $8,000 · Balance $6,200 · On time</p>" + histGrid(-1)) +
    card("closed", "Account · Campus Bookstore card ****1104", "<p>Closed · Paid · Balance $0 · Closed in 2024</p>" + histGrid(-1)) +
    card("inq", "Inquiries", "<p><b>Hard</b> River Bank, January 2025, card application</p><p><b>Hard</b> QuickCash Loans, March 2025</p><p><b>Soft</b> Design checked his own report</p><p>A hard inquiry happens when you apply. A soft inquiry, such as checking your own report, does not change a score.</p>") +
    card("col", "Collections and public records", "<p>Collection · Galaxy Gym · $240 · Unpaid</p><p>No public records on this sample.</p>") +
    card("stmt", "Consumer statement", "<p>\"I am reviewing this report for mistakes.\"</p><p>A consumer statement is a short note you can ask the bureau to add.</p>") +
    card("score", "Score and disputes", "<p>This free report does not include a credit score. A score is a separate number made from a report.</p><p>If a line is wrong, dispute it with the credit bureau and with the company that reported it. Keep your proof.</p>") +
    "</div>";
  const big = step.spot === "card" ? '<div class="gridbig"><p><b>24-month payment history</b></p>' + histGrid(8) + '<p class="note">OK means on time. 30 means 30 days late. 60 means 60 days late.</p></div>' : "";
  return docFit(report, "Sample credit report for Design") + big;
}
const CREDIT_STEPS = [
  { h: "A credit report", say: "A credit report is a file about how you have borrowed and paid. This sample uses made-up names. It is not a real person." },
  { h: "Date and bureau", spot: "date", say: "The top tells you the date and which company made the report. Read the date. An old report can miss a new account." },
  { h: "Personal information", spot: "who", say: "This block is names, addresses, and jobs. Check that each line is really you. A strange address is worth a second look." },
  { h: "The summary", spot: "sum", say: "The summary counts open and closed accounts and shows the balances. Open means you still have the account." },
  { h: "A credit card", spot: "card", say: "Each account is a tradeline. This card shows the limit, the balance, and 24 months of payments. OK means on time. 30 means 30 days late." },
  { h: "A loan", spot: "auto", say: "An auto loan is a different tradeline. It shows what was borrowed, what is left, and whether the payments were on time." },
  { h: "A closed account", spot: "closed", say: "A closed account can stay on the report. Closed and paid is not the same as an open balance." },
  { h: "Inquiries", spot: "inq", say: "An inquiry means someone looked. A hard inquiry usually comes from an application. A soft inquiry, like reading your own report, does not hurt." },
  { h: "Collections", spot: "col", say: "A collection is a debt a collector says you owe. Public records are a separate list. This sample has one collection and no public records." },
  { h: "Your statement", spot: "stmt", say: "A consumer statement is a short note you can add. It does not erase a line. It tells the next reader your side." },
  { h: "No score on the free report", spot: "score", say: "The free report does not include a credit score. A score is a separate number. If a line is wrong, dispute it with the bureau and the company, and keep your proof." },
  { h: "Back to this week's ideas", say: "Utilization is the balance divided by the limit. A late mark is a month that was not on time. You will use both ideas in the practice that comes next. The practice does not show you the answers first." }
];
SCENES.credittour = docTour("cri", CREDIT_STEPS, creditDraw);
function mortDraw(step) {
  const on = (id) => step.spot === id ? " is-on" : "";
  const box = (id, title, body) => '<section class="mfour' + on(id) + '"><h3>' + title + "</h3>" + body + "</section>";
  const page = '<div class="mort' + (step.spot && step.spot !== "all" ? " is-spot" : "") + '"><header class="crtop"><b>SAMPLE</b><div><b>What a lender reads</b><small>Fictional papers for Design · not a real loan file</small></div></header>' +
    box("income", "1 · Income", "<p class=\"paper\"><b>Pay stubs and W-2s</b><br>Usually 2 years of history.<br>Gross monthly income $4,000<br>Monthly debt payments $1,200<br><b>Debt-to-income $1,200 ÷ $4,000 = 30%</b></p>") +
    box("property", "2 · Property", "<p class=\"paper\"><b>Appraisal</b><br>Single-family home<br>Appraised value $200,000<br>Loan amount $180,000<br><b>Loan-to-value $180,000 ÷ $200,000 = 90%</b></p>") +
    box("assets", "3 · Assets", "<p class=\"paper\"><b>Bank statement</b><br>Balance $30,000<br>Down payment $20,000<br>Closing costs about $6,000<br><b>Reserves left $4,000</b></p>") +
    box("credit", "4 · Credit", "<p class=\"paper\"><b>Credit report and score</b><br>On-time payments, balances, and a score.<br>The free report in Week 2 does not include the score.<br>Payment history is the long grid of OK and late months.</p>") +
    "</div>";
  return docFit(page, "Four things a lender looks at");
}
const MORT_STEPS = [
  { h: "Four things a lender reads", spot: "all", say: "A lender looks at four things before a home loan: income, the property, assets, and credit. Each one has a paper you can read." },
  { h: "Income", spot: "income", say: "Income is shown on pay stubs and W-2s, often for about two years. Debt-to-income is monthly debts divided by monthly income. $1,200 ÷ $4,000 = 30%." },
  { h: "Property", spot: "property", say: "The property paper is an appraisal. It estimates value and names the type of home. Loan-to-value is the loan divided by that value. $180,000 ÷ $200,000 = 90%." },
  { h: "Assets", spot: "assets", say: "Assets are money you already have, shown on bank statements. A down payment and closing costs come out first. Money left over is called reserves. Here, $4,000 is left." },
  { h: "Credit", spot: "credit", say: "Credit is the credit report and, separately, a score. The lender reads payment history. The free report you toured in Week 2 does not include the score." },
  { h: "All four together", spot: "all", say: "Income, property, assets, and credit. A strong loan file can show all four. Next you will name which paper matches which part." }
];
SCENES.morttour = (sc, ctx, X) => {
  const screen = docTour("morti", MORT_STEPS, mortDraw)(sc, ctx, X);
  const i = Math.min(T.morti || 0, MORT_STEPS.length - 1);
  if (MORT_STEPS[i].spot === "credit") screen.links = [{ label: "Open the Week 2 credit report tour", fn: () => go({ v: "wk", n: 2, i: buildWeek(2).findIndex((s) => s.t === "credittour") }) }];
  return screen;
};
/* ---------- Week 2: tap-through fictional credit report ---------- */
function creditScene(base, head, next) {
  const CR = R.creditReport, k = T.sec || 0, o = T.pick;
  if (k >= CR.sections.length) return Object.assign(base, { env: "nav", html: pic("lexi", "sm") + "<h1>You read the whole report</h1>" + say("LEXI", "\"You found the errors. In real life, get your free credit reports at AnnualCreditReport.com, the official site. If something is wrong, dispute it with the credit bureau and the company. If someone used your name, IdentityTheft.gov has steps.\"") + '<p class="note">Score factors from Enyka\'s chapter (p66): payment history 35%, amounts owed 30%, length of history 15%, new credit 10%, credit mix 10%.</p>', main: { label: "Next", fn: next } });
  const s = CR.sections[k], ok = o != null && s.opts[o].ok;
  return Object.assign(base, { env: "nav", kicker: base.kicker + " · Section " + (k + 1) + " of 6", html: head + '<div class="secnav">' + CR.sections.map((_, j) => '<i class="' + (j <= k ? "on" : "") + '"></i>').join("") + '</div><div class="report"><div class="hd">FICTIONAL CREDIT REPORT · ' + esc(CR.owner) + " · " + (k + 1) + ". " + esc(s.name) + '</div><div class="bd">' + s.lines.map((l) => '<div class="ln"><span>' + esc(l[0]) + "</span><b>" + esc(l[1]) + "</b></div>").join("") + '</div></div><p><b>What is this?</b> ' + esc(s.what) + '</p><h2>Spot the error</h2><p>' + esc(s.q) + "</p>" + opts(s.opts.map((x) => esc(x.t)), o) + (o != null ? '<p class="' + (ok ? "fb-ok" : "fb-no") + '">' + (ok ? "Yes. " : "Not yet. ") + esc(s.opts[o].why) + "</p>" : "") + '<p class="instr">Read the section, then answer.</p>',
    main: { label: k < 5 ? "Next section" : "Finish the report", disabled: !ok, fn: () => { T.sec = k + 1; T.pick = null; render(); window.scrollTo(0, 0); } }, bind: (root) => onOpt(root, (j) => { T.pick = j; render(); }) });
}
/* ---------- Week 7: fictional 2025 Form 1040 lab (TRAINING ONLY) ---------- */
function labValues(p) { const Tx = R.tax2025, agi = p.wages + p.interest, taxable = Math.max(0, agi - Tx.stdSingle), tax = Tx.table(taxable) != null ? Tx.table(taxable) : Math.round(Tx.rate(taxable)); return { wages: p.wages, interest: p.interest, agi, std: Tx.stdSingle, zero: 0, taxable, tax, withheld: p.withheld, refund: p.withheld - tax }; }
R.labValues = labValues;
function labScene(base, head, next) {
  const L = R.lab1040, pid = T.pid || "design", p = L.profiles[pid], V = labValues(p), k = T.st || 0, steps = L.steps, kid = S.age === 13;
  const filled = steps.slice(0, k).map((s) => '<div class="ln"><span><span class="lineno">' + s.line + "</span>" + esc(s.label) + "</span><b>" + $m(V[s.key]) + "</b></div>").join("");
  const row = R.tax2025.row(V.taxable);
  const docs = { w2: '<div class="doc' + (T.hl === "w2" ? " hl" : "") + '"><b>Form W-2 (fictional) · ' + esc(p.employer) + "</b><br>Box 1 Wages: " + $m(p.wages) + " · Box 2 Federal tax withheld: " + $m(p.withheld) + "<br>Box 3–6: Social Security wages " + $m(p.wages) + ", tax " + $m(Math.round(p.wages * 0.062)) + " · Medicare wages " + $m(p.wages) + ", tax " + $m(Math.round(p.wages * 0.0145)) + "</div>",
    int: '<div class="doc' + (T.hl === "int" ? " hl" : "") + '"><b>Form 1099-INT (fictional) · ' + esc(p.bank) + "</b><br>Box 1 Interest income: " + $m(p.interest) + "</div>",
    std: '<div class="doc' + (T.hl === "std" ? " hl" : "") + '"><b>2025 standard deduction</b><br>Single: ' + $m(R.tax2025.stdSingle) + ' · Married filing jointly: $31,500 · Head of household: $23,625<br><span class="note">Source: 2025 Instructions for Form 1040 (IRS).</span></div>',
    table: '<div class="doc' + (T.hl === "table" ? " hl" : "") + '"><b>2025 Tax Table excerpt (Single column)</b><table class="t"><tr><th>At least</th><th>But less than</th><th>Single</th></tr>' + [-50, 0, 50].map((d) => { const lo = row[0] + d; return "<tr><td>" + lo.toLocaleString() + "</td><td>" + (lo + 50).toLocaleString() + "</td><td>" + (R.tax2025.table(lo) == null ? "—" : R.tax2025.table(lo).toLocaleString()) + "</td></tr>"; }).join("") + '</table><span class="note">Source: 2025 Instructions for Form 1040, Tax Table.</span></div>' };
  const drawer = '<div class="drawer">' + [["w2", "See W-2"], ["int", "See 1099-INT"], ["std", "Standard deduction"], ["table", "Tax Table"]].map(([d, l]) => '<button data-doc="' + d + '">' + l + "</button>").join("") + "</div>" + (T.doc ? docs[T.doc] : "");
  const form = '<div class="form1040"><span class="stamp">TRAINING ONLY</span><b>Form 1040 (2025) · ' + esc(p.name) + ' · Single</b><div style="margin-top:8px">' + (filled || '<p class="note">Lines fill in as you go.</p>') + "</div></div>";
  if (k >= steps.length) return Object.assign(base, { env: "dam", kicker: base.kicker + " · Complete", html: head + form + '<div class="res"><b>' + esc(p.name) + "'s refund: " + $m(V.refund) + "</b><br>Taxable income " + $m(V.taxable) + " · Tax " + $m(V.tax) + " (Tax Table row " + row[0].toLocaleString() + "–" + row[1].toLocaleString() + ')</div><p class="note">No file or send button. This is practice only. Simplified lab: single, not a dependent, W-2 wages plus 1099-INT interest, standard deduction, no credits.</p>',
    main: { label: "Next", fn: () => { S.notes["1040 " + p.name] = "Refund " + $m(V.refund); save(); next(); } }, links: pid === "design" ? [{ label: "Do Legacy's return too", fn: () => { T.pid = "legacy"; T.st = 0; T.doc = null; render(); } }] : [] });
  const s = steps[k], auto = s.auto || (kid && k < steps.length - 1), v = T.v, ok = toNum(v) === V[s.key];
  return Object.assign(base, { env: "dam", kicker: base.kicker + " · Line " + (k + 1) + " of " + steps.length, html: head + (kid ? '<p class="note">Ages 13–17 track: watch each line fill in, then answer the last step yourself. Whether a teen must file depends on the type and amount of income.</p>' : "") + form + '<h2><span class="lineno">' + s.line + "</span>" + esc(s.label) + "</h2>" + (auto ? '<div class="res"><b>' + $m(V[s.key]) + "</b><p>" + esc(s.help) + "</p></div>" : numInput("lv", v, "Enter line " + s.line + " ($)") + (T.chk ? (ok ? '<p class="fb-ok">Correct.</p>' : '<p class="fb-no">Not yet. ' + esc(s.help) + "</p>") : "")) + drawer + '<p class="instr">' + (auto ? "Read this line." : "Fill in line " + s.line + ".") + "</p>",
    main: { label: auto || (T.chk && ok) ? "Next line" : "Check this line", fn: () => { if (auto || (T.chk && ok)) { T.st = k + 1; T.v = ""; T.chk = 0; T.hl = null; render(); return; } T.chk = 1; if (!ok && s.src) { T.doc = s.src; T.hl = s.src; } render(); } },
    bind: (root) => { const el = root.querySelector("#lv"); if (el) el.oninput = () => { T.v = el.value; T.chk = 0; }; root.querySelectorAll("[data-doc]").forEach((b) => b.onclick = () => { T.doc = T.doc === b.dataset.doc ? null : b.dataset.doc; render(); }); } });
}
/* ---------- Week 8: in-app builder sandbox (pretend data only) ---------- */
const PROJECTS = { money: "Personal Budget Builder", tax: "Paycheck Decoder", systems: "Life Command Center", protection: "Personal Risk Checker", legacy: "Family Legacy Vault", ai: "Personal AI Wingman" };
function builderScene(base, head, next) {
  const B = S.build || (S.build = { step: 0, proj: PROJECTS[S.lane] || "Savings Tracker", problem: [], privacy: [], name: "", entries: [], tests: {} }); const k = B.step;
  const sv = () => save();
  if (k === 0) return Object.assign(base, { env: "engine", kicker: base.kicker + " · 1 Blueprint", html: head + "<h2>Step 1–2: Problem and why</h2><p>Your project: <b>" + esc(B.proj) + "</b> (matched to your lane). Which problem will it solve?</p>" + chips(["I forget to save", "I lose track of bills", "I don't know where money goes", "I miss deadlines", "My papers are scattered"], B.problem) + '<p class="instr">Tap one or more.</p>', main: { label: "Next: design", disabled: !B.problem.length, fn: () => { B.step = 1; sv(); render(); } }, bind: (root) => root.querySelectorAll("[data-chip]").forEach((b) => b.onclick = () => { toggleIn(B.problem, b.dataset.chip); sv(); render(); }) });
  if (k === 1) return Object.assign(base, { env: "engine", kicker: base.kicker + " · 2 Design", html: head + "<h2>Step 3–4: Design rules</h2><p>Inputs: an amount each month. Output: a running total and progress to a goal. Privacy rules:</p>" + chips(["Pretend data only", "No real account numbers", "No passwords", "Keep it private"], B.privacy) + '<label class="f" for="an">Name your app</label><input class="txt" id="an" maxlength="30" value="' + esc(B.name) + '"><p class="instr">Pick all four privacy rules and name it.</p>', main: { label: "Next: build", disabled: !(B.privacy.length === 4 && B.name), fn: () => { B.step = 2; sv(); render(); } }, bind: (root) => { root.querySelectorAll("[data-chip]").forEach((b) => b.onclick = () => { toggleIn(B.privacy, b.dataset.chip); sv(); render(); }); const el = root.querySelector("#an"); el.oninput = () => { B.name = el.value.replace(/[<>]/g, "").slice(0, 30); sv(); enableMain(B.privacy.length === 4 && !!B.name); }; } });
  const total = B.entries.reduce((s, e) => s + e, 0), goal = 240;
  const appUi = '<div class="sandbox"><b>' + esc(B.name || "My app") + '</b><p class="note">Sandbox · pretend data</p><p>Total saved: <b>' + $m(total) + "</b> of " + $m(goal) + '</p><div class="bar"><i style="width:' + Math.min(100, total / goal * 100) + '%"></i></div><p class="small">' + (B.entries.length ? B.entries.map((e, j) => "Month " + (j + 1) + ": " + (e === 0 ? "no deposit" : $m(e))).join(" · ") : "No months yet.") + "</p>" + (T.msg ? '<p class="' + (T.bad ? "fb-no" : "fb-ok") + '">' + esc(T.msg) + "</p>" : "") + "</div>";
  const add = (raw) => { const x = toNum(raw); if (x == null || x < 0 || /[a-z]/i.test(String(raw))) { T.msg = "That's not a valid amount. Nothing was added."; T.bad = 1; return false; } B.entries.push(x); T.msg = x === 0 ? "No deposit this month. Total stays the same." : "Added " + $m(x) + "."; T.bad = 0; sv(); return true; };
  if (k === 2) return Object.assign(base, { env: "engine", kicker: base.kicker + " · 3 Build", html: head + "<h2>Step 5–6: Build your first version</h2>" + appUi + numInput("amt", "", "Add this month's amount ($)") + '<p class="instr">Add at least two months.</p>', main: { label: "Next: test it", disabled: B.entries.length < 2, fn: () => { B.step = 3; T.msg = ""; sv(); render(); } }, links: [{ label: "Add this month", fn: () => { add(document.getElementById("amt").value); render(); } }] });
  if (k === 3) { const t = B.tests; const all = t.normal && t.edge && t.invalid;
    return Object.assign(base, { env: "engine", kicker: base.kicker + " · 4 Test", html: head + "<h2>Step 7: Test it</h2>" + appUi + '<div class="opts">' + [["normal", "Normal test: add $20"], ["edge", "Edge test: a month with no deposit ($0)"], ["invalid", "Invalid test: type \"abc\""]].map(([id, l]) => '<button class="opt" data-test="' + id + '" aria-pressed="' + !!t[id] + '">' + (t[id] ? "✔ " : "") + esc(l) + "</button>").join("") + "</div>" + '<p class="instr">Run all three tests.</p>', main: { label: "Demonstrate privately", disabled: !all, fn: () => { B.step = 4; sv(); render(); } },
      bind: (root) => root.querySelectorAll("[data-test]").forEach((b) => b.onclick = () => { const id = b.dataset.test, before = B.entries.reduce((s, e) => s + e, 0); if (id === "normal") { add("20"); t.normal = B.entries.reduce((s, e) => s + e, 0) === before + 20; } else if (id === "edge") { add("0"); t.edge = B.entries.reduce((s, e) => s + e, 0) === before; } else { const r = add("abc"); t.invalid = !r; } sv(); render(); }) }); }
  return Object.assign(base, { env: "gold", envOpts: { gold: true }, kicker: base.kicker + " · 9 Demonstrate", html: head + "<h2>Step 8–9: Improve and demonstrate</h2>" + appUi + '<div class="res">Problem: ' + esc(B.problem.join(", ")) + "<br>Privacy: " + esc(B.privacy.join(", ")) + "<br>Tests passed: normal, edge, invalid</div>" + say("LEXI", "\"Design before you build. Test before you trust. You're a builder.\""), main: { label: "Next", fn: () => { S.notes["My app"] = B.name + " (" + B.proj + ")"; save(); next(); } } });
}

/* ---------- daily 10-minute lessons: A The Adventure · B Your Turn · My Daily Captain's Log ---------- */
const LOG = [["PAUSE", "What is happening in today's story?"], ["PONDER", "Why does this situation matter?"], ["FIND THE LEAK", "What is the underlying problem?"], ["FIND THE LEAK", "What could happen if nothing changes?"], ["FIX THE PLAN", "What options are available?"], ["FIX THE PLAN", "What information or calculations do I need?"], ["BUILD THE LEGACY", "What decision would I make and why?"], ["BUILD THE LEGACY", "How could I apply this lesson to my life?"], ["PROCEED", "What is one action I will take?"], ["YOU VS. YOU", "What do I understand now that I did not understand before?"]];
SCREENS.day = (r) => {
  const d = r.d, i = r.i || 0, w = R.weeks[Math.ceil(d / 7) - 1], li = (d - 1) % 7, L = R.daily.lessons[d - 1], title = w.daily[li], g16 = R.ageGroupOf(S.age || 18), D = S.dayData[d] || (S.dayData[d] = { turn: "", proj: "", log: [] });
  if (!dayOpen(d)) return { title: "Week " + w.n + " Mini Challenges", env: "river", kicker: "Week " + w.n + " Mini Challenges", html: "<h1>This mini challenge is still locked</h1><p>Finish Week " + w.n + "'s lesson first. Then the mini challenges open in order.</p>", main: { label: "Back to Home", fn: () => go({ v: "home" }) } };
  const kick = "Week " + w.n + " Mini Challenges · Challenge " + (li + 1) + " of 7", ttl = "Week " + w.n + " Mini Challenges", nx = () => go({ v: "day", d, i: i + 1 });
  const head = '<p class="paper-banner">' + esc(kick) + "</p>";
  if (i === 0) return { title: ttl, env: w.env, kicker: kick + " · Snippet A: The Adventure (5 min)", html: head + pic("lexi", "sm") + "<h1>" + esc(title) + "</h1><p>" + esc(L.adv) + '</p>' + (L.power ? '<p><b>Power question:</b> ' + esc(L.power) + '</p>' : '') + '<div class="res"><b>At ages ' + ageL(S.age || 18) + ":</b> " + esc(R.groupHooks[group().id]) + '<br><span class="note">This week, people your age often face: ' + esc(g16[2]) + "</span></div>" + say("LEXI", d <= 30 ? "Today's project step: <b>" + esc(R.daily.matrix[d - 1][0]) + "</b>. Every small step moves the boat." : "Every small step moves the boat.") + (L.tap ? "<h2>" + linkTerms(L.tap.q) + "</h2>" + qStubHtml(L.tap.stub, true) + (T.pick && T.pick !== L.tap.line ? '<p class="fb-no">Not that line. Look again.</p>' : T.pick === L.tap.line ? '<p class="fb-ok">You found it.</p>' : "") : "") + (L.check ? "<h2>" + esc(L.check.q) + "</h2>" + opts(L.check.opts.map(esc), T.pick) + (T.pick != null ? '<p class="' + (T.pick === L.check.ans ? "fb-ok" : "fb-no") + '">' + (T.pick === L.check.ans ? "You got it. " : "Not yet. ") + esc(L.check.why) + "</p>" : "") : "") + '<p class="instr">Read today\'s story' + (L.tap ? ", then tap the line." : L.check ? ", then answer." : ".") + "</p>", main: { label: "Your Turn", disabled: (!!L.check && T.pick !== L.check.ans) || (!!L.tap && T.pick !== L.tap.line), fn: nx },
    links: L.link === "credit" ? [{ label: "Open the credit report walk-through (Snippet 09)", fn: () => go({ v: "wk", n: 2, i: buildWeek(2).findIndex((s) => s.t === "credit") }) }] : [],
    tools: null,
    bind: (root) => { if (L.check) onOpt(root, (j) => { T.pick = j; render(); }); if (L.tap) { markPicked(root, T.pick); bindTapStub(root, (id) => { T.pick = id; render(); }); } } };
  if (i === 1) { const cell = d <= 30 && S.lane ? R.daily.matrix[d - 1][R.daily.lanesOrder.indexOf(S.lane) + 1] : null;
    return { title: ttl, env: "river", kicker: kick + " · Snippet B: Your Turn (5 min)", html: head + "<h1>Your Turn</h1><p><b>" + esc(L.turn) + '</b></p><label class="sr" for="dt">Your answer</label><textarea class="txt" id="dt" rows="3" maxlength="240">' + esc(D.turn) + "</textarea>" +
      (cell ? '<div class="res"><b>' + esc(lane().project) + " · today's piece:</b> " + esc(cell) + '</div><input class="txt" id="dp" maxlength="120" aria-label="One line for your project" placeholder="Add one line to your project" value="' + esc(D.proj) + '">' : d > 30 ? '<p class="note">Days 31–56: strengthen your ' + esc(lane().project) + ". " + esc(R.daily.weekFit[w.n] || "") + "</p>" : "") +
      (d === 33 || d === 40 ? '<div class="res"><b>Grow It:</b> ' + (d === 33 ? "$100 a month for 30 years is " + $m(100 * 360) + " put in. A pretend 6% growth could make it about " + $m(Math.round(100 * (Math.pow(1.005, 360) - 1) / 0.005)) + ", but a storm year can drop it 15%. Nothing is guaranteed." : "Red flag check: \"guaranteed\" big returns, pressure to act today, and unregistered sellers. Check investor.gov.") + "</div>" : "") +
      (L.sheet ? '<p class="note">Worksheet: ' + esc(L.sheet) + (L.from ? ' · Builds on Episode ' + esc(L.from) : '') + "</p>" : "") + '<p class="instr">Write a short answer. Pretend details only.</p>', main: { label: "Open my Captain's Log", fn: nx },
      tools: null,
      bind: (root) => { const t = root.querySelector("#dt"); t.oninput = () => { D.turn = t.value.slice(0, 240); save(); }; const p = root.querySelector("#dp"); if (p) p.oninput = () => { D.proj = p.value.slice(0, 120); save(); }; } }; }
  if (i === 2) { const n = D.log.filter((x) => x && x.trim()).length;
    return { title: ttl, env: "nav", kicker: kick + " · My Daily Captain's Log", html: head + "<h1>My Daily Captain's Log</h1><p class=\"note\">Real-Life Readiness Academy · reusable learner worksheet · Day " + d + ": " + esc(title) + "</p>" + LOG.map(([a, q], j) => '<label class="f" for="lg' + j + '"><span class="kicker" style="margin:0 6px 0 0">' + a + "</span>" + (j + 1) + ". " + esc(q) + '</label><input class="txt" id="lg' + j + '" maxlength="160" value="' + esc(D.log[j] || "") + '">').join("") + '<p id="lgc"><b>' + n + " of 10 reflections completed</b></p>" + (T.cp === 1 ? '<p class="fb-ok">Copied.</p>' : T.cp === 2 ? '<p class="fb-no">Couldn\'t copy on this device.</p>' : "") + '<p class="instr">Answer what you can, then finish.</p>',
      main: { label: d % 7 === 0 ? "Finish Week " + w.n + " Mini Challenges" : "Next mini challenge", fn: () => { S.days[d] = today(); rememberStreak(); save(); if (d % 7 !== 0) go({ v: "day", d: d + 1, i: 0 }); else go({ v: "home" }); } }, links: [{ label: "Copy my responses", fn: () => { const txt = "Captain's Log · Day " + d + ": " + title + "\n" + LOG.map(([, q], j) => (j + 1) + ". " + q + " " + (D.log[j] || "")).join("\n"); copyText(txt).then((ok) => { T.cp = ok ? 1 : 2; render(); }); } }],
      tools: null,
      bind: (root) => LOG.forEach((_, j) => { const el = root.querySelector("#lg" + j); el.oninput = () => { D.log[j] = el.value.slice(0, 160); save(); root.querySelector("#lgc").innerHTML = "<b>" + D.log.filter((x) => x && x.trim()).length + " of 10 reflections completed</b>"; }; }) }; }
  return SCREENS.home({});
};

/* ---------- Finale: post-assessment, growth report, GPS, plan, Yearbook, river map, credits, certificate ---------- */
const weekly = (o) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => /^w\d+s\d+$/.test(k)));   /* B-06: bonuses are not part of the 8 */
/* Certificate rule (founder, Dec 9): all weeks finished, graduation questions done, and 80% or better on every weekly Knowledge Check and Captain's Challenge */
function certGaps() {
  const out = [];
  R.weeks.forEach((w) => {
    if (!(S.weeks[w.n] && S.weeks[w.n].done)) { out.push({ label: "Finish " + w.ep + ": " + w.title, best: "Not finished", r: weekOpen(w.n) ? { v: "wk", n: w.n, i: wk(w.n).i || 0 } : null }); return; }
    buildWeek(w.n).forEach((sc, i) => {
      const key = "w" + w.n + "s" + i;
      const lesson = S.kcheck["lesson" + w.n];
      if (lesson && lesson.met) return;
      if (sc.t === "quiz") { const q = S.kcheck[key]; if (!q || !q.met) out.push({ label: "Week " + w.n + " Knowledge Check", best: q ? q.pct + "%" : "Not taken", r: { v: "wk", n: w.n, i } }); }
      if (sc.t === "challenge" || sc.t === "mastery") { const m = S.mast[key]; if (!m || !m.pass) out.push({ label: "Week " + w.n + (sc.t === "mastery" ? " Mastery" : " Captain's Challenge"), best: m && m.total ? (m.pts != null ? m.pts + " of 100" : m.pct + "%") : "Not taken", r: { v: "wk", n: w.n, i } }); }
    });
  });
  if (!S.post.done) out.push({ label: "Graduation 12 questions", best: "Not taken", r: { v: "fin", i: 0 } });
  return out;
}
const sumObj = (o) => Object.values(o || {}).reduce((a, x) => { const v = Object.values(x || {}); return [a[0] + v.filter((y) => y === true).length, a[1] + v.length]; }, [0, 0]);
SCREENS.fin = (r) => {
  const i = r.i || 0, title = R.titles.gradFull, nx = () => go({ v: "fin", i: i + 1 });
  if (i === 0) return { title, env: "nav", kicker: "Graduation · Navigation Station", html: pic("lexi", "sm") + "<h1>Remember your 12 questions?</h1>" + say("LEXI", "\"Here they are again. Same questions, same order. It's You vs. You.\"") + '<p class="instr">Answer on your own.</p>', main: { label: "Start my 12 questions", fn: () => go({ v: "qa", ph: "post", i: 0 }) } };
  if (i === 1) { const a = S.pre.score || scoreOf(S.pre.ans), b = S.post.score || scoreOf(S.post.ans), diff = b.total - a.total, prac = sumObj(weekly(S.prac)); const mast = Object.values(weekly(S.mast)).filter((m) => m.total); const passed = mast.filter((m) => m.pass).length, nW = R.weeks.length;
    const before = '<span class="ba-tag">BEFORE · PRE-GAME</span><div class="big">' + a.total + ' of 12</div><p>' + esc(a.band) + "<br>Ready: " + (S.pre.conf || "—") + " of 5</p>";
    const after = '<span class="ba-tag">AFTER · GRADUATION</span><div class="big">' + MO.cu(b.total, { from: a.total }) + ' of 12</div><p>' + esc(b.band) + "<br>Ready: " + (S.post.conf || "—") + " of 5 · " + (diff > 0 ? "+" + diff + " questions" : diff === 0 ? "Same score" : "Different score") + "</p>";
    return { title, env: "gold", envOpts: { gold: true }, kicker: "Your growth report · You vs. You", html: "<h1>" + esc(S.name || "Captain") + "'s growth report</h1>" + MO.ba(before, after, "growth", { beforeLine: "Before: " + a.total + " of 12 · " + esc(a.band), label: "Your score, before and after" }) + "<h2>By lane (before → after)</h2>" + laneBars(a, b) +
      '<table class="t"><tr><th>How ready you feel</th><td>' + (S.pre.conf || "—") + " of 5 → " + (S.post.conf || "—") + ' of 5</td></tr><tr><th>Guided practice</th><td>' + prac[0] + " of " + prac[1] + " checks right on the first try</td></tr><tr><th>Independent mastery</th><td>" + passed + " of " + nW + " Captain's Challenges passed</td></tr><tr><th>Completion</th><td>" + Object.values(S.weeks).filter((x) => x.done).length + " of " + nW + " episodes · " + Object.keys(S.days).length + " of " + C.days + " daily lessons</td></tr></table>" +
      "<h2>Your before and after</h2>" + visHtml("vis2") + (diff <= 0 ? say("LEXI", "\"Numbers don't tell the whole story. Look at what you built: your GPS, your 30-day project and your app. Let's pick one lane to keep practicing.\"") : say("LEXI", "\"Look how far your boat has come.\"")) + '<p class="note">Knowledge, confidence, practice, mastery and completion are shown separately. Individual question results are never shown.</p><p class="instr">See how you grew.</p>', main: { label: "See my final GPS", fn: () => { addYb("grad"); nx(); } } }; }
  if (i === 2) { const b = S.post.score || scoreOf(S.post.ans); return { title, env: "nav", kicker: "Final Financial GPS", html: keySvg() + '<h1>Your final Financial GPS</h1><table class="t"><tr><th>Lane</th><th>Readiness</th><th>Next action</th></tr>' + R.lanes.map((l) => "<tr><td>" + esc(l.name) + "</td><td>" + Math.round(b.lanes[l.id] / SC.perLane(l.id) * 100) + "%</td><td>" + esc({ money: "Keep a 50/30/20 plan", tax: "Keep a tax folder", systems: "Run a weekly money check", protection: "Review coverage and passwords", legacy: "Have one family money talk", ai: "Verify before you trust" }[l.id]) + "</td></tr>").join("") + '</table><p class="instr">This is your map forward.</p>', main: { label: "See my 90-day plan", fn: nx } }; }
  if (i === 3) { const opts9 = ["Save a set amount every payday", "Check my credit report", "Build a 1-month emergency cushion", "Organize my tax folder", "Update beneficiary forms (adults)", "Use my app every week", "Have one family money talk"];
    return { title, env: "bridge", kicker: "90-Day Action Plan", html: "<h1>Your 90-Day Action Plan</h1><p>Pick three actions: one for days 1–30, one for 31–60, one for 61–90.</p>" + chips(opts9, S.plan) + (S.plan.length ? '<table class="t">' + S.plan.slice(0, 3).map((p, j) => "<tr><th>Days " + (j * 30 + 1) + "–" + (j * 30 + 30) + "</th><td>" + esc(p) + "</td></tr>").join("") + "</table>" : "") + '<p class="instr">Tap three actions.</p>', main: { label: "See my Yearbook", disabled: S.plan.length < 3, fn: nx }, bind: (root) => root.querySelectorAll("[data-chip]").forEach((b) => b.onclick = () => { toggleIn(S.plan, b.dataset.chip, 3); save(); render(); }) }; }
  if (i === 4) { const y = SCREENS.yb(); y.title = title; y.main = { label: "Reveal the river map", gold: true, fn: nx }; return y; }
  if (i === 5) return { title, env: "gold", envOpts: { gold: true, boat: true }, kicker: "Graduation · The completed river map", html: "<h1>Your river map is complete</h1>" + '<div class="map">' + ["Pre-Game · Every River Has a Beginning"].concat(R.weeks.map((w) => w.ep + " · " + w.title)).concat(["Graduation · Ownership and Legacy — The End Is Only the Beginning"]).map((t, j) => '<div class="stop done"><span class="dot">✓</span><span><b>' + esc(t) + "</b></span></div>").join("") + "</div>" + quoteHtml("map") + '<p class="instr">Every stop is lit in gold.</p>', main: { label: "Roll the credits", fn: nx } };
  if (i === 6) return { title, env: "night", letterbox: true, dark: true, kicker: "Credits", html: '<div class="credits"><div class="roll"><h1>Real Life Readiness Academy</h1><p>Starring<br><b>' + esc(S.name || "You") + "</b> as the Captain</p><p>LEXI · AI Wingman</p><p>Design · the owl</p><p>Legacy · the key</p><p>Written by the co-authors of <i>Building Wealth and Legacy With AI</i><br><b>Adriane Mayes</b> and <b>Enyka Gaines</b></p><p>Filmed on location: the River</p><p>" + esc(R.quotes.leak.text) + "</p><p><b>" + esc(R.motto) + "</b></p></div></div>", main: { label: "See my certificate", gold: true, fn: nx } };
  if (i === 7) { const miss = certGaps(), earned = !miss.length, tester = !earned && S.unlockAll;
    if (!earned && !tester) return { title, env: "river", kicker: "Certificate", html: pic("lexi", "sm") + "<h1>Your certificate is almost yours</h1>" + say("LEXI", "\"You finished the river, and that counts. To earn the certificate, every Knowledge Check and Captain's Challenge needs " + C.masteryTarget + "% or better. Here's what to retake. Take as many tries as you need.\"") + '<table class="t"><tr><th>Retake</th><th>Best so far</th></tr>' + miss.map((m) => "<tr><td>" + esc(m.label) + "</td><td>" + esc(m.best) + "</td></tr>").join("") + '</table><p class="instr">Tap a retake below, or keep going to graduation.</p>',
      main: { label: "Keep going to graduation", fn: nx }, links: miss.filter((m) => m.r).slice(0, 8).map((m) => ({ label: "Retake: " + m.label, fn: () => go(m.r) })) };
    return { title, env: "river", kicker: "Certificate", html: '<div class="cert">' + (tester ? '<p><span class="stamp-tester">Tester preview · not earned</span></p>' : "") + '<p style="font-size:1.35rem;font-weight:900;letter-spacing:.04em;margin:0">BUILDING WEALTH AND LEGACY WITH AI</p><div class="goldline"></div><h1 style="margin-top:6px">Certificate of Completion</h1><p style="font-size:1.4rem;font-weight:800">' + esc(S.name || "First name") + "</p><p>" + esc(S.name || "First name") + " completed the Building Wealth and Legacy With AI Real Life Readiness Academy.</p><p><b>Signed: Adriane Mayes and Enyka Gaines, Co-Authors.</b></p><p><i>I Can. I Will. I Am Victorious.</i></p><p class=\"note\">" + today() + " · Tryout preview</p><p class=\"note\">This certificate recognizes completed learning activities. It is not an accredited credential and does not award academic credit. Schools decide credit under their own rules.</p></div><p class=\"instr\">Print it or keep going.</p>", main: { label: "Celebrate", gold: true, fn: nx }, links: [{ label: "Print my certificate", fn: () => window.print() }] }; }
  if (i === 8) { const g = (side) => S[side].chips.join(" · ") + (S[side].text ? (S[side].chips.length ? " · " : "") + "“" + S[side].text + "”" : "");
    const nDone = Object.values(S.weeks).filter((x) => x.done).length, nDays = Object.keys(S.days).length, earned = !certGaps().length;
    const before = '<span class="ba-tag">DAY ONE</span><div class="ba-row"><img src="' + R.art.lexi + '" alt=""><p>Money felt: <b>' + esc(g("before") || "unclear") + "</b></p></div>";
    const after = '<span class="ba-tag">GRADUATION DAY</span><div class="pic">' + IMG("lexi") + "</div><p><b>" + MO.cu(nDone) + " of " + R.weeks.length + "</b> episodes · <b>" + MO.cu(nDays) + " of " + C.days + "</b> daily lessons" + (g("after") ? "<br>You set out to: " + esc(g("after")) : "") + "</p>";
    return { title, env: "gold", envOpts: { gold: true }, kicker: "Graduation", html: "<h1>You did it, " + esc(S.name || "Captain") + "!</h1>" + MO.ba(before, after, "grad", { beforeLine: "Day one: money felt " + esc(g("before") || "unclear"), label: "Day one and graduation day" }) + quoteHtml("victorious") + (earned ? "" : '<p class="note">Your certificate is waiting on a few retakes. Find them on the certificate step any time.</p>') + "<p>Four bonuses are open on your Home screen: Who Inherits the River?, Create Your Own Stream, The Engine That Powers Your River and the FAFSA Bonus.</p><p class=\"motto\">" + esc(R.motto) + "</p>", main: { label: "Give feedback", fn: () => go({ v: "fb", ctx: "Graduation" }) }, links: [{ label: "Go to Home", fn: () => go({ v: "home" }) }].concat(earned ? [] : [{ label: "See what to retake", fn: () => go({ v: "fin", i: 7 }) }]) }; }
  return SCREENS.home({});
};

/* ---------- start ---------- */
/* B-04: content signatures. If a week's scene list changes, its index-keyed answers are cleared (never shown in the wrong scene). */
function sigOf(list) { const str = JSON.stringify(list.map((x) => [x.t, x.no || 0, x.id || "", (x.items || x.opts || x.steps || x.asks || x.lines || []).length])); let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
function clearPrefix(test) { ["notes", "prac", "mast", "kcheck", "base", "done", "calcs"].forEach((f) => Object.keys(S[f]).forEach((x) => { if (test(x)) delete S[f][x]; })); S.choices = S.choices.filter((c) => !(c.key && test(c.key))); }
function reconcile() {
  const fromV1 = !!S._fromV1; delete S._fromV1;
  R.weeks.forEach((w) => { const k = "w" + w.n, sig = sigOf(buildWeek(w.n)), had = S.sigs[k], re = new RegExp("^w" + w.n + "s[0-9]+$");
    if ((had && had !== sig) || (fromV1 && w.n >= 4)) { clearPrefix((x) => re.test(x)); delete S.kc2[w.n]; if (S.weeks[w.n]) { S.weeks[w.n].i = 0; SYNCED.push(w.n); } if (w.n === 8) S.build = null; }
    S.sigs[k] = sig; });
  R.bonuses.forEach((b) => { const k = "b:" + b.id, sig = sigOf(expandList(b.scenes)), had = S.sigs[k], re = new RegExp("^b" + b.id + "[0-9]+$");
    if (had && had !== sig) clearPrefix((x) => re.test(x));
    S.sigs[k] = sig; });
  if (SYNCED.length && !NOTICE) NOTICE = "synced";
  save();
}
try { reconcile(); } catch (e) { log.error("could not check saved progress against this version", e); }
/* River sound may only start after a tap or key press (browser rule). The sound button does it directly; this covers a saved "on" choice. */
const wake = () => { if (S.sound && !R.audio.isOn()) R.audio.start(); };
document.addEventListener("click", wake); document.addEventListener("keydown", wake);
if (R.bootJourney) R.bootJourney({ SCREENS, esc, go, save, render, state: () => S, temp: () => T, pic, say, today, scoreOf, toNum, weekOpen, weekWrite: wkW, enable: enableMain, nextChallenge });
if (S.route && !["intro", "home", "resume", "disc"].includes(S.route.v) && S.name) { S.resumeTo = S.route; S.route = { v: "resume" }; }
R._T = () => T; R._buildWeek = buildWeek; R._expandList = expandList; R._certGaps = certGaps; /* test hooks (read-only; see CODE_REVIEW M-13) */
let calcTarget = "";
function paintAnsCalc() {
  const d = document.getElementById("ansDisp"), err = document.getElementById("ansErr");
  if (d) d.textContent = T.cexp || "0";
  if (err) err.textContent = T.cerr || "";
}
function closeAnsCalc() {
  const sheet = document.getElementById("ans-calc");
  if (sheet) sheet.hidden = true;
  document.body.classList.remove("ans-on");
  calcTarget = "";
}
function ensureAnsCalc() {
  let sheet = document.getElementById("ans-calc");
  if (sheet) return sheet;
  sheet = document.createElement("div");
  sheet.id = "ans-calc";
  sheet.className = "ans-calc";
  sheet.hidden = true;
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-labelledby", "ansCalcTitle");
  const keys = [["7", "7"], ["8", "8"], ["9", "9"], ["÷", "Divide"], ["4", "4"], ["5", "5"], ["6", "6"], ["×", "Multiply"], ["1", "1"], ["2", "2"], ["3", "3"], ["−", "Subtract"], ["0", "0"], [".", "Decimal point"], ["bs", "Backspace"], ["+", "Add"]];
  sheet.innerHTML = '<div class="ans-bar"><h2 id="ansCalcTitle">Calculator</h2><button type="button" id="ansCalcClose">Close</button></div><p class="ans-help">Work out the number. Then tap Use this answer.</p><div class="ans-disp" id="ansDisp" aria-live="polite">0</div><p class="calc-err" id="ansErr"></p><div class="calcpad">' + keys.map(([k, lab]) => '<button type="button" data-ak="' + k + '" aria-label="' + lab + '">' + (k === "bs" ? "⌫" : k) + "</button>").join("") + '<button type="button" class="wide" data-ak="C" aria-label="Clear">Clear</button><button type="button" class="wide eq" data-ak="=" aria-label="Equals">=</button></div><button type="button" id="ansUse">Use this answer</button>';
  document.body.appendChild(sheet);
  sheet.querySelector("#ansCalcClose").onclick = closeAnsCalc;
  sheet.querySelector("#ansUse").onclick = () => {
    const shown = calcShown(calcEval(T.cexp || ""));
    if (shown.err || !shown.text) { T.cerr = shown.err || "Check the math."; paintAnsCalc(); return; }
    const input = document.getElementById(calcTarget);
    if (input) { input.value = shown.text; input.dispatchEvent(new Event("input", { bubbles: true })); }
    closeAnsCalc();
  };
  sheet.querySelectorAll("[data-ak]").forEach((b) => b.onclick = () => { pressCalcKey(b.dataset.ak); paintAnsCalc(); });
  return sheet;
}
function openAnsCalc(id) {
  calcTarget = id;
  T.cexp = "";
  T.cerr = "";
  const sheet = ensureAnsCalc();
  sheet.hidden = false;
  document.body.classList.add("ans-on");
  paintAnsCalc();
  const close = document.getElementById("ansCalcClose");
  if (close) close.focus();
}
function mountAnswerCalcs(root) {
  if (!root) return;
  root.querySelectorAll('input[inputmode="decimal"]').forEach((input) => {
    if (!input.id || input.closest("#ans-calc, .calc-sheet, .tool-sheet, .sheet")) return;
    if (input.nextElementSibling && input.nextElementSibling.classList.contains("calc-open")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "calc-open";
    btn.setAttribute("aria-label", "Calculator");
    btn.innerHTML = ICON_CALC + "<span>Calculator</span>";
    btn.onclick = () => openAnsCalc(input.id);
    input.insertAdjacentElement("afterend", btn);
  });
}
function closePart() {
  const back = document.getElementById("part-back"), pop = document.getElementById("part-pop");
  if (back) back.hidden = true;
  if (pop) pop.hidden = true;
  document.querySelectorAll(".phone-line.hot").forEach((el) => el.classList.remove("hot"));
}
function openPart(text, lineId) {
  if (!text) return;
  let back = document.getElementById("part-back"), pop = document.getElementById("part-pop");
  if (!pop) {
    back = document.createElement("button");
    back.id = "part-back"; back.type = "button"; back.className = "part-back";
    back.setAttribute("aria-label", "Close the definition");
    pop = document.createElement("div");
    pop.id = "part-pop"; pop.className = "part-pop"; pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-modal", "true"); pop.setAttribute("aria-labelledby", "part-label");
    pop.innerHTML = '<div class="part-bar"><b id="part-label">LEXI</b><button type="button" id="part-x" aria-label="Close">×</button></div><p id="part-text" aria-live="polite"></p><button type="button" id="part-ok">Got it</button>';
    document.body.appendChild(back); document.body.appendChild(pop);
    const shut = () => closePart();
    back.onclick = shut;
    pop.querySelector("#part-x").onclick = shut;
    pop.querySelector("#part-ok").onclick = shut;
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && pop && !pop.hidden) { e.preventDefault(); closePart(); } });
  }
  document.getElementById("part-text").textContent = text;
  back.hidden = false; pop.hidden = false;
  if (lineId) document.querySelectorAll('[data-line="' + lineId + '"]').forEach((el) => el.classList.add("hot"));
  const x = document.getElementById("part-x");
  if (x) x.focus();
}
R.openPart = openPart;
window.RLRA_render = () => render();
window.RLRA_applyState = (state) => { S = ST.normalize(state); save(); curKey = ""; render(); };
if (window.RLRA_ACCOUNT_PENDING && window.RLRA_ACCOUNT_PENDING !== true) window.RLRA_applyState(window.RLRA_ACCOUNT_PENDING);
render();
})();
