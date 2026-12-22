/* Ask LEXI (live chat) + Contact the Team form. Vanilla JS, no dependencies.
   Lesson LEXI lines stay prewritten in the app. This file adds a SEPARATE chat that talks to /api/lexi, and a form that talks to /api/contact.
   Privacy: chats are not stored here; only a yes flag (parent/guardian OK) is kept in localStorage. Emails, phone and long numbers are masked before sending. */
(function () {
"use strict";
if (window.RLRA_LEXI && window.RLRA_LEXI._loaded) return;

var KEY_OK = "rlra_lexi_ok_v1";
var SUPPORT = "thetaxextraordinaire@gmail.com";
var MAX_CHARS = 800, MAX_CONTACT = 1000, MAX_TURNS = 10;
var scriptEl = document.currentScript;
var API = (scriptEl && scriptEl.getAttribute("data-api-base")) || "/api";
var TOPICS = ["Question", "Billing", "School or Group", "Something's wrong"];
var BLOCK_ROUTES = ["qa", "qreview", "qconf", "intro", "disc"];            /* 12 questions, first-launch screens */
var BLOCK_KICKER = /knowledge check|captain.?s challenge|question \d+ of 12|readiness check|mastery|weekly check|pre-assessment|post-assessment/i;
var LINK_HOSTS = ["main.ailegacycircle.com", "ailegacycircle.com", "www.vouchfully.com"];
var HANDOFF_RE = /contact the team|our team|connect you with|team can/i;
var GREETING = "Hi, I'm LEXI, your guide on the river. Ask me about the weeks, bonuses, your certificate, or how the app works. Earn. Keep. Grow. Protect.";
var ASSESS_NOTE = "You are on a check. I can cheer you on and explain how to start. I will not give, hint, or confirm an answer before you submit.";
var DISCLAIMER = "LEXI gives general education only, not legal, tax, financial, insurance or investment advice. Never share passwords or account numbers. For your situation, talk with a qualified professional.";
var PRIVACY = "Ask LEXI is an AI chat. What you type is sent to an AI service (Claude, by Anthropic) so it can answer. We do not save your chats. Please do not share your last name, email, phone number, address, passwords or account numbers.";
var OFFLINE = "I'm having trouble answering right now, and I don't want to guess. Let me connect you with our team. Tap Contact the Team and send us a note.";
var CRISIS_RE = /\b(suicid\w*|kill (?:myself|me)|want to die|hurt(?:ing)? myself|self[- ]?harm|being abused|not safe)\b/i;
var CRISIS = "You matter. If you're in the U.S., you can call or text 988 any time to talk to someone. If you're in danger right now, call 911. Please also tell a trusted adult. You can tap Contact the Team too.";
var STARTERS = ["What is the Academy?", "How do I earn the certificate?", "How do I buy a bonus?"];

/* ---------- privacy mask (same rules as api/_lib/common.js) ---------- */
var EMAIL_RE = /[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/gi, SSN_RE = /\b\d{3}[-\s]\d{2}[-\s]\d{4}\b/g;
var PHONE_RE = /(?:\+?\d{1,2}[\s.\-]?)?(?:\(\d{3}\)|\d{3})[\s.\-]?\d{3}[\s.\-]?\d{4}\b/g, LONGNUM_RE = /\b\d(?:[\s\-]?\d){8,}\b/g;
function maskPII(text) {
  var n = 0;
  var out = String(text == null ? "" : text)
    .replace(EMAIL_RE, function () { n++; return "[email hidden]"; })
    .replace(SSN_RE, function () { n++; return "[number hidden]"; })
    .replace(PHONE_RE, function () { n++; return "[phone hidden]"; })
    .replace(LONGNUM_RE, function () { n++; return "[number hidden]"; });
  return { text: out, masked: n };
}

/* ---------- tiny helpers ---------- */
function el(tag, attrs, kids) {
  var e = document.createElement(tag);
  if (attrs) for (var k in attrs) { if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue; var v = attrs[k]; if (v === false || v == null) continue; if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else e.setAttribute(k, v === true ? "" : v); }
  (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
  return e;
}
var store = { mem: false };
function flagGet() { try { return localStorage.getItem(KEY_OK) === "1"; } catch (e) { return store.mem; } }
function flagSet() { try { localStorage.setItem(KEY_OK, "1"); } catch (e) { store.mem = true; } }
function appState() { try { return (window.RLRA && window.RLRA._state && window.RLRA._state()) || null; } catch (e) { return null; } }
function artLexi() { return (window.RLRA && window.RLRA.art && window.RLRA.art.lexi) || "art/lexi.webp"; }
function reducedMotion() { return document.documentElement.classList.contains("rm") || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }

/* ---------- state ---------- */
var S = { open: false, screen: null, opener: null, msgs: [], pending: false, shown: [], contact: { step: 1, topic: "", adult: false, name: "", email: "", message: "", from: "app", err: "" } };
var root, fab, ov, appEl, lastSend = 0;

/* ---------- when the floating button is allowed ---------- */
/* Week and bonus Knowledge Checks and Captain's Challenges keep their scene type for the
   whole scene (intro, questions, results). Their kickers say "Assessment mode", "Question N of M"
   or "Task N of M", which BLOCK_KICKER does not match, so the scene type is checked too. */
function assessmentScene() {
  var s = appState();
  if (!s || !s.route || !window.RLRA) return false;
  var r = s.route, sc = null;
  try {
    if (r.v === "wk" && typeof window.RLRA._buildWeek === "function") {
      var list = window.RLRA._buildWeek(r.n);
      sc = list && list[Math.min(r.i || 0, list.length - 1)];
    } else if (r.v === "bonus" && window.RLRA.bonuses) {
      var b = null, i;
      for (i = 0; i < window.RLRA.bonuses.length; i++) if (window.RLRA.bonuses[i].id === r.id) b = window.RLRA.bonuses[i];
      sc = b && b.scenes[r.i || 0];
    }
  } catch (e) { return false; }
  return !!(sc && (sc.t === "quiz" || sc.t === "challenge" || sc.t === "mastery"));
}
function assessmentOn() {
  var s = appState(), v = s && s.route && s.route.v;
  if (v === "qa" || v === "qreview" || v === "qconf") return true;
  if (assessmentScene()) return true;
  var k = document.querySelector("#app .kicker");
  return !!(k && BLOCK_KICKER.test(k.textContent || ""));
}
function blocked() {
  var s = appState(), v = s && s.route && s.route.v;
  return !!(v && (v === "intro" || v === "disc"));
}
function syncFab() { if (!fab) return; fab.hidden = true; document.body.classList.remove("lx-has-fab"); }

/* ---------- shell ---------- */
function mount() {
  if (root) return;
  appEl = document.getElementById("app");
  root = el("div", { class: "lx-root", id: "lx-root" });
  fab = el("button", { class: "lx-fab", type: "button", "aria-label": "Ask LEXI, the help chat" }, [el("img", { src: artLexi(), alt: "", width: "303", height: "400" }), el("span", { text: "Ask LEXI" })]);
  fab.addEventListener("click", function () { openChat(fab); });
  ov = el("div", { class: "lx-ov", role: "dialog", "aria-modal": "true", "aria-labelledby": "lx-title", hidden: true });
  root.appendChild(fab); root.appendChild(ov); document.body.appendChild(root);
  if (appEl && window.MutationObserver) new MutationObserver(syncFab).observe(appEl, { childList: true });
  window.addEventListener("hashchange", syncFab); window.addEventListener("popstate", syncFab);
  document.addEventListener("keydown", onKey, true);
  syncFab();
}
function setInert(on) { ["app", "bgroot", "ghost"].forEach(function (id) { var n = document.getElementById(id); if (!n) return; if (on) n.setAttribute("inert", ""); else n.removeAttribute("inert"); }); }
function onKey(e) {
  if (!S.open) return;
  if (e.key === "Escape") { e.preventDefault(); back(); return; }
  if (e.key === "Tab") {   /* keep Tab inside the dialog */
    var f = ov.querySelectorAll("button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled])");
    f = Array.prototype.filter.call(f, function (n) { return n.offsetParent !== null && n.getAttribute("tabindex") !== "-1"; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (!ov.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  }
}
function announce(msg) { var s = document.getElementById("sr-status"); if (s) s.textContent = msg; }

function openOverlay(opener) { if (!S.open) { S.open = true; S.opener = opener || null; ov.hidden = false; setInert(true); syncFab(); } }
function closeOverlay() {
  if (!S.open) return;
  S.open = false; ov.hidden = true; ov.textContent = ""; setInert(false); syncFab();
  var o = S.opener; S.opener = null;
  if (o && document.body.contains(o) && !o.hidden) { try { o.focus(); } catch (e) {} }
  else { var h = document.querySelector("#app h1"); if (h) { if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1"); try { h.focus({ preventScroll: true }); } catch (e2) {} } }
}
function goHome() { closeOverlay(); try { if (window.RLRA && window.RLRA._go) window.RLRA._go({ v: "home" }); } catch (e) {} }
function back() {
  if (S.screen === "contact") {
    var c = S.contact;
    if (c.step === 6) { c.step = 4; return show("contact"); }
    if (c.step > 1 && c.step <= 4) { c.step--; return show("contact"); }
    if (c.step === 1 && c.from === "chat") return show("chat");
    return closeOverlay();
  }
  if (S.screen === "gate-parent" && S.gateFromAsk) return show("gate-age");
  closeOverlay();
}

/* screen frame: top bar with Back and Home on every screen */
function frame(title, card, opts) {
  opts = opts || {};
  ov.textContent = "";
  var top = el("header", { class: "lx-top" }, [
    el("button", { class: "lx-nav", type: "button", "data-lx": "back", "aria-label": "Back", text: "← Back" }),
    el("button", { class: "lx-nav", type: "button", "data-lx": "home", "aria-label": "Home", text: "⌂ Home" }),
    el("div", { class: "lx-ttl", text: title })
  ]);
  top.querySelector("[data-lx=back]").addEventListener("click", back);
  top.querySelector("[data-lx=home]").addEventListener("click", goHome);
  var stage = el("main", { class: "lx-stage" + (opts.chat ? " lx-chatstage" : "") }, [card]);
  ov.appendChild(top); ov.appendChild(stage);
  ov.appendChild(el("footer", { class: "lx-foot", text: "Educational purposes only. Not legal, tax, financial, insurance or investment advice." }));
  return stage;
}
function focusTitle() { var h = ov.querySelector("h1"); if (h) { h.setAttribute("tabindex", "-1"); try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } announce("Ask LEXI. " + h.textContent); } }
function show(name) { S.screen = name; ({ "gate-age": gateAge, "gate-parent": gateParent, chat: chat, contact: contact })[name](); focusTitle(); }

/* ---------- entry points ---------- */
function openChat(opener) {
  mount(); openOverlay(opener);
  if (flagGet()) return show("chat");
  var st = appState(), age = st && typeof st.age === "number" ? st.age : null;
  S.gateFromAsk = false;
  if (age !== null && age >= 18) { flagSet(); return show("chat"); }
  if (age !== null && age < 18) { S.gateFromAsk = false; return show("gate-parent"); }
  show("gate-age");
}
function openContact(opener, from) {
  mount(); openOverlay(opener);
  S.contact = { step: 1, topic: "", adult: false, name: "", email: "", message: "", from: from || "app", err: "" };
  show("contact");
}

/* ---------- gate ---------- */
function lexiPic() { return el("div", { class: "lx-pic" }, [el("img", { src: artLexi(), alt: "LEXI the elephant" })]); }
function gateAge() {
  var card = el("section", { class: "lx-card" }, [
    el("span", { class: "lx-kicker", text: "Ask LEXI" }), lexiPic(),
    el("h1", { text: "Before we chat" }),
    el("p", { text: PRIVACY }),
    el("p", { class: "lx-instr", text: "Are you 18 or older?" })
  ]);
  var opts = el("div", { class: "lx-opts" }, [
    el("button", { class: "lx-opt", type: "button", text: "Yes, I'm 18 or older" }),
    el("button", { class: "lx-opt", type: "button", text: "No, I'm under 18" })
  ]);
  opts.children[0].addEventListener("click", function () { flagSet(); show("chat"); });
  opts.children[1].addEventListener("click", function () { S.gateFromAsk = true; show("gate-parent"); });
  card.appendChild(opts);
  frame("Ask LEXI", card);
}
function gateParent() {
  var cb = el("input", { type: "checkbox", id: "lx-parent" });
  var card = el("section", { class: "lx-card" }, [
    el("span", { class: "lx-kicker", text: "Ask LEXI" }), lexiPic(),
    el("h1", { text: "Ask a parent or guardian" }),
    el("p", { text: "Ask LEXI is an AI chat. If you are under 18, a parent or guardian needs to say it's OK." }),
    el("p", { class: "lx-note", text: "Your chats are not saved. Use LEXI for Academy questions only." }),
    el("label", { class: "lx-check", for: "lx-parent" }, [cb, el("span", { text: "A parent or guardian says it's OK for me to use Ask LEXI." })]),
    el("p", { class: "lx-instr", text: "Check the box, then tap Start chatting." })
  ]);
  var go = el("button", { class: "lx-main", type: "button", disabled: true, text: "Start chatting" });
  cb.addEventListener("change", function () { go.disabled = !cb.checked; });
  go.addEventListener("click", function () { if (!cb.checked) return; flagSet(); show("chat"); });
  var later = el("button", { class: "lx-link", type: "button", text: "Not now" });
  later.addEventListener("click", closeOverlay);
  card.appendChild(go); card.appendChild(later);
  frame("Ask LEXI", card);
}

/* ---------- chat ---------- */
function linkify(container, text) {
  var re = /(https?:\/\/[^\s<>"')]+[^\s<>"').,;:!?])|([A-Z0-9._%+\-]+@ailegacycircle\.com)/gi, last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) container.appendChild(document.createTextNode(text.slice(last, m.index)));
    var raw = m[0], a = null;
    if (m[2]) a = el("a", { href: "mailto:" + raw, text: raw });
    else { var u = null; try { u = new URL(raw); } catch (e) {} if (u && u.protocol === "https:" && LINK_HOSTS.indexOf(u.hostname) >= 0) a = el("a", { href: u.href, target: "_blank", rel: "noopener noreferrer", text: raw }); }
    container.appendChild(a || document.createTextNode(raw));
    last = m.index + raw.length;
  }
  if (last < text.length) container.appendChild(document.createTextNode(text.slice(last)));
}
function addBubble(log, who, text) {
  var b;
  if (who === "lexi") {
    b = el("div", { class: "lx-say" }, [el("b", { class: "lx-who", text: "LEXI" })]);
    var body = el("span"); linkify(body, text); b.appendChild(body);
  } else if (who === "me") { b = el("div", { class: "lx-me" }, [el("span", { class: "lx-sr", text: "You said: " }), document.createTextNode(text)]); }
  else b = el("div", { class: "lx-sys", text: text });
  log.appendChild(b);
  if (who === "lexi" && HANDOFF_RE.test(text)) {
    var cta = el("button", { class: "lx-cta", type: "button", text: "Contact the Team" });
    cta.addEventListener("click", function () { S.contact = { step: 1, topic: "", adult: false, name: "", email: "", message: "", from: "chat", err: "" }; show("contact"); });
    log.appendChild(cta);
  }
  log.scrollTop = log.scrollHeight;
  return b;
}
function chat() {
  var log = el("div", { class: "lx-log", id: "lx-log", role: "log", "aria-live": "polite", "aria-relevant": "additions", "aria-label": "Chat with LEXI" });
  var contactBtn = el("button", { class: "lx-pill", type: "button", text: "Contact the Team" });
  contactBtn.addEventListener("click", function () { S.contact = { step: 1, topic: "", adult: false, name: "", email: "", message: "", from: "chat", err: "" }; show("contact"); });
  var clearBtn = el("button", { class: "lx-pill", type: "button", text: "Clear chat" });
  var ta = el("textarea", { id: "lx-in", rows: "2", maxlength: String(MAX_CHARS), autocomplete: "off", autocapitalize: "sentences", enterkeyhint: "send", placeholder: "Type your question" });
  var count = el("span", { class: "lx-count", id: "lx-count", text: "0 / " + MAX_CHARS });
  var send = el("button", { class: "lx-send", type: "button", disabled: true, text: "Send" });
  var title = el("h1", { class: "lx-sr", text: "Ask LEXI" });
  var card = el("section", { class: "lx-card lx-chat" }, [
    title,
    el("div", { class: "lx-chathead" }, [contactBtn, clearBtn]),
    log,
    el("div", { class: "lx-composer" }, [
      el("label", { class: "lx-sr", for: "lx-in", text: "Type your question for LEXI" }),
      el("div", { class: "lx-row" }, [ta, send]),
      el("div", { class: "lx-meta" }, [el("span", { class: "lx-mini", text: "LEXI is an AI. Chats are not saved. Not advice." }), count])
    ])
  ]);
  frame("Ask LEXI", card, { chat: true });
  /* history: greeting first, then anything already said this visit */
  log.appendChild(el("p", { class: "lx-disc", text: DISCLAIMER + " " + PRIVACY }));
  addBubble(log, "lexi", assessmentOn() ? ASSESS_NOTE : GREETING);
  S.shown.forEach(function (m) { addBubble(log, m.who, m.text); });
  if (!S.shown.length) {
    var row = el("div", { class: "lx-starters", role: "group", "aria-label": "Ideas to ask" });
    STARTERS.forEach(function (q) { var b = el("button", { type: "button", text: q }); b.addEventListener("click", function () { ta.value = q; update(); doSend(); }); row.appendChild(b); });
    log.appendChild(row);
  }
  function update() { var n = ta.value.length; count.textContent = n + " / " + MAX_CHARS; send.disabled = S.pending || !ta.value.trim(); }
  ta.addEventListener("input", update);
  ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!send.disabled) doSend(); } });
  send.addEventListener("click", doSend);
  clearBtn.addEventListener("click", function () { S.msgs = []; S.shown = []; chat(); focusTitle(); });
  function note(text) { S.shown.push({ who: "sys", text: text }); addBubble(log, "sys", text); }
  async function doSend() {
    var raw = ta.value.trim(); if (!raw || S.pending) return;
    if (Date.now() - lastSend < 1200) return;
    lastSend = Date.now();
    if (raw.length > MAX_CHARS) raw = raw.slice(0, MAX_CHARS);
    var masked = maskPII(raw), text = masked.text;
    var starters = log.querySelector(".lx-starters"); if (starters) starters.remove();
    S.shown.push({ who: "me", text: text }); addBubble(log, "me", text);
    if (masked.masked) note("I hid something that looked like an email, phone or account number to keep you private.");
    ta.value = ""; S.pending = true; update();
    var typing = el("div", { class: "lx-say lx-typing", role: "status" }, [el("span", { class: "lx-sr", text: "LEXI is typing" }), el("i"), el("i"), el("i")]);
    log.appendChild(typing); log.scrollTop = log.scrollHeight;
    S.msgs.push({ role: "user", content: text });
    var reply = "", ok = false;
    try {
      var ctl = window.AbortController ? new AbortController() : null, timer = ctl ? setTimeout(function () { ctl.abort(); }, 30000) : 0;
      var r = await fetch(API + "/lexi", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", cache: "no-store", signal: ctl ? ctl.signal : undefined, body: JSON.stringify({ messages: S.msgs.slice(-MAX_TURNS), assessment: assessmentOn() }) });
      clearTimeout(timer);
      var data = null; try { data = await r.json(); } catch (e) {}
      if (r.ok && data && data.reply) { reply = data.reply; ok = !data.fallback; }
      else reply = (data && data.reply) || (CRISIS_RE.test(text) ? CRISIS : OFFLINE);
    } catch (e) { reply = CRISIS_RE.test(text) ? CRISIS : OFFLINE; }
    S.pending = false;
    if (!S.open || S.screen !== "chat") { if (ok) S.msgs.push({ role: "assistant", content: reply }); S.shown.push({ who: "lexi", text: reply }); return; }
    typing.remove();
    if (ok) S.msgs.push({ role: "assistant", content: reply });
    else { S.msgs.pop(); ta.value = raw; }          /* failed: keep their words so they can try again */
    S.shown.push({ who: "lexi", text: reply }); addBubble(log, "lexi", reply);
    update(); if (!ok) ta.focus({ preventScroll: true });
  }
  update();
}

/* ---------- contact the team ---------- */
function stepDots(n) { var d = el("div", { class: "lx-dots", role: "img", "aria-label": "Step " + n + " of 4" }); for (var i = 1; i <= 4; i++) d.appendChild(el("i", { class: i <= n ? "on" : "" })); return d; }
function mailtoHref() {
  var c = S.contact, body = (c.message ? c.message + "\n\n" : "") + (c.name ? "From: " + c.name : "");
  return "mailto:" + SUPPORT + "?subject=" + encodeURIComponent("Academy: " + (c.topic || "Question")) + "&body=" + encodeURIComponent(body.slice(0, 1400));
}
function contact() {
  var c = S.contact, card = el("section", { class: "lx-card" });
  card.appendChild(el("span", { class: "lx-kicker", text: "Contact the Team" }));
  var main, link;
  if (c.step >= 1 && c.step <= 4) card.appendChild(stepDots(c.step));
  if (c.step === 1) {
    card.appendChild(el("h1", { text: "What is this about?" }));
    var opts = el("div", { class: "lx-opts", role: "group", "aria-label": "Topic" });
    TOPICS.forEach(function (t) {
      var b = el("button", { class: "lx-opt", type: "button", "aria-pressed": String(c.topic === t), text: t });
      b.addEventListener("click", function () { c.topic = t; Array.prototype.forEach.call(opts.children, function (x) { x.setAttribute("aria-pressed", String(x.textContent === t)); }); main.disabled = false; });
      opts.appendChild(b);
    });
    card.appendChild(opts); card.appendChild(el("p", { class: "lx-instr", text: "Tap one topic." }));
    main = el("button", { class: "lx-main", type: "button", disabled: !c.topic, text: "Next" });
    main.addEventListener("click", function () { if (c.topic) { c.step = 2; show("contact"); } });
  } else if (c.step === 2) {
    card.appendChild(el("h1", { text: "Who is sending this?" }));
    card.appendChild(el("p", { text: "To protect learners, this form is for adults. If you are under 18, please ask a parent or guardian to send it for you." }));
    var cb = el("input", { type: "checkbox", id: "lx-adult" }); cb.checked = !!c.adult;
    card.appendChild(el("label", { class: "lx-check", for: "lx-adult" }, [cb, el("span", { text: "I'm 18 or older, or I'm a parent or guardian sending this." })]));
    card.appendChild(el("p", { class: "lx-instr", text: "Check the box, then tap Next." }));
    main = el("button", { class: "lx-main", type: "button", disabled: !c.adult, text: "Next" });
    cb.addEventListener("change", function () { c.adult = cb.checked; main.disabled = !cb.checked; });
    main.addEventListener("click", function () { if (c.adult) { c.step = 3; show("contact"); } });
  } else if (c.step === 3) {
    card.appendChild(el("h1", { text: "Your name and email" }));
    var nm = el("input", { class: "lx-txt", id: "lx-name", type: "text", maxlength: "60", autocomplete: "given-name", value: c.name });
    var em = el("input", { class: "lx-txt", id: "lx-email", type: "email", maxlength: "120", autocomplete: "email", inputmode: "email", value: c.email });
    var err = el("p", { class: "lx-err", role: "alert", id: "lx-err" });
    card.appendChild(el("label", { class: "lx-label", for: "lx-name", text: "Your name (a first name is enough)" })); card.appendChild(nm);
    card.appendChild(el("label", { class: "lx-label", for: "lx-email", text: "Your email" })); card.appendChild(em);
    card.appendChild(err);
    card.appendChild(el("p", { class: "lx-note", text: "We only use this to write back to you." }));
    main = el("button", { class: "lx-main", type: "button", text: "Next" });
    main.addEventListener("click", function () {
      c.name = nm.value.trim(); c.email = em.value.trim(); nm.removeAttribute("aria-invalid"); em.removeAttribute("aria-invalid");
      if (!c.name) { err.textContent = "Please add a name. A first name is enough."; nm.setAttribute("aria-invalid", "true"); nm.focus(); return; }
      if (!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(c.email)) { err.textContent = "Please add an email so we can write back."; em.setAttribute("aria-invalid", "true"); em.focus(); return; }
      c.step = 4; show("contact");
    });
  } else if (c.step === 4) {
    card.appendChild(el("h1", { text: "Your message" }));
    var msg = el("textarea", { class: "lx-txt", id: "lx-msg", maxlength: String(MAX_CONTACT), rows: "5" }); msg.value = c.message;
    var cnt = el("span", { class: "lx-count", text: c.message.length + " / " + MAX_CONTACT });
    var err2 = el("p", { class: "lx-err", role: "alert" });
    var hp = el("div", { class: "lx-hp", "aria-hidden": "true" }, [el("label", { for: "lx-web", text: "Website" }), el("input", { id: "lx-web", name: "website", type: "text", tabindex: "-1", autocomplete: "off" })]);
    card.appendChild(el("label", { class: "lx-label", for: "lx-msg", text: "Tell us what's going on" })); card.appendChild(msg); card.appendChild(cnt); card.appendChild(err2); card.appendChild(hp);
    card.appendChild(el("p", { class: "lx-note", text: "Please don't include passwords or account numbers." }));
    main = el("button", { class: "lx-main lx-gold", type: "button", text: "Send to the team" });
    msg.addEventListener("input", function () { c.message = msg.value; cnt.textContent = msg.value.length + " / " + MAX_CONTACT; });
    main.addEventListener("click", async function () {
      c.message = msg.value.trim();
      if (c.message.length < 5) { err2.textContent = "Please write a few words."; msg.setAttribute("aria-invalid", "true"); msg.focus(); return; }
      main.disabled = true; main.textContent = "Sending…";
      var res = null, data = null;
      try {
        res = await fetch(API + "/contact", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", cache: "no-store",
          body: JSON.stringify({ name: c.name, email: c.email, topic: c.topic, message: c.message, isAdult: c.adult === true, website: (hp.querySelector("input") || {}).value || "" }) });
        try { data = await res.json(); } catch (e) {}
      } catch (e) { res = null; }
      if (res && res.ok) { c.step = 5; c.message = ""; show("contact"); return; }
      if (res && res.status === 400 && data && data.fields) { err2.textContent = Object.keys(data.fields).map(function (k) { return data.fields[k]; }).join(" "); main.disabled = false; main.textContent = "Send to the team"; return; }
      if (res && res.status === 429) { err2.textContent = "That's a lot of messages. Please wait a bit and try again, or email us."; }
      c.step = 6; show("contact");
    });
  } else if (c.step === 5) {
    card.appendChild(el("h1", { text: "Message sent" }));
    card.appendChild(el("p", { text: "Thank you! Your message went to our team so a person can follow up. We can't promise a time." }));
    main = el("button", { class: "lx-main lx-gold", type: "button", text: "Back to the Academy" });
    main.addEventListener("click", closeOverlay);
  } else {
    card.appendChild(el("h1", { text: "The form isn't working right now" }));
    card.appendChild(el("p", { text: "You can email us directly instead. Your words are filled in for you." }));
    main = el("a", { class: "lx-main lx-gold", href: mailtoHref(), text: "Email " + SUPPORT });
    link = el("button", { class: "lx-link", type: "button", text: "Try the form again" });
    link.addEventListener("click", function () { c.step = 4; show("contact"); });
  }
  card.appendChild(main); if (link) card.appendChild(link);
  if (c.step >= 1 && c.step <= 4) card.appendChild(el("p", { class: "lx-note", text: "Prefer email? Write to " + SUPPORT + "." }));
  frame("Contact the Team", card);
}

/* ---------- public API ---------- */
window.RLRA_LEXI = { _loaded: true, open: function () { openChat(document.activeElement); }, openContact: function () { openContact(document.activeElement, "app"); }, close: closeOverlay, maskPII: maskPII, _state: S };
function start() { mount(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
