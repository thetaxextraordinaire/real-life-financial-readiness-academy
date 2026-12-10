// Targeted re-checks for the CODE_REVIEW findings fixed in v5.5.
import { chromium } from "playwright-core";
const BASE = process.env.BASE || "http://127.0.0.1:8795/index.html";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errs = []; page.on("pageerror", (e) => errs.push(e.message)); page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
const res = {};
const ev = (f, a) => page.evaluate(f, a);
const fresh = async (seed) => { await page.goto(BASE); await ev((s) => { localStorage.clear(); if (s) localStorage.setItem("rlra_tryout_v1", JSON.stringify(s)); }, seed || null); await page.goto(BASE); await page.waitForTimeout(150); };
const base = { discOK: "2026-12-01", name: "Maya", age: 13, preDone: true, introSeen: true, route: { v: "home" } };
// B-02 start over
await fresh({ ...base, v: 2 });
await ev(() => RLRA._go({ v: "settings" })); await page.click("#app [data-link='0']"); await page.waitForTimeout(300); await page.click("#app [data-link='0']"); await page.waitForTimeout(800);
res.B02 = await ev(() => { const s = RLRA._state(), f = RLRA.store.fresh(); return { missing: Object.keys(f).filter((k) => !(k in s) || (s[k] === undefined)), route: s.route.v }; });
// B-04 v1 migration
await fresh({ ...base, yb: { 0: "2026-11-01", 3: "2026-11-20", 10: "2026-11-21" }, weeks: { 1: { i: 3, done: true }, 4: { i: 12, done: false } }, notes: { w4s5: "old answer", w1s5: "keep" }, seen: { w1s1: 1, w1s2: 1, w4s1: 1 }, mast: { w4s20: { pass: true, total: 5 } } });
res.B04 = await ev(() => { const s = RLRA._state(); return { v: s.v, yb: s.yb, w4: s.weeks[4], notes: s.notes, mast: s.mast, done: s.done, notice: (document.querySelector(".notice") || {}).textContent }; });
// content-signature change
await fresh({ ...base, v: 2, sigs: { w2: "stale" }, weeks: { 1: { i: 0, done: true }, 2: { i: 9, done: false } }, notes: { w2s4: "x" } });
res.B04sig = await ev(() => { const s = RLRA._state(); return { w2: s.weeks[2], notes: s.notes, notice: (document.querySelector(".notice") || {}).textContent }; });
// B-08 (founder rule): below 80% can move on, retake offered, certificate lists retakes
await fresh({ ...base, v: 2, unlockAll: true });
const QN = await ev(() => [1,2,3,4,5,6,7,8].find((n) => RLRA._buildWeek(n).some((s) => s.t === "quiz"))); res.quizWeek = QN;
const qi = await ev((n) => RLRA._buildWeek(n).findIndex((s) => s.t === "quiz"), QN);
await ev(([n, i]) => RLRA._go({ v: "wk", n, i }), [QN, qi]); await page.click("#mainBtn"); await page.waitForTimeout(300);
const items = await ev(([n, i]) => RLRA._buildWeek(n)[i].items, [QN, qi]);
for (let k = 0; k < items.length; k++) { const it = items[k]; if (it.type === "num") await page.fill("#qk", String(it.ans + 1)); else await page.click('#app [data-opt="' + ((it.ans + 1) % it.opts.length) + '"]'); await page.click("#mainBtn"); await page.waitForTimeout(280); }
res.B08quiz = await ev(() => ({ txt: document.querySelector("#app .card").innerText.slice(0, 400), main: document.getElementById("mainBtn").textContent, enabled: !document.getElementById("mainBtn").disabled, links: [...document.querySelectorAll("#app [data-link]")].map((b) => b.textContent), revealsAnswer: /correct answer|answer:/i.test(document.querySelector("#app .card").innerText) }));
await page.screenshot({ path: "../screens/v55/probe_kc_not_yet.png" });
await ev(() => { const s = RLRA._state(); for (let n = 1; n <= 8; n++) s.weeks[n] = { i: 0, done: true }; s.post = { ans: {}, conf: 4, done: true, score: { total: 9, lanes: {}, band: "x" } }; s.unlockAll = false; RLRA._go({ v: "fin", i: 7 }); });
await page.waitForTimeout(300);
res.B08cert = await ev(() => ({ h1: document.querySelector("#app h1").textContent, rows: document.querySelectorAll("#app .t tr").length - 1, links: [...document.querySelectorAll("#app [data-link]")].map((b) => b.textContent).slice(0, 3), gaps: RLRA._certGaps().length }));
await page.screenshot({ path: "../screens/v55/probe_certificate_retakes.png" });
// tester mode stamp
await ev(() => { RLRA._state().unlockAll = true; RLRA._go({ v: "fin", i: 8 }); RLRA._go({ v: "fin", i: 7 }); });
res.B08tester = await ev(() => !!document.querySelector(".stamp-tester"));
// unlock toggle moved: settings has none, about has one
await ev(() => RLRA._go({ v: "settings" })); res.B08settings = await ev(() => !!document.querySelector('[data-tg="unlockAll"]'));
await ev(() => RLRA._go({ v: "about" })); res.B08about = await ev(() => !!document.querySelector("[data-tester]"));
// B-09 local date
res.B09 = await ev(() => { const d = new Date(); return RLRA.store.today() === d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); });
// B-14 labels everywhere (sweep every scene)
res.B14 = await ev(() => { const s = RLRA._state(); s.unlockAll = true; const bad = new Set();
  const chk = (tag) => document.querySelectorAll("#app input, #app textarea").forEach((el) => { const ok = el.getAttribute("aria-label") || (el.id && document.querySelector('#app label[for="' + el.id + '"]')) || el.closest("label"); if (!ok) bad.add(tag + " #" + el.id); });
  for (let n = 1; n <= 8; n++) RLRA._buildWeek(n).forEach((_, i) => { RLRA._go({ v: "wk", n, i }); chk("w" + n + "s" + i); const T = RLRA._T(); if (document.querySelector("#mainBtn") && /Start/.test(document.querySelector("#mainBtn").textContent)) { document.getElementById("mainBtn").click(); chk("w" + n + "s" + i + "+"); } });
  for (let d = 1; d <= 56; d++) for (let i = 0; i < 3; i++) { RLRA._go({ v: "day", d, i }); chk("day" + d); }
  for (const b of RLRA.bonuses) b.scenes.forEach((_, i) => { RLRA._go({ v: "bonus", id: b.id, i }); chk(b.id + i); });
  RLRA._go({ v: "qa", ph: "post", i: 3 }); chk("qa");
  return [...bad].slice(0, 20); });
// B-13 focus kept on option after a tap
await fresh({ ...base, v: 2 }); await ev(() => RLRA._go({ v: "help" })); await page.focus('#app [data-opt="1"]'); await page.keyboard.press("Enter"); await page.waitForTimeout(100);
res.B13 = await ev(() => document.activeElement.getAttribute("data-opt"));
// B-15 names
await fresh({ ...base, v: 2, name: "" }); await ev(() => RLRA._go({ v: "pg", i: 1 }));
const names = {}; for (const n of ["José", "Zoë", "李娜", "Nguyễn", "O'Neil", "Ana-María"]) { await page.fill("#nm", n); names[n] = await ev(() => RLRA._state().name); } res.B15 = names;
// B-16 double tap
await ev(() => RLRA._go({ v: "pg", i: 3 })); await page.dblclick("#mainBtn"); await page.waitForTimeout(300); res.B16 = await ev(() => RLRA._state().route);
// B-17 replay choice
const ci = await ev(() => RLRA._buildWeek(1).findIndex((s) => s.t === "choice"));
await ev(() => { RLRA._state().unlockAll = true; }); await ev((i) => RLRA._go({ v: "wk", n: 1, i }), ci);
await page.click('#app [data-opt="0"]'); await page.waitForTimeout(100); await page.click("#app [data-link='0']"); await page.waitForTimeout(300); await page.click('#app [data-opt="1"]'); await page.waitForTimeout(100);
res.B17 = await ev(() => RLRA._state().choices.length);
// B-06 growth report count
await ev(() => { const s = RLRA._state(); s.mast = { w1s20: { pass: true, total: 5 }, binherit5: { pass: true, total: 5 }, bstream3: { pass: true, total: 5 } }; s.pre = { ans: {}, conf: 2, done: true, score: { total: 4, lanes: { money: 1, tax: 1, systems: 1, protection: 1, legacy: 0, ai: 0 }, band: "Getting started" } }; s.post = { ans: {}, conf: 4, done: true, score: { total: 10, lanes: { money: 2, tax: 2, systems: 2, protection: 2, legacy: 1, ai: 1 }, band: "Strong" } }; RLRA._go({ v: "fin", i: 1 }); });
res.B06 = await ev(() => (document.querySelector("#app .card").innerText.match(/\d+ of \d+ Captain's Challenges passed/) || [""])[0]);
await page.waitForTimeout(2000); await page.screenshot({ path: "../screens/v55/probe_growth_mid_wipe.png" });
// B-19 tax + B-10 calcs + N-05 calc parser
res.B19 = await ev(() => [RLRA.labValues({ wages: 250000, interest: 0, withheld: 1000 }).tax, RLRA.labValues({ wages: 1000, interest: 0, withheld: 0 }).tax]);
res.money = await ev(() => [RLRA.money(-5), RLRA.money(NaN), RLRA.money(Infinity), RLRA.money(1234.5)]);
// B-01 power scene no NaN
await ev(() => RLRA._go({ v: "wk", n: 2, i: 2 })); res.B01 = await ev(() => /NaN/.test(document.getElementById("app").innerText));
// B-05 sound race: rapid toggles end in agreement
await ev(() => RLRA._go({ v: "home" })); for (let k = 0; k < 5; k++) { await page.click('[data-top="sound"]'); await page.waitForTimeout(60); }
await page.waitForTimeout(1600); res.B05 = await ev(() => ({ state: RLRA._state().sound, audio: RLRA.audio.state(), label: document.querySelector('[data-top="sound"]').getAttribute("aria-label") }));
// audio loudness (offline render of the same graph)
res.audio = await ev(async () => { const sr = 44100, oc = new OfflineAudioContext(2, sr * 12, sr), m = RLRA.audio.buildGraph(oc); m.gain.value = RLRA.audio.VOL; const buf = await oc.startRendering(); const d = buf.getChannelData(0);
  let sum = 0, peak = 0, hf = 0, prev = 0; for (let i = sr; i < d.length; i++) { sum += d[i] * d[i]; peak = Math.max(peak, Math.abs(d[i])); const diff = d[i] - prev; hf += diff * diff; prev = d[i]; }
  const n = d.length - sr, rms = Math.sqrt(sum / n); return { rmsDb: +(20 * Math.log10(rms)).toFixed(1), peak: +peak.toFixed(3), hfRatio: +(hf / sum).toFixed(4) }; });
res.errors = errs;
console.log(JSON.stringify(res, null, 1));
await browser.close();
