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
console.log(JSON.stringify({ issues, errors, leak }, null, 1));
await browser.close();
if (issues.length || errors.length) process.exit(1);
