/* Phone checks for readable documents, no lesson prices, no Vercel toolbar, and a one-card overview. */
import { chromium } from "playwright-core";
import { readFileSync } from "fs";
const issues = [];
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
if (/src=["'][^"']*vercel\.live/i.test(html)) issues.push("index.html still loads vercel.live");
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
await page.addInitScript(() => { window.RLRA_GUEST = true; });
await page.goto("http://127.0.0.1:8000/index.html", { waitUntil: "domcontentloaded" });
await page.evaluate(() => {
  const s = RLRA._state();
  s.discOK = "2026-12-16"; s.introSeen = true; s.preDone = true; s.name = "Maya"; s.age = 13;
  RLRA.store.save(s);
});
await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(300);
function tiny(sel) {
  return page.evaluate((sel) => {
    const nodes = [...document.querySelectorAll(sel)].filter((el) => el.offsetParent && !el.closest(".pay-full"));
    const small = [];
    nodes.forEach((el) => {
      const size = parseFloat(getComputedStyle(el).fontSize);
      const text = (el.innerText || "").trim();
      if (text && size < 14) small.push(size + " " + text.slice(0, 40));
    });
    return { hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, small: small.slice(0, 8) };
  }, sel);
}
await page.evaluate(() => RLRA._go({ v: "stub" }));
await page.waitForTimeout(200);
const stub = await tiny(".phone-read, .phone-read *");
if (stub.hscroll) issues.push("stub page scrolls sideways");
if (stub.small.length) issues.push("stub text under 14px: " + stub.small.join(" | "));
await page.evaluate(() => RLRA._go({ v: "w4" }));
await page.waitForTimeout(200);
const w4 = await tiny(".w4, .w4 *");
if (w4.hscroll) issues.push("w4 page scrolls sideways");
if (w4.small.length) issues.push("w4 text under 14px: " + w4.small.join(" | "));
await page.evaluate(() => RLRA._go({ v: "docs" }));
await page.waitForTimeout(200);
for (const id of ["w1", "w2", "w3", "w4", "w5", "w6", "w7", "w8"]) {
  await page.evaluate((id) => { const b = document.querySelector('[data-doc="' + id + '"]'); if (b) b.click(); }, id);
  await page.waitForTimeout(40);
  const doc = await tiny(".phone-doc, .phone-doc *");
  if (doc.hscroll) issues.push("docs " + id + " scrolls sideways");
  if (doc.small.length) issues.push("docs " + id + " under 14px: " + doc.small.join(" | "));
}
await page.evaluate(() => RLRA._go({ v: "bonus", id: "estate", i: 0 }));
await page.waitForTimeout(200);
const price = await page.evaluate(() => /\$46|\$146|\$496|if bought alone/.test(document.body.innerText));
if (price) issues.push("bonus title card still shows a purchase price");
const toolbar = await page.evaluate(() => !!document.querySelector('script[src*="vercel.live"], iframe[src*="vercel.live"], [data-vercel-toolbar]'));
if (toolbar) issues.push("vercel toolbar element is in the page");
await page.evaluate(() => {
  const s = document.createElement("script");
  s.src = "https://vercel.live/_next-live/feedback/feedback.js";
  document.body.appendChild(s);
  const host = document.createElement("div");
  host.id = "vercel-live-feedback";
  document.body.appendChild(host);
});
await page.waitForTimeout(50);
const stripped = await page.evaluate(() => ({
  script: !!document.querySelector('script[src*="vercel.live"]'),
  host: !!document.getElementById("vercel-live-feedback")
}));
if (stripped.script || stripped.host) issues.push("toolbar guard left a vercel.live element in the page");
await page.setViewportSize({ width: 375, height: 667 });
await page.evaluate(() => RLRA._go({ v: "learn" }));
await page.waitForTimeout(200);
for (let n = 0; n < 8; n++) {
  const fit = await page.evaluate(() => ({ sh: document.documentElement.scrollHeight, ch: document.documentElement.clientHeight, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  if (fit.sh > fit.ch + 2) issues.push("learn card scrolls vertically " + fit.sh + ">" + fit.ch);
  if (fit.sw > fit.cw + 1) issues.push("learn card scrolls sideways");
  if (n < 7) await page.evaluate(() => document.getElementById("mainBtn").click());
}
await page.evaluate(() => RLRA._go({ v: "pg", i: 4 }));
await page.waitForTimeout(150);
const pre = await page.evaluate(() => ({ sh: document.documentElement.scrollHeight, ch: document.documentElement.clientHeight }));
if (pre.sh > pre.ch + 2) issues.push("pregame overview scrolls " + pre.sh + ">" + pre.ch);
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => RLRA._go({ v: "res", i: 4 }));
await page.waitForTimeout(200);
const leak = await page.evaluate(() => {
  const open = document.querySelector(".calc-open");
  if (open) open.click();
  const sheet = document.getElementById("ans-calc");
  const keys = ["1", "5", "×", "1", "2", "="];
  keys.forEach((k) => { const b = [...sheet.querySelectorAll("[data-ak]")].find((el) => el.getAttribute("data-ak") === k); if (b) b.click(); });
  const before = document.getElementById("ansDisp").textContent;
  document.getElementById("ansUse").click();
  const input = document.getElementById("lf");
  const box = sheet.getBoundingClientRect();
  return { before, value: input && input.value, open: !sheet.hidden, wide: box.width > document.documentElement.clientWidth + 1, hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1 };
});
if (leak.before !== "180") issues.push("calculator showed " + leak.before + " for 15 × 12");
if (leak.value !== "180") issues.push("Use this answer filled " + leak.value);
if (leak.open) issues.push("calculator stayed open after Use this answer");
if (leak.wide || leak.hscroll) issues.push("calculator wider than the phone");
const pay = await page.evaluate(() => {
  const list = RLRA._buildWeek(1);
  const i = list.findIndex((s) => s.t === "grm" && s.id === "c03");
  RLRA._go({ v: "wk", n: 1, i: i });
  const y = window.scrollY;
  const btn = document.querySelector("[data-line='date']");
  if (btn) btn.click();
  const pop = document.getElementById("part-pop");
  const r = pop ? pop.getBoundingClientRect() : { top: 0, bottom: 0, left: 0, right: 0 };
  const x = document.getElementById("part-x");
  const ok = document.getElementById("part-ok");
  const text = document.getElementById("part-text");
  return {
    i, text: pop ? pop.innerText : "",
    hidden: !pop || pop.hidden,
    top: r.top, bottom: r.bottom, left: r.left, right: r.right,
    vh: window.innerHeight, vw: window.innerWidth,
    scrolled: Math.abs(window.scrollY - y) > 1,
    count: /1 of 10 parts opened/.test(document.body.innerText),
    hot: !!document.querySelector("[data-line='date'].hot"),
    fs: text ? parseFloat(getComputedStyle(text).fontSize) : 0,
    xh: x ? x.getBoundingClientRect().height : 0,
    okh: ok ? ok.getBoundingClientRect().height : 0,
    focus: document.activeElement && document.activeElement.id,
    nextOff: !!(document.getElementById("mainBtn") && document.getElementById("mainBtn").disabled)
  };
});
if (pay.i < 0) issues.push("Show Me the Money chapter missing");
if (pay.hidden) issues.push("Pay date popover did not open");
if (!/pay date/i.test(pay.text)) issues.push("Pay date definition missing");
if (pay.top < 0 || pay.bottom > pay.vh + 1 || pay.left < 0 || pay.right > pay.vw + 1) issues.push("Pay date popover outside the viewport");
if (pay.scrolled) issues.push("Pay date tap scrolled the page");
if (!pay.count) issues.push("parts counter did not reach 1 of 10");
if (!pay.hot) issues.push("Pay date row was not highlighted");
if (pay.fs < 14) issues.push("definition text under 14px");
if (pay.xh < 44 || pay.okh < 44) issues.push("close or Got it under 44px");
if (pay.focus !== "part-x") issues.push("focus did not move into the popover");
if (!pay.nextOff) issues.push("Next unlocked after one part");
await page.emulateMedia({ reducedMotion: "reduce" });
const motion = await page.evaluate(() => getComputedStyle(document.getElementById("part-pop")).animationName);
if (motion !== "none") issues.push("popover still animates when motion is reduced");
await page.keyboard.press("Escape");
const closed = await page.evaluate(() => {
  const pop = document.getElementById("part-pop");
  const still = /1 of 10 parts opened/.test(document.body.innerText);
  return { hidden: !pop || pop.hidden, still };
});
if (!closed.hidden) issues.push("Escape left the popover open");
if (!closed.still) issues.push("Escape cleared the parts counter");
await page.evaluate(() => { const b = document.querySelector("[data-line='period']"); if (b) b.click(); });
await page.evaluate(() => { const back = document.getElementById("part-back"); if (back) back.click(); });
const away = await page.evaluate(() => {
  const pop = document.getElementById("part-pop");
  return { hidden: !pop || pop.hidden, count: /2 of 10 parts opened/.test(document.body.innerText) };
});
if (!away.hidden) issues.push("tap outside left the popover open");
if (!away.count) issues.push("second part did not count");
await page.setViewportSize({ width: 390, height: 844 });
const river = await page.evaluate(() => {
  const list = RLRA._buildWeek(1);
  const i = list.findIndex((s) => s.t === "grm" && s.id === "c01");
  RLRA._go({ v: "wk", n: 1, i: i });
  const text = document.body.innerText;
  const para = [...document.querySelectorAll("p")].find((el) => (el.innerText || "").indexOf("grew up traveling Grand River") >= 0);
  const box = para ? para.getBoundingClientRect() : null;
  return {
    i,
    byline: text.indexOf("Adriane Mayes and Enyka Gaines") >= 0,
    body: text.indexOf("Adriane Mayes and Enyka Gaines grew up traveling Grand River in Detroit, Michigan often.") >= 0,
    old: text.indexOf("I grew up right here") >= 0,
    one: text.indexOf("Direct your paycheck before your paycheck disappears.") >= 0,
    next: text.indexOf("Tap Next.") >= 0,
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    paraWide: !!(para && para.scrollWidth > para.clientWidth + 1),
    paraRight: box ? box.right : 0,
    vw: window.innerWidth
  };
});
if (river.i < 0) issues.push("Where the River Begins chapter missing");
if (!river.byline || !river.body) issues.push("new Grand River opening did not render");
if (river.old) issues.push("old Grand River and Avon paragraph still on screen");
if (!river.one || !river.next) issues.push("week line or Tap Next missing");
if (river.hscroll || river.paraWide || river.paraRight > river.vw + 1) issues.push("Where the River Begins overflows at 390px");
const pause = await page.evaluate(() => {
  const list = RLRA._buildWeek(1);
  const i = list.findIndex((s) => s.t === "power");
  RLRA._go({ v: "wk", n: 1, i: i });
  const text = document.body.innerText;
  const box = document.querySelector(".shift");
  const r = box ? box.getBoundingClientRect() : { right: 0 };
  return {
    i,
    river: text.indexOf("The river: Grand River, Detroit, Michigan.") >= 0,
    extra: text.indexOf("People travel these streets") >= 0,
    belief: text.indexOf("One belief:") >= 0,
    lanes: text.indexOf("Lanes:") >= 0,
    picture: text.indexOf("Picture your After.") >= 0,
    lets: text.indexOf("Let's go") >= 0,
    table: !!document.querySelector("table"),
    shift: !!box,
    replay: !!document.querySelector("[data-replay]"),
    sr: !!document.querySelector(".shift .sr"),
    replayH: document.querySelector("[data-replay]") ? document.querySelector("[data-replay]").getBoundingClientRect().height : 0,
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    right: r.right,
    vw: window.innerWidth,
    sh: document.documentElement.scrollHeight,
    ch: document.documentElement.clientHeight
  };
});
if (!pause.river || pause.extra) issues.push("Episode 001 river line is wrong");
if (!pause.belief || !pause.lanes || !pause.picture || !pause.lets) issues.push("Pause screen lost a kept line");
if (pause.table) issues.push("Episode 001 Pause still has a table");
if (!pause.shift || !pause.sr) issues.push("stick-figure shift missing");
const reduceOn = await page.evaluate(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("rm"));
if (reduceOn) {
  const still = await page.evaluate(() => {
    const el = document.querySelector(".shift-still");
    if (!el) return { on: false };
    const s = getComputedStyle(el);
    return { on: s.display !== "none", cols: el.children.length };
  });
  if (!still.on || still.cols < 2) issues.push("reduced motion did not show before and after side by side");
} else if (pause.replayH < 44) issues.push("Replay button under 44px");
if (pause.hscroll || pause.right > pause.vw + 1) issues.push("Pause screen scrolls sideways");
if (pause.sh > pause.ch + 8) issues.push("Pause screen scrolls vertically " + pause.sh + ">" + pause.ch);
await page.setViewportSize({ width: 375, height: 812 });
const pause375 = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
if (pause375) issues.push("Pause screen scrolls sideways at 375");
await page.setViewportSize({ width: 390, height: 844 });
const teach = await page.evaluate(() => {
  const list = RLRA._buildWeek(1);
  const i = list.findIndex((s) => s.t === "grm" && s.id === "c01");
  RLRA._go({ v: "wk", n: 1, i: i });
  document.getElementById("mainBtn").click();
  const flip = document.querySelector("[data-flip]");
  if (flip) flip.click();
  const text = document.body.innerText;
  const btn = document.querySelector(".kind-back");
  return {
    title: text.indexOf("Monday") >= 0 && text.indexOf("Design bags groceries") >= 0,
    def: /employment/i.test(text),
    ex: text.indexOf("How you can tell") >= 0 && text.indexOf("pay stub") >= 0,
    count: text.indexOf("1 of 4") >= 0,
    back: !!(btn && btn.getBoundingClientRect().height >= 44),
    next: !!(document.getElementById("mainBtn") && document.getElementById("mainBtn").getBoundingClientRect().height >= 44),
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    sh: document.documentElement.scrollHeight,
    ch: document.documentElement.clientHeight
  };
});
if (!teach.title || !teach.def || !teach.ex || !teach.count) issues.push("Employment teach card missing copy");
if (!teach.back || !teach.next) issues.push("teach Back or Next under 44px");
if (teach.hscroll) issues.push("teach card scrolls sideways");
if (teach.sh > teach.ch + 8) issues.push("teach card scrolls vertically " + teach.sh + ">" + teach.ch);
let sorted = false;
for (let n = 0; n < 6; n++) {
  await page.evaluate(() => { const b = document.getElementById("mainBtn"); if (b) b.click(); });
  await page.waitForTimeout(270);
  sorted = await page.evaluate(() => document.body.innerText.indexOf("A grocery-store job pays you.") >= 0);
  if (sorted) break;
}
if (!sorted) issues.push("Ready to sort did not open the grocery question");
await page.waitForTimeout(280);
const c02 = await page.evaluate(() => {
  const list = RLRA._buildWeek(1);
  const i = list.findIndex((s) => s.t === "grm" && s.id === "c02");
  RLRA._go({ v: "wk", n: 1, i: i });
  const line = document.querySelector("[data-line='i9-s1']");
  if (line) line.click();
  const next = document.querySelector("[data-pstep='1']");
  const nextH = next ? next.getBoundingClientRect().height : 0;
  if (next) next.click();
  const pop = document.getElementById("part-pop");
  const r = pop ? pop.getBoundingClientRect() : { top: 0, bottom: 0 };
  const hot = document.querySelector(".phone-line.hot");
  const text = document.body.innerText;
  return {
    i,
    first: document.querySelector("h1") && document.querySelector("h1").textContent,
    form: text.indexOf("Form I-9") >= 0 && text.indexOf("NEVER ENTER A REAL SSN") >= 0,
    sample: text.indexOf("XXX-XX-0000") >= 0,
    pop: pop && !pop.hidden && /citizenship or immigration status/i.test(pop.innerText),
    hot: hot && hot.getAttribute("data-line") === "i9-attest",
    inView: r.top >= 0 && r.bottom <= window.innerHeight + 1,
    count: /[123] of 6 parts opened/.test(text),
    nextH,
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    chapters: RLRA.storyChapters
  };
});
if (c02.first !== "Form I-9") issues.push("Chapter 02 did not open on Form I-9");
if (!c02.form || !c02.sample) issues.push("Chapter 02 I-9 form missing");
if (!c02.pop || !c02.inView) issues.push("I-9 definition popover not fully on screen");
if (!c02.hot) issues.push("Next part did not highlight the attestation");
if (c02.nextH < 44) issues.push("Next part button under 44px");
if (!c02.count) issues.push("I-9 parts counter did not move");
if (c02.hscroll) issues.push("I-9 form scrolls sideways");
if (!c02.chapters || c02.chapters < 100) issues.push("story chapters " + c02.chapters);
await page.waitForTimeout(280);
const tools = await page.evaluate(() => {
  RLRA._go({ v: "home" });
  const cards = [...document.querySelectorAll(".toolgrid .toolcard")];
  const clip = cards.filter((el) => el.scrollWidth > el.clientWidth + 1 || [...el.querySelectorAll("b,span")].some((n) => n.scrollWidth > n.clientWidth + 1));
  const labels = cards.map((el) => (el.innerText || "").replace(/\s+/g, " ").trim());
  const hscroll = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
  const first = cards[0];
  const h = first ? first.getBoundingClientRect().height : 0;
  if (first) first.click();
  const intro = document.body.innerText;
  const onDocs = !!document.querySelector("[data-doc]");
  return { n: cards.length, labels, clip: clip.length, hscroll, intro: intro.indexOf("Open documents") >= 0 && intro.indexOf("practice papers") >= 0, onDocs, h };
});
if (tools.n !== 4) issues.push("home toolkit cards " + tools.n);
if (tools.clip) issues.push("toolkit card text is clipped");
if (tools.hscroll) issues.push("home toolkit scrolls sideways");
if (tools.h < 44) issues.push("toolkit card under 44px");
if (!tools.intro || tools.onDocs) issues.push("toolkit opened the tool before the intro");
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => {
  const s = RLRA._state();
  s.introSeen = false; s.preDone = false; s.pre = { ans: {}, conf: null, done: false }; s.route = { v: "intro", i: 0 };
  RLRA.store.save(s);
});
await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(300);
const intro = await page.evaluate(() => {
  const textBtn = document.getElementById("vidText");
  if (textBtn) textBtn.click();
  const words = (RLRA.introScript || []).map((r) => r.p).join(" ").trim().split(/\s+/).length;
  return {
    play: !!document.getElementById("vidPlay"),
    transcript: /Welcome to the River/.test(document.body.innerText) && /Call to Action/.test(document.body.innerText),
    words,
    caption: parseFloat(getComputedStyle(document.getElementById("introCap") || document.body).fontSize),
    selects: document.querySelectorAll("select").length,
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  };
});
if (!intro.play || !intro.transcript) issues.push("intro player or transcript missing");
if (intro.words < 400 || intro.words > 520) issues.push("transcript words " + intro.words);
if (intro.caption < 14) issues.push("caption under 14px");
if (intro.selects) issues.push("select on intro");
if (intro.hscroll) issues.push("intro scrolls sideways");
await page.evaluate(() => RLRA._go({ v: "qa", ph: "pre", i: 1 }));
await page.waitForTimeout(200);
const calcQ = await page.evaluate(() => {
  const open = document.querySelector(".calc-open");
  if (open) open.click();
  const sheet = document.getElementById("ans-calc");
  ["6", "×", "1", "1", "="].forEach((k) => { const b = [...sheet.querySelectorAll("[data-ak]")].find((el) => el.getAttribute("data-ak") === k); if (b) b.click(); });
  document.getElementById("ansUse").click();
  const txt = document.body.innerText;
  return { value: (document.getElementById("qn") || {}).value, revealed: /You got it|correct answer|Not yet/.test(txt), selects: document.querySelectorAll("select").length };
});
if (calcQ.value !== "66") issues.push("pre calculator filled " + calcQ.value);
if (calcQ.revealed) issues.push("pre-assessment revealed an answer");
if (calcQ.selects) issues.push("select on pre-assessment");
await page.evaluate(() => {
  const s = RLRA._state();
  s.pre = { ans: {}, conf: 3, done: true, score: RLRA.score.scoreOf({}) };
  s.route = { v: "fivef", when: "day1", i: 0 };
  RLRA.store.save(s);
});
await page.reload({ waitUntil: "domcontentloaded" });
await page.evaluate(() => RLRA._go({ v: "fivef", when: "day1", i: 0 }));
await page.waitForTimeout(200);
await page.locator("[data-chip]").first().click();
await page.waitForTimeout(280);
const savedF = await page.evaluate(() => !!(RLRA._state().fivef && RLRA._state().fivef.day1.family && RLRA._state().fivef.day1.family.chips.length));
if (!savedF) issues.push("5-F family chip did not save");
await page.evaluate(() => { const s = RLRA._state(); s.preDone = true; s.unlockAll = true; RLRA.store.save(s); const i = RLRA.lessons[1].cards.findIndex((c) => c.k === "doc" && c.title === "Practice pay stub"); RLRA._go({ v: "lesson", n: 1, i, started: 1 }); });
await page.waitForTimeout(250);
const stubLesson = await page.evaluate(() => ({ stub: /Gross pay/.test(document.body.innerText), zoom: /See the full form/.test(document.body.innerText), hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, small: [...document.querySelectorAll(".phone-line")].some((el) => parseFloat(getComputedStyle(el).fontSize) < 14) }));
if (!stubLesson.stub || !stubLesson.zoom) issues.push("week 1 pay stub lesson missing");
if (stubLesson.hscroll || stubLesson.small) issues.push("week 1 pay stub not phone readable");
await page.evaluate(() => {
  const i = RLRA.lessons[1].cards.findIndex((c) => c.k === "stubread");
  RLRA._go({ v: "lesson", n: 1, i, started: 1 });
});
await page.waitForTimeout(250);
const hardStub = await page.evaluate(() => {
  const text = document.body.innerText;
  const nodes = [...document.querySelectorAll(".hard-stub, .hard-stub *")].filter((el) => el.offsetParent);
  const small = nodes.filter((el) => (el.innerText || "").trim() && parseFloat(getComputedStyle(el).fontSize) < 14).map((el) => parseFloat(getComputedStyle(el).fontSize) + " " + (el.innerText || "").trim().slice(0, 40));
  const taps = [...document.querySelectorAll(".phone-zoom, #mainBtn")].filter((el) => el.getBoundingClientRect().height < 44).map((el) => el.textContent);
  return {
    employer: /Grand River Health & Fitness/.test(text),
    legacy: /Legacy/.test(text),
    scenario: /6 overtime hours/.test(text) && /no hints/.test(text),
    nums: ["$960.00", "$144.00", "$1,104.00", "$110.40", "$68.45", "$16.01", "$32.22", "$227.08", "$876.92", "$6,624.00", "$1,362.48", "$5,261.52"].every((n) => text.indexOf(n) >= 0),
    state: /Michigan State Tax|4\.25%/.test(text),
    zoom: /See the full form/.test(text),
    hint: /Gross pay is hours|lands in|hits your bank|before anything comes out/i.test(text),
    hot: !!document.querySelector(".hot, .is-on, .ps-badge"),
    selects: document.querySelectorAll("select").length,
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    small: small.slice(0, 6),
    taps
  };
});
if (!hardStub.employer || !hardStub.legacy || !hardStub.scenario || !hardStub.nums || !hardStub.zoom) issues.push("comprehensive pay stub missing lines or scenario");
if (hardStub.state) issues.push("comprehensive pay stub still shows a state tax");
if (hardStub.hint || hardStub.hot) issues.push("comprehensive pay stub revealed a hint");
if (hardStub.selects || hardStub.hscroll || hardStub.small.length || hardStub.taps.length) issues.push("comprehensive pay stub not phone readable");
await page.locator("[data-zoom]").click();
await page.waitForTimeout(200);
const hardZoom = await page.evaluate(() => ({ open: /Hide the full form/.test(document.body.innerText) && !!document.querySelector(".hard-stub.big"), hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, small: [...document.querySelectorAll(".hard-stub.big, .hard-stub.big *")].some((el) => (el.innerText || "").trim() && parseFloat(getComputedStyle(el).fontSize) < 14) }));
if (!hardZoom.open || hardZoom.hscroll || hardZoom.small) issues.push("comprehensive pay stub zoom failed");
await page.evaluate(() => {
  const i = RLRA.lessons[1].cards.findIndex((c) => c.k === "stubquiz");
  RLRA._go({ v: "lesson", n: 1, i, started: 1 });
});
await page.waitForTimeout(250);
await page.locator("[data-opt]").first().click();
await page.waitForTimeout(200);
const quizHidden = await page.evaluate(() => {
  const text = document.body.innerText;
  return {
    q: /Net Pay/.test(text) && /bank account/.test(text),
    revealed: /Pay stub check submitted|Correct\.|Not yet\.|You got/.test(text),
    quiet: /Answers stay hidden until you submit/.test(text),
    selects: document.querySelectorAll("select").length,
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    small: [...document.querySelectorAll(".opt, h1, .hard-stub, .hard-stub *")].some((el) => el.offsetParent && (el.innerText || "").trim() && parseFloat(getComputedStyle(el).fontSize) < 14)
  };
});
if (!quizHidden.q || quizHidden.revealed || !quizHidden.quiet) issues.push("pay stub check revealed an answer before submit");
if (quizHidden.selects || quizHidden.hscroll || quizHidden.small) issues.push("pay stub check not phone readable");
for (let step = 0; step < 4; step++) {
  const item = await page.evaluate(() => {
    const t = RLRA._T();
    const card = RLRA.lessons[1].cards.find((c) => c.k === "stubquiz");
    return card.items[t.sq || 0];
  });
  if (item.type === "one") await page.locator('[data-opt="' + item.ans + '"]').click();
  if (item.type === "match") {
    for (const pair of item.left) {
      await page.locator('[data-ml="' + pair[0] + '"]').click();
      await page.waitForTimeout(40);
      await page.locator('[data-mr="' + item.ans[pair[0]] + '"]').click();
      await page.waitForTimeout(40);
    }
  }
  await page.waitForTimeout(80);
  await page.locator("#mainBtn").click();
  await page.waitForTimeout(280);
}
const quizDone = await page.evaluate(() => ({ done: /Pay stub check submitted/.test(document.body.innerText) && /You got 4 of 4/.test(document.body.innerText), why: /Net Pay is \$876\.92/.test(document.body.innerText), state: /Michigan|4\.25%/.test(document.body.innerText), hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1 }));
if (!quizDone.done || !quizDone.why || quizDone.state) issues.push("pay stub check did not score or explain after submit");
if (quizDone.hscroll) issues.push("pay stub check results scroll sideways");
const simCards = await page.evaluate(() => [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
  const i = RLRA.lessons[n].cards.findIndex((c) => c.k === "sim");
  const calc = RLRA.lessons[n].cards.findIndex((c) => c.k === "bookcalc");
  RLRA._go({ v: "lesson", n, i, started: 1 });
  const btn = document.querySelector("[data-wsim][data-step='1']");
  if (btn) btn.click();
  const kinds = RLRA.lessons[n].cards.map((c) => c.k);
  const doc = kinds.findIndex((k) => k === "doc" || k === "paper" || k === "stubread");
  return { n, i, calc, simBeforeCalc: doc >= 0 && i > doc && calc > i, title: (document.querySelector("h1") || {}).textContent || "", out: (document.getElementById("simOut") || {}).innerText || "", enabled: !!(document.getElementById("mainBtn") && !document.getElementById("mainBtn").disabled), selects: document.querySelectorAll("select").length, hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, small: [...document.querySelectorAll(".stepper, .stepper * , #simOut")].some((el) => (el.innerText || "").trim() && parseFloat(getComputedStyle(el).fontSize) < 14) };
}));
simCards.forEach((row) => {
  if (row.i < 0 || !row.simBeforeCalc) issues.push("week " + row.n + " document, simulation, and calculator are not in one path");
  if (!row.title || !row.out || !row.enabled) issues.push("week " + row.n + " simulation did not run");
  if (row.selects || row.hscroll || row.small) issues.push("week " + row.n + " simulation not phone readable");
});
await page.evaluate(() => {
  const s = RLRA._state();
  s.preDone = true; s.unlockAll = false; s.weeks = { 1: { i: 9, done: true }, 2: { i: 9, done: true }, 3: { i: 9, done: true } }; s.days = {};
  RLRA.store.save(s);
  RLRA._go({ v: "home" });
});
await page.waitForTimeout(250);
const savedFlow = await page.evaluate(() => ({ text: document.body.innerText, next: (document.querySelector(".softcard p") || {}).textContent || "", week2: RLRA._state().weeks }));
if (!/Week 1 Practice/.test(savedFlow.next) || /Continue Week 4/.test(savedFlow.next)) issues.push("saved progress skipped the unfinished practice check: " + savedFlow.next);
if (/mini challenge|\/56|0 of 7/i.test(savedFlow.text)) issues.push("home still shows mini challenges");
await page.locator("#mainBtn").click();
await page.waitForTimeout(280);
const launched = await page.evaluate(() => ({ route: RLRA._state().route, text: document.body.innerText }));
if (!launched.route || launched.route.v !== "practice" || launched.route.n !== 1) issues.push("next move did not open Week 1 Practice & Knowledge Check");
if (!/Practice/.test(launched.text)) issues.push("practice header missing");
await page.evaluate(() => {
  const s = RLRA._state();
  s.weeks = { 1: { i: 12, done: true } }; s.days = {}; s.unlockAll = false; s.preDone = true;
  RLRA.store.save(s);
  RLRA._go({ v: "lesson", n: 1, i: RLRA.lessons[1].cards.length, started: 1 });
});
await page.waitForTimeout(200);
await page.locator("#mainBtn").click();
await page.waitForTimeout(280);
const afterWeek = await page.evaluate(() => ({ route: RLRA._state().route, text: document.body.innerText, week2: !!(RLRA._state().weeks[2]) }));
if (!afterWeek.route || afterWeek.route.v !== "practice" || afterWeek.route.n !== 1) issues.push("finishing Week 1 did not open the Practice & Knowledge Check");
if (/Continue Week 2/.test(afterWeek.text)) issues.push("Week 2 opened before Week 1 practice check");
await page.evaluate(() => { const s = RLRA._state(); s.unlockAll = true; RLRA.store.save(s); });
await page.evaluate(() => { const i = RLRA.lessons[3].cards.findIndex((c) => c.title === "Part B · Jordan Carter"); RLRA._go({ v: "lesson", n: 3, i, started: 1 }); });
await page.waitForTimeout(250);
const credit = await page.evaluate(() => ({ jordan: /Jordan Carter/.test(document.body.innerText), pretend: /PRETEND/.test(document.body.innerText), bands: /Excellent 740/.test(document.body.innerText), hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1 }));
if (!credit.jordan || !credit.pretend || !credit.bands) issues.push("week 3 credit report missing");
if (credit.hscroll) issues.push("credit report scrolls sideways");
await page.evaluate(() => RLRA._go({ v: "home" }));
await page.waitForTimeout(200);
const nav = await page.evaluate(() => ({ home: !!document.querySelector('[data-tab="home"]'), back: !!document.querySelector('[data-top="back"]'), errors: 0 }));
if (!nav.home || !nav.back) issues.push("home or back missing");
await page.evaluate(() => RLRA._go({ v: "intro", i: 0 }));
await page.waitForTimeout(400);
const vid = await page.evaluate(() => {
  const v = document.getElementById("introVid");
  const track = v && v.querySelector("track");
  const box = v ? v.getBoundingClientRect() : { height: 0, width: 0 };
  return {
    src: v ? v.getAttribute("src") : "",
    cross: v ? v.getAttribute("crossorigin") : "",
    plays: v ? v.hasAttribute("playsinline") : false,
    controls: v ? v.hasAttribute("controls") : false,
    track: track ? track.getAttribute("src") : "",
    kind: track ? track.getAttribute("kind") : "",
    tall: box.height <= 380 && box.width <= 390,
    soon: /coming soon/i.test(document.body.innerText),
    transcript: !!document.getElementById("vidText"),
    hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  };
});
if (!/Vertical-1080x1920/.test(vid.src)) issues.push("intro video src " + vid.src);
if (vid.cross !== "anonymous" || !vid.plays || !vid.controls) issues.push("intro video missing playback attributes");
if (!/Captions\.vtt/.test(vid.track) || vid.kind !== "captions") issues.push("caption track missing");
if (!vid.tall || vid.hscroll) issues.push("intro video overflows the phone");
if (vid.soon || !vid.transcript) issues.push("intro still shows a placeholder or lost the transcript");
const calcOut = await page.evaluate(() => {
  const B = RLRA.bookCalc;
  const budget = B.budget(B.defaults.budget);
  const tax = B.tax(B.defaults.tax);
  const credit = B.credit(B.defaults.credit);
  const heirs = B.heirs(B.defaults.heirs);
  const life = B.life(B.defaults.life);
  const time = B.time(B.defaults.time);
  const profit = B.profit(B.defaults.profit);
  const goal = B.goal(B.defaults.goal);
  const ids = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
    const i = RLRA.lessons[n].cards.findIndex((c) => c.k === "bookcalc");
    RLRA._go({ v: "lesson", n, i, started: 1 });
    const locked = !!(document.getElementById("mainBtn") && document.getElementById("mainBtn").disabled);
    const step = document.querySelector("[data-step][data-dir='1']");
    if (step) step.click();
    const open = !!(document.getElementById("mainBtn") && !document.getElementById("mainBtn").disabled);
    return { n, locked, open, title: document.querySelector("h1") && document.querySelector("h1").textContent, out: (document.getElementById("bookOut") || {}).innerText || "", selects: document.querySelectorAll("select").length, hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1 };
  });
  const range = document.querySelector('[data-range="monthly"]');
  if (range) { range.value = "200"; range.dispatchEvent(new Event("input", { bubbles: true })); }
  const after = (document.getElementById("bookOut") || {}).innerText || "";
  return { budget, tax, credit, heirs, life, time, profit, goal, ids, after };
});
if (calcOut.budget.needs !== 600 || calcOut.budget.wants !== 360 || calcOut.budget.save !== 240) issues.push("budget calculator mismatch");
if (calcOut.tax.gross !== 600 || calcOut.tax.net == null) issues.push("tax calculator mismatch");
if (Math.round(calcOut.credit.util) !== 24) issues.push("credit calculator mismatch");
if (!calcOut.heirs.ok || calcOut.heirs.rows[0].dollars !== 20000) issues.push("beneficiary calculator mismatch");
if (calcOut.life.target !== 460000) issues.push("life calculator mismatch");
if (calcOut.time.week !== 100 / 60) issues.push("time calculator mismatch");
if (calcOut.profit.revenue !== 500 || calcOut.profit.net !== 350) issues.push("profit calculator mismatch");
if (calcOut.goal.months !== 9) issues.push("goal calculator mismatch");
calcOut.ids.forEach((row) => {
  if (!row.title || !row.out || !row.locked || !row.open) issues.push("week " + row.n + " calculator was not a required hands-on step");
  if (row.n === 2 && /Michigan|4\.25%/.test(row.out)) issues.push("week 2 calculator still shows state tax");
  if (row.selects || row.hscroll) issues.push("week " + row.n + " calculator overflow or dropdown");
});
if (!/Months to goal\s*5/.test(calcOut.after.replace(/\n/g, " "))) issues.push("goal calculator did not change after the monthly amount changed: " + calcOut.after);
const proto = await page.evaluate(() => /prototype|tech tool/i.test(document.body.innerText));
if (proto) issues.push("prototype copy is still on screen");
const map = await page.evaluate(() => {
  const want = RLRA.overview.map((row) => row.short + "|" + row.title);
  RLRA._go({ v: "journey" });
  const journey = document.body.innerText;
  const titles = RLRA.overview.every((row) => journey.indexOf(row.short) >= 0 && RLRA.weeks[row.n - 1].title === row.title && RLRA.lessons[row.n].title === row.title);
  const daily = RLRA.weeks.every((w) => w.daily && w.daily.length === 7);
  const old = /Open the full episode|The Current That Pulls You Backward|What Lies Beneath/.test(journey);
  return { titles, daily, old, want, lessons: RLRA.daily.lessons.length, selects: document.querySelectorAll("select").length, hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1 };
});
if (!map.titles || !map.daily || map.old) issues.push("week map labels do not match the journey");
if (map.lessons !== 56) issues.push("daily lessons " + map.lessons);
if (map.selects || map.hscroll) issues.push("journey map has a dropdown or sideways scroll");
await page.evaluate(() => { const s = RLRA._state(); s.pre = { ans: {}, conf: null, done: false }; RLRA.store.save(s); RLRA._go({ v: "qa", ph: "pre", i: 1 }); });
await page.waitForTimeout(200);
const unsure = await page.evaluate(() => [...document.querySelectorAll("[data-link]")].some((b) => /not sure yet/i.test(b.textContent)));
if (!unsure) issues.push("calculator question missing I'm not sure yet");
await page.evaluate(() => RLRA._go({ v: "qa", ph: "pre", i: 5 }));
await page.waitForTimeout(200);
const pct = await page.evaluate(() => ({ hint: /whole percent, like 30/.test(document.body.innerText), unit: !!document.querySelector(".unit"), unsure: [...document.querySelectorAll("[data-link]")].some((b) => /not sure yet/i.test(b.textContent)) }));
if (!pct.hint || !pct.unit || !pct.unsure) issues.push("percent question missing cue or not-sure button");
await page.evaluate(() => {
  const s = RLRA._state();
  s.pre = { ans: {}, conf: 3, done: true, score: { total: 7, lanes: { money: 1, tax: 1, systems: 1, legacy: 1, protection: 1, ai: 2 }, band: "Developing Readiness" } };
  s.fivef = { day1: { family: { chips: ["Friends I trust"], note: "My sister keeps me steady." }, finance: { chips: [], note: "I want a plan." } }, week8: {}, day1Done: true, week8Done: false };
  RLRA.store.save(s);
  RLRA._go({ v: "fivef", when: "day1", i: 5 });
});
await page.waitForTimeout(200);
const blue = await page.evaluate(() => document.body.innerText);
if (!/My sister keeps me steady/.test(blue) || !/7 of 12/.test(blue)) issues.push("blueprint missing note or finance score");
await page.evaluate(() => {
  const i = RLRA.lessons[3].cards.findIndex((c) => c.k === "match");
  RLRA._go({ v: "lesson", n: 3, i, started: 1 });
});
await page.waitForTimeout(200);
const matchIds = await page.evaluate(() => RLRA.lessons[3].cards.find((c) => c.k === "match").left.map((p) => p[0]));
for (const id of matchIds) {
  await page.locator('[data-ml="' + id + '"]').click();
  await page.waitForTimeout(280);
  const wrong = await page.evaluate((id) => {
    const card = RLRA.lessons[3].cards.find((c) => c.k === "match");
    const ids = card.left.map((p) => p[0]);
    const at = ids.indexOf(id);
    return card.ans[ids[(at + 1) % ids.length]];
  }, id);
  if (wrong) await page.locator('[data-mr="' + wrong + '"]').click();
  await page.waitForTimeout(280);
}
await page.evaluate(() => { const b = document.getElementById("mainBtn"); if (b && !b.disabled) b.click(); });
await page.waitForTimeout(280);
const matchFb = await page.evaluate(() => document.body.innerText);
if (!/Not a match yet/.test(matchFb)) issues.push("wrong match tap gave no feedback");
await page.evaluate(() => {
  const i = RLRA.lessons[3].cards.findIndex((c) => c.k === "sort");
  RLRA._go({ v: "lesson", n: 3, i, started: 1 });
});
await page.waitForTimeout(200);
const sortFb = await page.evaluate(() => {
  const card = RLRA.lessons[3].cards.find((c) => c.k === "sort");
  const wrong = card.items[0][1] === "helps" ? "hurts" : "helps";
  const b = document.querySelector('[data-sort="' + wrong + '"]');
  if (b) b.click();
  return document.body.innerText;
});
if (!/does not go in that group/.test(sortFb)) issues.push("wrong sort tap gave no feedback");
await page.evaluate(() => {
  const i = RLRA.lessons[1].cards.findIndex((c) => c.k === "check");
  RLRA._go({ v: "lesson", n: 1, i, started: 1 });
});
await page.waitForTimeout(200);
for (let q = 0; q < 5; q++) {
  const kind = await page.evaluate(() => {
    if (document.querySelector("[data-opt]")) return "one";
    if (document.getElementById("ckn")) return "num";
    if (document.querySelector("[data-ml]")) return "match";
    return "";
  });
  if (kind === "one") { await page.locator("[data-opt]").first().click(); await page.waitForTimeout(280); }
  if (kind === "num") { await page.fill("#ckn", "1"); await page.waitForTimeout(100); }
  if (kind === "match") {
    const ids = await page.evaluate(() => [...document.querySelectorAll("[data-ml]")].map((b) => b.getAttribute("data-ml")));
    const rights = await page.evaluate(() => [...document.querySelectorAll("[data-mr]")].map((b) => b.getAttribute("data-mr")));
    for (let j = 0; j < ids.length; j++) {
      await page.locator('[data-ml="' + ids[j] + '"]').click();
      await page.waitForTimeout(280);
      await page.locator('[data-mr="' + rights[j] + '"]').click();
      await page.waitForTimeout(280);
    }
  }
  await page.evaluate(() => { const b = document.getElementById("mainBtn"); if (b && !b.disabled) b.click(); });
  await page.waitForTimeout(280);
}
const review = await page.evaluate(() => document.body.innerText);
if (!/Check submitted/.test(review) || !/keep going/.test(review) || /Question 1/.test(review) || (await page.evaluate(() => (document.getElementById("mainBtn") || {}).textContent || "")) !== "Continue" || !(await page.evaluate(() => [...document.querySelectorAll("[data-link]")].some((b) => /Try again/.test(b.textContent))))) issues.push("low weekly check did not offer Continue and Try again");
await page.evaluate(() => RLRA._go({ v: "lesson", n: 4, i: 0 }));
await page.waitForTimeout(200);
const art = await page.evaluate(() => {
  RLRA._go({ v: "intro", i: 2 });
  const design = [...document.querySelectorAll("img")].some((img) => /design\.webp/.test(img.getAttribute("src") || ""));
  RLRA._go({ v: "intro", i: 3 });
  const legacy = [...document.querySelectorAll("img")].some((img) => /legacy\.webp/.test(img.getAttribute("src") || ""));
  RLRA._go({ v: "lesson", n: 1, i: 0, opened: 1 });
  const book = /From the Book/.test(document.body.innerText);
  return { design, legacy, book };
});
if (!art.design || !art.legacy) issues.push("Design or Legacy portrait missing");
if (!art.book) issues.push("From the Book card missing on week opener");
const weeks = [];
for (let n = 1; n <= 8; n++) {
  await page.evaluate((n) => { const s = RLRA._state(); s.preDone = true; s.unlockAll = true; RLRA.store.save(s); RLRA._go({ v: "lesson", n, i: 0 }); }, n);
  await page.waitForTimeout(200);
  const row = await page.evaluate((n) => {
    const v = document.getElementById("weekVid");
    const track = v && v.querySelector("track");
    const box = v ? v.getBoundingClientRect() : { height: 999, width: 999 };
    const main = document.getElementById("mainBtn");
    return {
      n,
      src: v ? v.getAttribute("src") : "",
      track: track ? track.getAttribute("src") : "",
      kind: track ? track.getAttribute("kind") : "",
      cross: v ? v.getAttribute("crossorigin") : "",
      tall: box.height <= 380 && box.bottom < window.innerHeight,
      continueOn: !!(main && !main.disabled),
      skip: [...document.querySelectorAll("[data-link]")].some((b) => /Skip to Lesson/.test(b.textContent)),
      transcriptBtn: !!document.getElementById("weekText"),
      selects: document.querySelectorAll("select").length,
      hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    };
  }, n);
  weeks.push(row);
  if (!row.src.includes("Week" + n + "-Vertical-1080x1920.mp4")) issues.push("week " + n + " video src " + row.src);
  if (!row.track.includes("Week" + n + "-Captions.vtt") || row.kind !== "captions" || row.cross !== "anonymous") issues.push("week " + n + " captions missing");
  if (!row.tall || row.hscroll || row.selects) issues.push("week " + n + " kickoff does not fit the phone");
  if (!row.continueOn || !row.skip || !row.transcriptBtn) issues.push("week " + n + " kickoff blocks continue or transcript");
}
console.log(JSON.stringify({ issues, errors, leak, pay, river, pause, teach, c02, tools, intro, calcQ, credit, map, art }, null, 1));
await browser.close();
if (issues.length || errors.length) process.exit(1);
