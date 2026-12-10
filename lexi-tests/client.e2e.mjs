// Client test: Playwright (system Chrome) at 390x844 against the stub server. Screenshots go to screens/.
// Run: node tests/client.e2e.mjs      (starts and stops its own stub server)
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, "..", "screens"); fs.mkdirSync(OUT, { recursive: true });
const PORT = 8123, BASE = "http://127.0.0.1:" + PORT;
const srv = spawn("node", [path.join(here, "stub-server.mjs"), String(PORT)], { stdio: ["ignore", "pipe", "inherit"] });
await new Promise((r) => srv.stdout.on("data", r));
const results = []; const rec = (name, ok, info) => { results.push({ name, ok }); console.log((ok ? "PASS " : "FAIL ") + name + (info ? "  " + info : "")); };
const shot = async (page, name) => { await page.waitForTimeout(500); await page.screenshot({ path: path.join(OUT, name + ".png") }); };
const setMode = (m) => fetch(BASE + "/__mode/" + m);
const seen = async () => (await fetch(BASE + "/__seen")).json();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  async function newPage(opts) {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, opts || {}));
    const page = await ctx.newPage(); const errs = []; page.on("pageerror", (e) => errs.push(e.message)); page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
    page.errs = errs; return page;
  }
  const page = await newPage();
  await page.goto(BASE + "/index.html"); await page.waitForSelector("#mainBtn"); await page.waitForTimeout(700);
  await page.click("#mainBtn");                                         // I Understand
  await page.waitForTimeout(400);
  await page.evaluate(() => { RLRA._state().introSeen = true; RLRA._go({ v: "pg", i: 0 }, false); });
  await page.waitForSelector(".lx-fab:not([hidden])");
  rec("floating Ask LEXI button shows on a normal screen", true);
  await shot(page, "01_app_with_ask_lexi_button");
  const fab = await page.$eval(".lx-fab", (e) => { const r = e.getBoundingClientRect(); return { w: r.width, h: r.height, name: e.getAttribute("aria-label") }; });
  rec("floating button is a large tap target (>=44px)", fab.h >= 44 && fab.w >= 44, JSON.stringify(fab));
  const mainBtnClear = await page.evaluate(() => { const m = document.getElementById("mainBtn"); if (!m) return true; m.scrollIntoView({ block: "end" }); window.scrollTo(0, document.body.scrollHeight); const a = m.getBoundingClientRect(), f = document.querySelector(".lx-fab").getBoundingClientRect(); return a.bottom <= f.top || a.right <= f.left || a.left >= f.right || a.top >= f.bottom; });
  rec("floating button does not cover the app's main button when scrolled to the bottom", mainBtnClear);

  // ---- gate: age question -> under 18 -> parent OK
  await page.click(".lx-fab"); await page.waitForSelector(".lx-ov h1");
  rec("age question shown first (no saved yes flag)", /Before we chat/.test(await page.textContent(".lx-ov h1")));
  rec("focus moves to the screen title", await page.evaluate(() => document.activeElement && document.activeElement.tagName === "H1"));
  rec("app behind the overlay is inert", await page.evaluate(() => document.getElementById("app").hasAttribute("inert")));
  await shot(page, "02_gate_age_question");
  await page.click("text=No, I'm under 18"); await page.waitForSelector("#lx-parent");
  rec("under-18 start button is disabled until the parent box is checked", await page.$eval(".lx-main", (b) => b.disabled));
  await shot(page, "03_gate_parent_ok");
  await page.click(".lx-check"); 
  rec("checking the box enables Start chatting", !(await page.$eval(".lx-main", (b) => b.disabled)));
  await page.click(".lx-main"); await page.waitForSelector("#lx-in");
  rec("only a yes flag is stored in localStorage", await page.evaluate(() => localStorage.getItem("rlra_lexi_ok_v1") === "1"));

  // ---- chat
  await shot(page, "04_chat_start");
  rec("chat log is a polite live region", await page.$eval("#lx-log", (e) => e.getAttribute("role") === "log" && e.getAttribute("aria-live") === "polite"));
  rec("greeting is shown", (await page.textContent("#lx-log")).includes("I'm LEXI, your guide on the river"));
  rec("disclaimer and privacy line are shown", /not legal, tax/.test(await page.textContent(".lx-disc")) && /We do not save your chats/.test(await page.textContent(".lx-disc")));
  await page.click("text=How do I buy a bonus?");
  await page.waitForSelector(".lx-typing", { timeout: 3000 }).catch(() => {});
  await page.waitForSelector(".lx-say a[href*='6b0b6618906a8b62055daa19']", { timeout: 8000 });
  await shot(page, "05_chat_reply_with_vip_link");
  rec("reply quotes $46 and links the VIP checkout page (opens safely)", await page.evaluate(() => { const a = document.querySelector(".lx-say a[href*='6b0b6618906a8b62055daa19']"); return /\$46/.test(document.getElementById("lx-log").textContent) && a.rel.includes("noopener") && a.target === "_blank"; }));
  // PII masking
  await page.waitForTimeout(1300);
  await page.fill("#lx-in", "My email is kid@example.com and my phone is 313-555-0142, what is the Academy?"); await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.querySelectorAll(".lx-say").length >= 3, null, { timeout: 8000 });
  const s1 = await seen(); const lastSent = JSON.stringify(s1.lexi[s1.lexi.length - 1].messages);
  rec("email and phone are masked before sending to the server", !/example\.com|313-555/.test(lastSent) && /email hidden/.test(lastSent));
  rec("learner is told something was hidden", /I hid something/.test(await page.textContent("#lx-log")));
  // long input
  const maxlen = await page.$eval("#lx-in", (e) => e.maxLength); rec("input is capped at 800 characters", maxlen === 800);
  // refund -> Contact the Team button appears
  await page.waitForTimeout(1300);
  await page.fill("#lx-in", "I want a refund"); await page.click(".lx-send");
  await page.waitForSelector(".lx-cta", { timeout: 8000 });
  await shot(page, "06_chat_refund_contact_button");
  rec("refund answer uses the founder wording and offers Contact the Team", /see eye to eye/.test(await page.textContent("#lx-log")) && !!(await page.$(".lx-cta")));

  // ---- contact form
  await page.click(".lx-cta"); await page.waitForSelector("text=What is this about?");
  rec("topics are big buttons, not a dropdown", (await page.$$(".lx-opt")).length === 4 && (await page.$$("select")).length === 0);
  await shot(page, "07_contact_step1_topic");
  rec("Next is disabled until a topic is chosen", await page.$eval(".lx-main", (b) => b.disabled));
  await page.click("text=Billing"); await page.click(".lx-main");
  await page.waitForSelector("#lx-adult"); await shot(page, "08_contact_step2_adult");
  rec("adult/guardian box gates the form", await page.$eval(".lx-main", (b) => b.disabled));
  await page.click(".lx-check"); await page.click(".lx-main");
  await page.waitForSelector("#lx-name"); 
  await page.click(".lx-main"); // empty -> inline error
  rec("empty name shows an inline error (role=alert)", /Please add a name/.test(await page.textContent("#lx-err")));
  rec("Next button text is white on black (readable)", await page.$eval(".lx-main", (b) => getComputedStyle(b).color === "rgb(255, 255, 255)" && getComputedStyle(b).backgroundColor === "rgb(17, 17, 17)"));
  await page.fill("#lx-name", "Pat"); await page.fill("#lx-email", "pat@example.com"); await shot(page, "09_contact_step3_details"); await page.click(".lx-main");
  await page.waitForSelector("#lx-msg"); await page.fill("#lx-msg", "I need help with my order, please."); await shot(page, "10_contact_step4_message");
  rec("honeypot field is hidden from people and screen readers", await page.$eval(".lx-hp", (e) => e.getAttribute("aria-hidden") === "true" && e.getBoundingClientRect().left < -100));
  await page.click(".lx-main"); await page.waitForSelector("text=Message sent"); await shot(page, "11_contact_sent");
  const s2 = await seen(); const em = s2.resend[s2.resend.length - 1];
  rec("form email goes to thetaxextraordinaire@gmail.com with reply-to", em && em.to[0] === "thetaxextraordinaire@gmail.com" && em.reply_to === "pat@example.com" && /Billing/.test(em.subject));
  await page.click("text=Back to the Academy"); await page.waitForTimeout(300);
  rec("closing returns focus to the floating button and un-inerts the app", await page.evaluate(() => document.activeElement.classList.contains("lx-fab") && !document.getElementById("app").hasAttribute("inert")));

  // ---- form failure -> mailto fallback
  await setMode("resend-down");
  await page.evaluate(() => RLRA_LEXI.openContact()); await page.waitForSelector("text=What is this about?");
  await page.click("text=Question"); await page.click(".lx-main"); await page.click(".lx-check"); await page.click(".lx-main");
  await page.fill("#lx-name", "Pat"); await page.fill("#lx-email", "pat@example.com"); await page.click(".lx-main");
  await page.fill("#lx-msg", "Testing the fallback path."); await page.click(".lx-main");
  await page.waitForSelector("text=The form isn't working right now"); await shot(page, "12_contact_fallback_mailto");
  const href = await page.$eval("a.lx-main", (a) => a.getAttribute("href"));
  rec("fallback shows a mailto:thetaxextraordinaire@gmail.com link with the message filled in", href.startsWith("mailto:thetaxextraordinaire@gmail.com") && /Testing%20the%20fallback/.test(href));
  await setMode("ok");
  await page.keyboard.press("Escape"); await page.waitForTimeout(200);
  rec("Escape on the fallback screen steps back to the message", /Your message/.test(await page.textContent(".lx-ov h1")));
  await page.evaluate(() => RLRA_LEXI.close()); await page.waitForTimeout(200);

  // ---- Claude down -> friendly fallback in chat, text kept
  await setMode("claude-down");
  await page.click(".lx-fab"); await page.waitForSelector("#lx-in");
  await page.waitForTimeout(1300);
  await page.fill("#lx-in", "What is Week 2?"); await page.click(".lx-send");
  await page.waitForFunction(() => /connect you with our team/.test(document.getElementById("lx-log").textContent), null, { timeout: 8000 });
  await shot(page, "13_chat_service_down_fallback");
  rec("service down: friendly fallback, Contact the Team offered, typed text kept", (await page.$eval("#lx-in", (e) => e.value)) === "What is Week 2?" && !!(await page.$(".lx-cta")));
  await setMode("ok");

  // ---- Back / Home / Escape / focus ring / tap targets
  const bh = await page.evaluate(() => ({ back: !!document.querySelector(".lx-top [data-lx=back]"), home: !!document.querySelector(".lx-top [data-lx=home]") }));
  rec("Back and Home are on the chat screen", bh.back && bh.home);
  await page.keyboard.press("Tab"); await page.keyboard.press("Tab");
  const ring = await page.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return { tag: e.tagName, outline: cs.outlineColor, w: cs.outlineWidth, style: cs.outlineStyle }; });
  rec("keyboard focus shows a gold ring", ring.style === "solid" && parseFloat(ring.w) >= 3 && /182, 154, 69/.test(ring.outline), JSON.stringify(ring));
  await page.focus("#lx-in"); await shot(page, "14_focus_ring_chat");
  const small = await page.evaluate(() => Array.from(document.querySelectorAll(".lx-ov button, .lx-ov a.lx-main, .lx-ov input[type=checkbox]")).filter((n) => n.offsetParent && !n.closest(".lx-hp")).map((n) => { const r = n.getBoundingClientRect(); return { t: (n.textContent || n.id).trim().slice(0, 20), w: Math.round(r.width), h: Math.round(r.height) }; }).filter((x) => x.h < 44 || x.w < 44));
  rec("every button in chat is at least 44x44", small.length === 0, JSON.stringify(small));
  rec("no sideways scrolling in chat", await page.evaluate(() => document.querySelector(".lx-stage").scrollWidth <= document.querySelector(".lx-stage").clientWidth + 1));
  await page.click(".lx-top [data-lx=home]"); await page.waitForTimeout(400);
  rec("Home closes the chat and goes to the app's Home", await page.evaluate(() => document.querySelector(".lx-ov").hidden && RLRA._state().route.v === "home"));
  await shot(page, "15_app_home_after_chat_home");

  // ---- blocked on the 12 questions
  await page.evaluate(() => RLRA._go({ v: "qa", ph: "pre", i: 0 })); await page.waitForTimeout(500);
  rec("Ask LEXI is hidden during the 12-question check", await page.$eval(".lx-fab", (e) => e.hidden));
  await shot(page, "16_hidden_on_12_questions");
  await page.evaluate(() => RLRA._go({ v: "home" })); await page.waitForTimeout(400);
  rec("Ask LEXI returns on Home", !(await page.$eval(".lx-fab", (e) => e.hidden)));

  // ---- Bigger Text
  await page.evaluate(() => document.documentElement.classList.add("large"));
  await page.click(".lx-fab"); await page.waitForSelector("#lx-in"); await shot(page, "17_chat_bigger_text");
  rec("Bigger Text: no sideways scroll", await page.evaluate(() => document.querySelector(".lx-stage").scrollWidth <= document.querySelector(".lx-stage").clientWidth + 1));
  await page.keyboard.press("Escape"); await page.evaluate(() => document.documentElement.classList.remove("large"));
  rec("Escape closes the overlay", await page.$eval(".lx-ov", (e) => e.hidden));

  // ---- adult known from the app (age 25+) skips the question
  await page.evaluate(() => { RLRA._state().age = 33; localStorage.removeItem("rlra_lexi_ok_v1"); });
  await page.click(".lx-fab"); await page.waitForSelector("#lx-in");
  rec("an adult age range in the app skips the age question", (await page.$$("text=Before we chat")).length === 0 && await page.evaluate(() => localStorage.getItem("rlra_lexi_ok_v1") === "1"));
  await page.keyboard.press("Escape");
  rec("page had no JavaScript errors", page.errs.length === 0, page.errs.join(" | "));
  await page.context().close();

  // ---- reduced motion + fresh adult path on a new context
  const rm = await newPage({ reducedMotion: "reduce" });
  await rm.goto(BASE + "/index.html"); await rm.waitForSelector("#mainBtn"); await rm.waitForTimeout(700); await rm.click("#mainBtn"); await rm.waitForTimeout(300);
  await rm.evaluate(() => { RLRA._state().introSeen = true; RLRA._go({ v: "home" }, false); }); await rm.waitForSelector(".lx-fab:not([hidden])");
  await rm.click(".lx-fab"); await rm.click("text=Yes, I'm 18 or older"); await rm.waitForSelector("#lx-in");
  await rm.fill("#lx-in", "hello"); await rm.click(".lx-send");
  const anim = await rm.evaluate(() => { const t = document.querySelector(".lx-typing i"); return t ? getComputedStyle(t).animationName : "gone"; });
  rec("reduced motion: typing dots do not animate", anim === "none" || anim === "gone", anim);
  await rm.waitForFunction(() => document.querySelectorAll(".lx-say:not(.lx-typing)").length >= 2, null, { timeout: 8000 }); await shot(rm, "18_reduced_motion_chat");
  rec("adult path: 'Yes, I'm 18 or older' goes straight to chat (no parent box)", (await rm.$$("#lx-parent")).length === 0);
  await rm.context().close();
} catch (e) { rec("test run crashed", false, e.stack); }
finally { if (browser) await browser.close(); srv.kill(); }
const failed = results.filter((r) => !r.ok);
console.log("\n" + (results.length - failed.length) + "/" + results.length + " checks passed");
process.exit(failed.length ? 1 : 0);
