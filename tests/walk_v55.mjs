// v5.5 walk (tap guard aware: 265 ms after guarded taps; RM=1 for reduced motion).
// Headless walk-through of the whole journey at 390x844 using system Chrome.
import { chromium } from "playwright-core";
const BASE = process.env.BASE || "http://127.0.0.1:8000/index.html";
const AGE = +(process.env.AGE || 13);
const SHOTS = process.env.SHOTS === "1";
const out = { age: AGE, errors: [], screens: 0, issues: [], dropdowns: 0, hscroll: [], noBackHome: [], revealed: [], visited: {} };
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const RM = process.env.RM === "1"; out.reducedMotion = RM;
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: RM ? "reduce" : "no-preference" });
await page.addInitScript(() => { window.RLRA_GUEST = true; });
page.on("console", (m) => { if (m.type() === "error") out.errors.push(m.text()); });
page.on("pageerror", (e) => out.errors.push("pageerror: " + e.message));
await page.goto(BASE); await page.evaluate(() => localStorage.clear()); await page.goto(BASE);
if (process.env.SAVE === "1") {
  await page.evaluate(() => {
    const s = RLRA._state();
    s.v = 2; s.discOK = "2026-12-16"; s.introSeen = true; s.preDone = true; s.name = "Maya"; s.age = 13;
    s.weeks = {}; s.days = {}; s.practice = {}; s.riverfrontDone = false; s.route = { v: "home" }; s.hist = [];
    localStorage.setItem("rlra_tryout_v1", JSON.stringify(s));
  });
  await page.goto(BASE);
}
const OUT = process.env.OUT || "../screens/v55/";
const shot = async (name) => { if (SHOTS) { await page.waitForTimeout(1300); await page.waitForTimeout(700); await page.screenshot({ path: OUT + name + ".png" }); } };
const want = new Set((process.env.WANT || "").split(",").filter(Boolean));
async function check() {
  const r = await page.evaluate(() => {
    const st = RLRA._state(); const txt = document.body.innerText;
    return { route: JSON.stringify(st.route), sel: document.querySelectorAll("select").length, sw: document.documentElement.scrollWidth, back: !!document.querySelector('[data-top="back"]'), home: !!document.querySelector('[data-top="home"], [data-tab="home"]'), kicker: (document.querySelector("#app .kicker") || {}).textContent || "", txt: txt.slice(0, 4000) };
  });
  out.screens++; out.dropdowns += r.sel; if (r.sw > 391) out.hscroll.push(r.route + " " + r.sw); if (!r.back || !r.home) out.noBackHome.push(r.route);
  const rv = JSON.parse(r.route);
  if ((rv.v === "qa" || rv.v === "qreview" || rv.v === "res" || (rv.v === "fin" && rv.i === 1)) && /correct answer:|You got it\.|✔ Shown|Not yet\./.test(r.txt)) out.revealed.push(r.route);
  return { ...r, rv };
}
const ev = (f, a) => page.evaluate(f, a);
const clickMain = async () => { await page.evaluate(() => { const b = document.getElementById("mainBtn"); if (b) b.click(); }); await page.waitForTimeout(320); };
const clickLink = async (j) => { await page.locator("#app [data-link='" + j + "']").evaluate((el) => el.click()); await page.waitForTimeout(265); };
const mainEnabled = () => ev(() => { const b = document.getElementById("mainBtn"); return !!b && !b.disabled; });
const fill = async (sel, v) => { await page.fill(sel, String(v)); };
const clickOpt = async (j) => { await page.locator('[data-opt="' + j + '"]').first().evaluate((el) => el.click()); await page.waitForTimeout(30); };
let guard = 0, lastRoute = "", same = 0;
while (guard++ < 5000) {
  const c = await check(); const rv = c.rv; if (process.env.TRACE) console.error(c.route, c.kicker.slice(0,60)); out.visited[rv.v] = (out.visited[rv.v] || 0) + 1;
  const mark = c.route + " " + c.kicker;
  if (mark === lastRoute) { same++; if (same > 80) { out.issues.push("stuck at " + c.route + " :: " + c.kicker); break; } } else { same = 0; lastRoute = mark; }
  const key = rv.v + (rv.n ? rv.n : "") + (rv.i != null ? "_" + rv.i : "");
  if (want.has(key)) { await shot(key); want.delete(key); }
  if (rv.v === "disc") { await shot("v53_01_disclaimer"); await clickMain(); continue; }
  if (rv.v === "intro") {
    if (rv.i === 0 || rv.i == null) {
      const tr = page.locator("#vidText");
      if (await tr.count()) { await tr.click(); await page.waitForTimeout(280); }
      await clickMain(); continue;
    }
    if ((rv.i || 0) >= 5 && (rv.i || 0) <= 7 && !(await mainEnabled())) {
      const ans = await ev((i) => RLRA.frameworkQs[i - 5].ans, rv.i);
      await clickOpt(ans); await clickMain(); continue;
    }
    if ((rv.i || 0) >= 5 && (rv.i || 0) <= 7) { await clickMain(); continue; }
    if ((rv.i || 0) === 8 && !(await mainEnabled())) {
      for (const j of [0, 1, 2]) { await page.locator('[data-ord="' + j + '"]').click(); await page.waitForTimeout(40); }
      await clickMain(); continue;
    }
    await clickMain(); continue;
  }
  if (rv.v === "pg") {
    if (await page.$("#nm")) { await fill("#nm", "Maya"); }
    if (await page.$("[data-age]") && !(await mainEnabled())) { await page.click('[data-age="' + AGE + '"]'); continue; }
    if (await page.$("#bt") && !(await mainEnabled())) { await page.click("[data-chip]"); await fill("#bt", rv.i === 7 ? "I don't have a plan" : "Own my first home"); continue; }
    if ((await page.$("[data-chip]")) && !(await mainEnabled())) { await page.click("[data-chip]"); continue; }
    if (rv.i === 4 && !out.ov) {
      out.ov = 1;
      for (let n = 0; n < 8; n++) {
        const bad = await ev((n) => { const row = RLRA.overview[n]; const t = document.body.innerText; return !row || row.outcomes.some((o) => t.indexOf(o) < 0) || t.indexOf(row.title) < 0; }, n);
        if (bad) out.issues.push("pregame card " + (n + 1));
        await clickMain();
      }
      continue;
    }
    if (rv.i === 9) await shot("02_pregame_visualization");
    await clickMain(); continue;
  }
  if (rv.v === "qa") {
    const q = await ev((i) => RLRA.questions[i], rv.i);
    if (rv.i === 0 && rv.ph === "pre") await shot("03_assessment");
    if (!(await mainEnabled())) {
      if (q.type === "num") await fill("#qn", rv.ph === "pre" ? "1" : String(await ev((id) => RLRA.key[id], q.id)));
      else if (q.type === "one") await clickOpt(rv.ph === "pre" ? 0 : (await ev((id) => RLRA.key[id], q.id)));
      else if (q.type === "match") {
        const key = await ev((id) => RLRA.key[id], q.id);
        const left = rv.ph === "pre" ? Object.keys(key) : Object.keys(key);
        for (const id of left) {
          await page.locator('[data-ml="' + id + '"]').click(); await page.waitForTimeout(40);
          const right = rv.ph === "pre" ? q.right[Object.keys(key).indexOf(id)][0] : key[id];
          await page.locator('[data-mr="' + right + '"]').click(); await page.waitForTimeout(40);
        }
      }
      else if (q.type === "many") { const k = await ev((id) => RLRA.key[id], q.id); for (const j of (rv.ph === "pre" ? [0] : k)) await clickOpt(j); }
      else { const k = await ev((id) => RLRA.key[id], q.id); for (const j of (rv.ph === "pre" ? [0, 1, 2, 3] : k)) await clickOpt(j); }
    }
    await clickMain(); continue;
  }
  if (rv.v === "qconf") { await page.click('[data-c="' + (rv.ph === "pre" ? 2 : 4) + '"]'); await clickMain(); continue; }
  if (rv.v === "res") {
    if (rv.i === 0) await shot("04_results");
    if (rv.i === 2 && !(await mainEnabled())) { await clickOpt(0); continue; }
    if (rv.i === 4) { await fill("#lf", "180"); await clickMain(); await clickMain(); continue; }
    if (rv.i === 7) await shot("10_coming_next_pregame");
    if (rv.i === 8) { await clickLink(0); continue; } // skip feedback
    await clickMain(); continue;
  }
  if (rv.v === "docs") {
    if (out.w8docs === 1) { await page.click("[data-doc='w8']"); await page.waitForTimeout(200); out.w8docs = 2; await clickMain(); continue; }
    if (out.w7docs === 1) { await page.click("[data-doc='w7']"); await page.waitForTimeout(200); out.w7docs = 2; await clickMain(); continue; }
    if (out.w6docs === 1) { await page.click("[data-doc='w6']"); await page.waitForTimeout(200); out.w6docs = 2; await clickMain(); continue; }
    if (out.w5docs === 1) { await page.click("[data-doc='w5']"); await page.waitForTimeout(200); out.w5docs = 2; await clickMain(); continue; }
    if (out.w4docs === 1) { await page.click("[data-doc='w4']"); await page.waitForTimeout(200); out.w4docs = 2; await clickMain(); continue; }
    const b = await page.$("[data-doc]"); if (b) await b.click(); await page.waitForTimeout(200); await ev(() => RLRA._go({ v: "sim" })); continue;
  }
  if (rv.v === "sim") { await ev(() => RLRA._go({ v: "own" })); continue; }
  if (rv.v === "own") {
    const qs = await ev(() => RLRA.streams.challenge);
    for (const q of qs) await fill("#" + q.id, String(q.ans));
    await fill("#p1", "I would check the hours and ask payroll.");
    await fill("#p2", "I would verify the collector before I pay.");
    await fill("#p3", "Profit and cash are not the same.");
    await clickMain();
    await clickMain();
    continue;
  }
  if (rv.v === "learn") {
  for (let n = 0; n < 8; n++) {
    const bad = await ev((n) => { const row = RLRA.overview[n]; const t = document.body.innerText; return !row || row.outcomes.some((o) => t.indexOf(o) < 0) || t.indexOf(row.title) < 0; }, n);
    if (bad) out.issues.push("learn card " + (n + 1));
    await clickMain();
  }
  out.learn = 1;
  continue;
}
  if (rv.v === "journey") {
    const st = await ev(() => { const s = RLRA._state(); return { pre: s.preDone, w: Object.values(s.weeks).filter((x) => x.done).length, days: Object.keys(s.days).length }; });
    if (st.pre && st.w >= 1 && st.days < 56) {
      const open = await ev(() => { const b = [...document.querySelectorAll(".dots [data-go]")].map((x) => JSON.parse(x.dataset.go)).find((g) => !RLRA._state().days[g.d]); return b ? b.d : null; });
      if (open) { out.noDay = false; await ev((d) => RLRA._go({ v: "day", d, i: 0 }), open); continue; }
      out.noDay = true;
    }
    await ev(() => RLRA._go({ v: "home" })); continue;
  }
  if (rv.v === "home" || rv.v === "resume") {
    const st = await ev(() => { const s = RLRA._state(); return { pre: s.preDone, w: Object.values(s.weeks).filter((x) => x.done).length, days: Object.keys(s.days).length, post: s.post.done, bonus: Object.keys(s.bonus).length }; });
    if (out.dayWeek !== st.w) { out.dayWeek = st.w; out.noDay = false; }
    if (st.pre && st.w >= 1 && !out.learn) { await ev(() => RLRA._go({ v: "learn" })); continue; }
    if (false && st.pre && st.w >= 1 && st.days < 56 && !out.noDay) { await ev(() => RLRA._go({ v: "journey" })); continue; }
    if (st.post && st.bonus < 4) { const b = await ev(() => { const s = RLRA._state(); const x = RLRA.bonuses.find((b) => !s.bonus[b.id]); return x && x.id; }); if (b) { await ev((id) => RLRA._go({ v: "bonus", id, i: 0 }), b); continue; } }
    if (st.post && st.bonus >= 4) {
      if (SHOTS) { await page.evaluate(() => { const h = [...document.querySelectorAll("h2")].find((x) => x.textContent === "Bonuses"); if (h) h.scrollIntoView(); }); await page.waitForTimeout(400); await page.screenshot({ path: OUT + "v53_02_bonus_cards.png" }); }
      await ev(() => RLRA._go({ v: "rec", n: 0 }));
      for (let n = 0; n <= 9; n++) { const cr = await check(); out.visited.rec = (out.visited.rec || 0) + 1; if (n >= 1 && n <= 8) { for (const k of ["have", "where", "who"]) { const b = await page.$('[data-rk="' + k + '"]'); if (b) { await b.click(); await page.waitForTimeout(20); } } if (n === 4) await shot("v53_10_records"); } await clickMain(); }
      await ev(() => RLRA._go({ v: "about" })); await check(); out.visited.about = 1;
      break; }
    await clickMain(); continue;
  }
  if (rv.v === "practice") {
    const done = await ev(() => /Knowledge Check submitted/.test(document.body.innerText));
    if (done) { await clickMain(); continue; }
    const it = await ev(() => { const t = RLRA._T(); const n = RLRA._state().route.n; const pack = RLRA.practice[n]; const items = pack.practice.concat(pack.check); return items[t.pq || 0]; });
    const practice = await ev(() => (RLRA._T().pq || 0) < 5);
    if (it.type === "one" && (practice ? !(await ev(() => /Right\.|Not yet\./.test(document.body.innerText))) : !(await mainEnabled()))) await clickOpt(it.ans);
    if ((it.type === "fill" || it.type === "num") && !(await page.inputValue("#filln").catch(() => ""))) await fill("#filln", String(it.ans));
    if (it.type === "bank" && !(await mainEnabled())) await page.locator('[data-bank="' + it.ans + '"]').click();
    if (it.type === "match" && !(await mainEnabled())) {
      for (const pair of it.left) {
        await page.locator('[data-ml="' + pair[0] + '"]').click(); await page.waitForTimeout(40);
        await page.locator('[data-mr="' + it.ans[pair[0]] + '"]').click(); await page.waitForTimeout(40);
      }
    }
    await clickMain();
    if (practice && (await ev(() => /Right\./.test(document.body.innerText)))) await clickMain();
    continue;
  }
  if (rv.v === "day") { await ev(() => RLRA._go({ v: "home" })); continue; }
  if (false && rv.v === "day") {
    if (rv.i === 0) { const L = await ev((d) => RLRA.daily.lessons[d - 1], rv.d); if (L.tap) await page.locator('.paycheck [data-ps="' + L.tap.line + '"]').first().click({ force: true }); if (L.check) { await clickOpt(L.check.ans); if (rv.d === 13) await shot("26_day13_protect_credit"); } }
    if (rv.i === 1) { await fill("#dt", "Pretend answer for day " + rv.d); if (await page.$("#dp")) await fill("#dp", "Project line"); }
    if (rv.i === 2) { for (let j = 0; j < 3; j++) await fill("#lg" + j, "Reflection " + (j + 1)); if (rv.d === 9) await shot("14_captains_log"); }
    await clickMain(); continue;
  }
  if (rv.v === "wk" && rv.i === 0 && !out["out" + rv.n]) {
    const miss = await ev((n) => { const w = RLRA.weeks[n - 1]; const t = document.body.innerText; return (w.outcomes || []).filter((o) => t.indexOf(o) < 0); }, rv.n);
    if (miss.length) out.issues.push("episode " + rv.n + " intro missing outcomes");
    out["out" + rv.n] = 1;
  }
  if (rv.v === "wk" || rv.v === "bonus") {
    const need = await page.$("#mainBtn[data-need]");
    if (need && !(await mainEnabled())) {
      const line = await need.getAttribute("data-need");
      const tap = page.locator('[data-line="' + line + '"]').first();
      if (await tap.count()) { await tap.click({ force: true }); await page.waitForTimeout(265); continue; }
    }
    const sc = await ev((rv) => { const T = RLRA._T(); const s = rv.v === "wk" ? RLRA._buildWeek(rv.n)[rv.i] : RLRA._expandList(RLRA.bonuses.find((b) => b.id === rv.id).scenes)[rv.i]; return { s, T: JSON.parse(JSON.stringify(T)) }; }, rv);
    const s = sc.s, T = sc.T;
    if (!s) { await clickMain(); continue; }
    if (s.t === "trailer" && rv.n === 3 && !out.tools) { out.tools = 1; await ev(() => RLRA._go({ v: "docs" })); continue; }
    if (s.t === "trailer" && rv.n === 4 && !out.w4docs) { out.w4docs = 1; await ev(() => RLRA._go({ v: "docs" })); continue; }
    if (s.t === "trailer" && rv.n === 5 && !out.w5docs) { out.w5docs = 1; await ev(() => RLRA._go({ v: "docs" })); continue; }
    if (s.t === "trailer" && rv.n === 6 && !out.w6docs) { out.w6docs = 1; await ev(() => RLRA._go({ v: "docs" })); continue; }
    if (s.t === "trailer" && rv.n === 7 && !out.w7docs) { out.w7docs = 1; await ev(() => RLRA._go({ v: "docs" })); continue; }
    if (s.t === "trailer" && rv.n === 8 && !out.w8docs) { out.w8docs = 1; await ev(() => RLRA._go({ v: "docs" })); continue; }
    if (s.t === "grm" || s.t === "cur" || s.t === "stm" || s.t === "dep" || s.t === "lev" || s.t === "brg" || s.t === "dam" || s.t === "arc" || s.t === "mastery") {
      const act = await ev((p) => {
        const lib = p.n === 8 ? RLRA.architect : p.n === 7 ? RLRA.dam : p.n === 6 ? RLRA.bridge : p.n === 5 ? RLRA.levee : p.n === 4 ? RLRA.depth : p.n === 3 ? RLRA.streams : p.n === 2 ? RLRA.current : RLRA.grand;
        return lib.walk(p.t === "mastery" ? "mastery" : p.id, RLRA._T());
      }, { n: rv.n, t: s.t, id: s.id });
      if (act && act.sel) { await page.locator(act.sel).first().evaluate((el) => el.click()); await page.waitForTimeout(265); continue; }
      if (act && act.fill) { await page.fill(act.fill, act.value); await page.waitForTimeout(120); continue; }
      await clickMain(); continue;
    }
    const tag = rv.v + (rv.n || rv.id) + "_" + s.t;
    if (rv.v === "wk") {
      if (s.t === "titlecard" && rv.n === 1) await shot("05_week_title_card");
      if (s.t === "titlecard" && rv.n === 4) await shot("v53_03_week4_title");
      if (s.t === "opening" && rv.n === 3) await shot("06_river_scene_in_week");
      if (s.t === "power" && rv.n === 2) await shot("28_week2_river_world");
      if (s.t === "stage" && rv.n === 2) await shot("29_week2_life_stage_age" + AGE);
      if (s.t === "finale" && rv.n === 2) { await shot("09_cliffhanger"); if (SHOTS) await page.screenshot({ path: OUT + "30_week2_playbook_gps.png", fullPage: true }); }
      if (s.t === "trailer" && rv.n === 2) await shot("11_coming_next_trailer");
      if (s.t === "recap" && rv.n === 4) await shot("12_previously_on");
    }
    if (rv.v === "bonus" && s.t === "btitle" && rv.id === "business") await shot("v53_06_bonus02_title");
    if (rv.v === "bonus" && s.t === "share") { if (rv.id === "estate") await shot("v53_07_bonus_share"); await clickMain(); continue; }
    if (rv.v === "bonus" && s.t === "calc" && s.id === "bizsim") await shot("v53_08_first1000");
    if (rv.v === "bonus" && s.t === "calc" && s.id === "aivalue") await shot("v53_09_ai_value");
    if (s.t === "fb") { if (rv.n === 1) { await page.click('[data-r="like"][data-n="5"]'); await page.click('[data-r="easy"][data-n="4"]'); await page.click('[data-r="useful"][data-n="5"]'); await fill("#fbt", "Loved the river!"); await clickMain(); await shot("13_feedback"); await clickMain(); continue; } await clickLink(0); continue; }
    if (s.t === "find") { if (T.pick !== s.line) await page.locator('.paycheck [data-ps="' + s.line + '"]').first().click({ force: true }); await clickMain(); continue; }
    if (s.t === "leak" || s.t === "aavd") { if (!(await mainEnabled())) { await clickOpt(s.opts.findIndex((o) => !o.ok)); const okj = s.opts.findIndex((o) => o.ok); await clickOpt(okj); } await clickMain(); continue; }
    if (s.t === "choice") { if (T.pick == null) { await clickOpt(0); if (rv.n === 1 && s.id === "w1a") await shot("08_choice_consequence"); await clickLink(0); await clickOpt(1); } await clickMain(); continue; }
    if (s.t === "stage") { if (!(await mainEnabled())) await clickOpt(1); if (rv.n === 5) await shot("15_life_stage_age" + AGE); await clickMain(); continue; }
    if (s.t === "rules") { if (!(await mainEnabled())) { const n = s.key === "plan" ? 3 : (s.min || 1); for (let j = 0; j < n; j++) { const chips = await page.$$("[data-chip]"); await chips[j].click(); await page.waitForTimeout(20); } } await clickMain(); continue; }
    if (s.t === "order" || s.t === "wheel") { for (let j = 0; j < (s.steps || []).length; j++) await clickOpt(j); await clickMain(); continue; }
    if (s.t === "reflect") { await fill("#rf", "Pretend reflection"); await clickMain(); continue; }
    if (s.t === "lexi") { await fill("#lx0", "Pretend answer"); await clickMain(); continue; }
    if (s.t === "baseline") { const k = T.k || 0; if (k < s.items.length) { const it = s.items[k]; if (it.type === "num") await fill("#bn", "1000"); else await clickOpt(0); } await clickMain(); continue; }
    if (s.t === "quiz") { const k = T.k == null ? -1 : T.k; if (k === -1 || k >= s.items.length) { if (k === -1 && rv.n === 2) await shot("25_week2_knowledge_check"); await clickMain(); continue; } const it = s.items[k]; if (it.type === "num") await fill("#qk", String(it.ans)); else await clickOpt(it.ans); await clickMain(); continue; }
    if (s.t === "kc") { const k = T.k || 0; if (k >= s.items.length) { await clickMain(); continue; } const it = s.items[k]; if (it.type === "num") await fill("#kn", String(it.ans)); else if (it.type === "tap") await page.locator('.paycheck [data-ps="' + it.ans + '"]').first().click({ force: true }); else await clickOpt(it.ans); await clickMain(); await clickMain(); continue; }
    if (s.t === "challenge") { const k = T.k == null ? -1 : T.k; if (k === -1 || k >= s.items.length) { if (k >= s.items.length && rv.n === 2) await shot("27_week2_challenge_rubric"); await clickMain(); continue; } const it = s.items[k]; if (it.type === "num") await fill("#cn", String(it.ans)); else if (it.type === "tap") await page.locator('.paycheck [data-ps="' + it.ans + '"]').first().click({ force: true }); else await clickOpt(it.ans); await clickMain(); continue; }
    if (s.t === "credit") { const k = T.sec || 0; if (rv.n === 2 && k === 4) await shot("07_week2_credit_report"); if (k < 6) { const sec = await ev((k) => RLRA.creditReport.sections[k], k); await clickOpt(sec.opts.findIndex((o) => o.ok)); } await clickMain(); continue; }
    if (s.t === "f1040") { const st = T.st || 0; const steps = await ev(() => RLRA.lab1040.steps); if (st >= steps.length) { if (T.pid !== "legacy" && !T.didLegacy) { await shot("16_week7_1040_complete"); await clickLink(0); continue; } await clickMain(); continue; }
      if (await page.$("#lv")) { if (st === 3 && !T.pid) { await fill("#lv", "1"); await clickMain(); await shot("17_week7_1040_help"); } const v = await ev(([pid, key]) => RLRA.labValues(RLRA.lab1040.profiles[pid])[key], [T.pid || "design", steps[st].key]); await fill("#lv", String(v)); await clickMain(); if (st === 10 && !T.pid) await shot("18_week7_1040_tax_line"); }
      await clickMain(); continue; }
    if (s.t === "builder") { const B = await ev(() => RLRA._state().build); const k = B ? B.step : 0;
      if (k === 0) { await page.click("[data-chip]"); await clickMain(); continue; }
      if (k === 1) { const nc = (await page.$$("[data-chip]")).length; for (let j = 0; j < nc; j++) { await (await page.$$("[data-chip]"))[j].click(); await page.waitForTimeout(20); } await fill("#an", "Twenty Tracker"); await clickMain(); continue; }
      if (k === 2) { for (const v of ["20", "25"]) { await fill("#amt", v); await clickLink(0); } await clickMain(); continue; }
      if (k === 3) { for (const t of ["normal", "edge", "invalid"]) await page.click('[data-test="' + t + '"]'); await shot("19_week8_builder_tests"); await clickMain(); continue; }
      await clickMain(); continue; }
    if (s.t === "calc" && rv.n === 2 && s.id === "payoff") await shot("20_calculator_payoff");
    await clickMain(); continue;
  }
  if (rv.v === "fin") {
    if (rv.i === 1) await shot("21_growth_report");
    if (rv.i === 3 && !(await mainEnabled())) { const chips = await page.$$("[data-chip]"); for (let j = 0; j < 3; j++) { await (await page.$$("[data-chip]"))[j].click(); } continue; }
    if (rv.i === 5) { await page.waitForTimeout(1200); await shot("22_finale_river_map"); }
    if (rv.i === 7) await shot("23_certificate");
    if (rv.i === 0) await shot("v53_04_graduation_start");
    if (rv.i === 7) await shot("v53_05_certificate");
    if (rv.i === 8) { await shot("24_graduation"); await clickLink(0); continue; }
    await clickMain(); continue;
  }
  if (rv.v === "qreview") { await clickMain(); continue; }
  if (rv.v === "fivef") {
    if ((rv.i || 0) < 5 && !(await mainEnabled())) { const chip = page.locator("[data-chip]").first(); if (await chip.count()) await chip.click(); await page.waitForTimeout(40); continue; }
    await clickMain(); continue;
  }
  if (rv.v === "lesson") {
    const card = await ev((rv) => { const L = RLRA.lessons[rv.n]; if (!L) return null; if (!rv.started) return { k: "open" }; return L.cards[rv.i] || { k: "done" }; }, rv);
    if (!card || card.k === "open" || card.k === "done" || card.k === "teach" || card.k === "activity") { await clickMain(); continue; }
    if (card.k === "try") {
      if (!(await mainEnabled())) await clickOpt(card.ans);
      else {
        const label = await ev(() => (document.getElementById("mainBtn") || {}).textContent || "");
        if (label === "Check") await clickMain();
        else await clickMain();
      }
      if ((await ev(() => (document.getElementById("mainBtn") || {}).textContent || "")) === "Continue") await clickMain();
      continue;
    }
    if (card.k === "bookcalc") {
      if (!(await mainEnabled())) { const step = page.locator("[data-step][data-dir='1']").first(); if (await step.count()) await step.click(); else await page.locator("[data-range]").first().dispatchEvent("input"); await page.waitForTimeout(40); }
      await clickMain(); continue;
    }
    if (card.k === "sim") {
      if (!(await mainEnabled())) { await page.locator("[data-wsim][data-step='1']").first().click(); await page.waitForTimeout(40); }
      await clickMain(); continue;
    }
    if (card.k === "calc") {
      if (!(await page.inputValue("#cn").catch(() => ""))) await fill("#cn", String(card.ans));
      await clickMain();
      if ((await ev(() => (document.getElementById("mainBtn") || {}).textContent || "")) === "Continue") await clickMain();
      continue;
    }
    if (card.k === "doc" || card.k === "paper") {
      const line = await ev(() => { const b = [...document.querySelectorAll("[data-line]")].find((el) => !el.classList.contains("seen")); return b ? b.getAttribute("data-line") : null; });
      if (line) {
        await page.evaluate(() => { const x = document.getElementById("part-x"); if (x && !document.getElementById("part-pop").hidden) x.click(); });
        await page.waitForTimeout(280);
        await page.locator('[data-line="' + line + '"]').first().evaluate((el) => el.click());
        await page.waitForTimeout(280);
        await page.evaluate(() => { const x = document.getElementById("part-x"); if (x && document.getElementById("part-pop") && !document.getElementById("part-pop").hidden) x.click(); });
        await page.waitForTimeout(280);
        continue;
      }
      await clickMain(); continue;
    }
    if (card.k === "papers") {
      const left = await ev(() => { const b = [...document.querySelectorAll("[data-paper]")].find((el) => el.getAttribute("aria-pressed") !== "true"); return b ? b.getAttribute("data-paper") : null; });
      if (left) { await page.locator('[data-paper="' + left + '"]').evaluate((el) => el.click()); await page.waitForTimeout(280); await page.locator('[data-know="We need to ask"]').evaluate((el) => el.click()); await page.waitForTimeout(280); continue; }
      await clickMain(); continue;
    }
    if (card.k === "plans") {
      if (!(await mainEnabled())) { await page.locator('[data-plan="' + card.ans + '"]').click(); await page.waitForTimeout(40); }
      await clickMain();
      if ((await ev(() => (document.getElementById("mainBtn") || {}).textContent || "")) === "Continue") await clickMain();
      continue;
    }
    if (card.k === "sort") {
      const need = await ev(() => { const b = document.querySelector("[data-sort]"); return !!b; });
      if (need) {
        const ans = await ev((rv) => { const c = RLRA.lessons[rv.n].cards[rv.i]; const t = RLRA._T(); const left = c.items.find((it) => !(t.sort && t.sort[it[0]])); return left ? left[1] : null; }, rv);
        if (ans) { await page.locator('[data-sort="' + ans + '"]').click(); await page.waitForTimeout(280); continue; }
      }
      await clickMain(); continue;
    }
    if (card.k === "match") {
      const ready = await mainEnabled();
      if (!ready) {
        for (const pair of card.left) {
          await page.locator('[data-ml="' + pair[0] + '"]').click(); await page.waitForTimeout(40);
          await page.locator('[data-mr="' + card.ans[pair[0]] + '"]').click(); await page.waitForTimeout(40);
        }
      }
      await clickMain(); continue;
    }
    if (card.k === "stubread" || card.k === "bookstub") { await clickMain(); continue; }
    if (card.k === "bookquiz") {
      const submitted = await ev(() => /Sample stub questions submitted/.test(document.body.innerText));
      if (submitted) { await clickMain(); continue; }
      const it = await ev(() => { const t = RLRA._T(); const k = t.bq || 0; return RLRA.lessons[1].cards.find((c) => c.k === "bookquiz").items[k]; });
      if (it.type === "one" && !(await mainEnabled())) await clickOpt(it.ans);
      if (it.type === "fill" && !(await mainEnabled())) await fill("#filln", String(it.ans));
      if (it.type === "match" && !(await mainEnabled())) {
        for (const pair of it.left) {
          await page.locator('[data-ml="' + pair[0] + '"]').click(); await page.waitForTimeout(40);
          await page.locator('[data-mr="' + it.ans[pair[0]] + '"]').click(); await page.waitForTimeout(40);
        }
      }
      await clickMain(); continue;
    }
    if (card.k === "stubquiz") {
      const submitted = await ev(() => /Pay stub check submitted/.test(document.body.innerText));
      if (submitted) { await clickMain(); continue; }
      const it = await ev(() => { const t = RLRA._T(); const k = t.sq || 0; const n = RLRA._state().route.n; return RLRA.lessons[n].cards.find((c) => c.k === "stubquiz").items[k]; });
      if (it.type === "one" && !(await mainEnabled())) await clickOpt(it.ans);
      if (it.type === "match" && !(await mainEnabled())) {
        for (const pair of it.left) {
          await page.locator('[data-ml="' + pair[0] + '"]').click(); await page.waitForTimeout(40);
          await page.locator('[data-mr="' + it.ans[pair[0]] + '"]').click(); await page.waitForTimeout(40);
        }
      }
      await clickMain(); continue;
    }
    if (card.k === "check") {
      const submitted = await ev(() => /Check submitted/.test(document.body.innerText));
      if (submitted) { await clickMain(); continue; }
      const it = await ev(() => { const t = RLRA._T(); const k = t.ck || 0; const n = RLRA._state().route.n; return RLRA.lessons[n].cards.find((c) => c.k === "check").items[k]; });
      if (it.type === "one" && !(await mainEnabled())) await clickOpt(it.ans);
      if (it.type === "num" && !(await mainEnabled())) await fill("#ckn", String(it.ans));
      if (it.type === "match" && !(await mainEnabled())) {
        for (const pair of it.left) {
          await page.locator('[data-ml="' + pair[0] + '"]').click(); await page.waitForTimeout(40);
          await page.locator('[data-mr="' + it.ans[pair[0]] + '"]').click(); await page.waitForTimeout(40);
        }
      }
      await clickMain(); continue;
    }
    await clickMain(); continue;
  }
  await clickMain();
}
const fin = await ev(() => { const s = RLRA._state(); return { pre: s.pre.score, post: s.post.score, weeks: Object.values(s.weeks).filter((x) => x.done).length, days: Object.keys(s.days).length, bonus: Object.keys(s.bonus).length, yb: Object.keys(s.yb).length, fb: s.feedback.length, mast: Object.values(s.mast).filter((m) => m.pass).length }; });
out.final = fin;
const learnerPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
await learnerPage.addInitScript(() => {
  localStorage.setItem("rlra_auth_session", JSON.stringify({ access_token: "test-token", refresh_token: "r", expires_at: Date.now() + 3600 * 1000 }));
  localStorage.setItem("rlra_tryout_v1", JSON.stringify({ v: 2, discOK: "2026-12-16", introSeen: true, name: "", age: null, route: { v: "home" }, pre: { ans: {} }, post: { ans: {} }, weeks: {}, days: {}, bonus: {}, mast: {}, yb: {}, notes: {}, feedback: [] }));
  const json = (body, status) => new Response(JSON.stringify(body), { status: status || 200, headers: { "Content-Type": "application/json" } });
  window.fetch = async (url, opts) => {
    const u = String(url);
    const method = (opts && opts.method) || "GET";
    const body = opts && opts.body ? JSON.parse(opts.body) : null;
    if (u.indexOf("/auth/v1/user") >= 0) return json({ id: "user-1", email: "parent@example.com" });
    if (u.indexOf("/households") >= 0 && method === "GET") return json([{ id: "house-1", purchaser_user_id: "user-1" }]);
    if (u.indexOf("learner_profiles") >= 0 && method === "GET") return json([]);
    if (u.indexOf("learner_profiles") >= 0 && method === "POST") return json([{ id: "learner-13", first_name: body.first_name, age_band: body.age_band, consent_at: body.consent_at }]);
    if (u.indexOf("/consents") >= 0) return json([{ id: "consent-1" }]);
    if (u.indexOf("/profiles") >= 0 && method === "PATCH") {
      if (body && Object.prototype.hasOwnProperty.call(body, "is_parent")) return json({ message: "permission denied for column is_parent" }, 403);
      return json({ message: "profile bookkeeping denied" }, 403);
    }
    if (u.indexOf("/enrollments") >= 0) return json([{ status: "active" }]);
    if (u.indexOf("/api/account") >= 0) return json({ ok: true, unlocked: true });
    if (u.indexOf("learner_progress") >= 0) return json([]);
    return json([]);
  };
});
await learnerPage.goto("http://127.0.0.1:8000/index.html", { waitUntil: "domcontentloaded" });
await learnerPage.waitForSelector("[data-who]", { timeout: 8000 });
await learnerPage.click('[data-who="me"]');
await learnerPage.waitForTimeout(280);
await learnerPage.click("#mainBtn");
await learnerPage.waitForTimeout(280);
const ages = await learnerPage.$$eval("[data-age]", (els) => els.map((el) => el.getAttribute("data-age")));
const selects = await learnerPage.locator("select").count();
await learnerPage.click('[data-age="13"]');
await learnerPage.waitForTimeout(200);
const parentVisible = await learnerPage.locator("#okparent").count();
const grid = await learnerPage.evaluate(() => ({ hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, short: Math.min(...[...document.querySelectorAll("[data-age]")].map((el) => el.getBoundingClientRect().height)) }));
await learnerPage.click('[data-age="18"]');
await learnerPage.waitForTimeout(150);
const parentHidden = await learnerPage.locator("#okparent").count();
await learnerPage.click('[data-age="13"]');
await learnerPage.waitForTimeout(150);
await learnerPage.fill("#ln", "Adriane");
await learnerPage.click("#okparent");
await learnerPage.waitForTimeout(280);
await learnerPage.click("#mainBtn");
await learnerPage.waitForTimeout(800);
const learner = await learnerPage.evaluate(() => {
  const s = RLRA._state();
  const gate = document.body.innerText;
  return { route: s.route && s.route.v, name: s.name, age: s.age, error: gate.indexOf("could not save") >= 0, home: gate.indexOf("Week 1") >= 0 || document.querySelector("[data-go]") !== null, hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, selects: document.querySelectorAll("select").length };
});
out.learnerSave = { ages, selects, parentVisible, parentHidden, grid, learner };
console.log(JSON.stringify(out, null, 1).slice(0, 8000));
await browser.close();
