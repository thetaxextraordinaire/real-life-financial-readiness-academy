/* Episode 005 screens. Fictional storm and policies. Not a real contract. */
(function () {
"use strict";
const R = window.RLRA, V = R.levee;
function money(n) { const v = Number(n); return (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function cards(opts, picked) {
  return '<div class="opts">' + opts.map(function (o, i) {
    return '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="' + (picked === i) + '">' + o + "</button>";
  }).join("") + "</div>";
}
function load(api) {
  let o;
  try { o = JSON.parse(api.S.notes["GRM protect"] || ""); } catch (e) { o = null; }
  if (!o || typeof o.savings !== "number") o = Object.assign({}, V.DEFAULTS);
  return o;
}
function saveP(api, o) { api.S.notes["GRM protect"] = JSON.stringify(o); api.save(); }
function num(id, label, val) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '" inputmode="decimal" value="' + val + '">';
}
function box(id, label, val) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '" maxlength="240" value="' + String(val == null ? "" : val).replace(/"/g, "&quot;") + '">';
}
function ready(b, T) {
  if (!b) return true;
  if (b.k === "pick") return T.pick === b.ans;
  if (b.k === "quiz") return !!T.qpass;
  if (b.k === "end") return T.pick != null;
  if (b.k === "duty") return (T.di || 0) >= b.items.length;
  if (b.k === "ho") return seen(T, V.HO);
  if (b.k === "auto") return seen(T, V.AUTO);
  if (b.k === "eob") return seen(T, V.EOB);
  if (b.k === "estate") return seen(T, V.DOCS);
  if (b.k === "levee") return seenIds(T, V.LEVEE.length, "L");
  if (b.k === "score") return V.AREAS.every(function (_, i) { return T.marks && T.marks[i] != null; });
  return true;
}
function seen(T, rows) { return T.seen && rows.every(function (row) { return T.seen[row[0]]; }); }
function seenIds(T, n, prefix) { return T.seen && Array.from({ length: n }).every(function (_, i) { return T.seen[prefix + i]; }); }
function view(id, api) {
  if (id === "mastery") return mastery(api);
  const ch = V.chapters[id];
  if (!ch) return { html: "<p>Missing.</p>", main: { label: "Next", fn: api.next } };
  const T = api.T;
  if (!T.seen) T.seen = {};
  if (!T.marks) T.marks = {};
  const i = Math.min(T.step || 0, ch.beats.length - 1), b = ch.beats[i], last = i === ch.beats.length - 1, ok = ready(b, T);
  if (b.k === "kind" || b.k === "ready") return R.storyTeach(b, i, ch, api);
  return {
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0"),
    html: api.pic("lexi", "sm") + "<h1>" + api.esc(ch.title) + "</h1>" + htmlBeat(b, api) + '<p class="instr">' + (ok ? "Tap Next." : "Answer, then the button turns on.") + "</p><p class=\"note\">Fictional adult-life practice. Not a policy, a bill, or legal advice. This storm does not assume Design bought the house.</p>",
    main: { label: label(b, T), disabled: disabled(b, T, ok), fn: function () { advance(b, T, last, api); } },
    bind: function (root) { bind(root, b, api); }
  };
}
function label(b, T) {
  if (b.k === "quiz" && T.qdone && !T.qpass) return "Retake";
  if (b.k === "quiz" && !T.qpass) return (T.qi || 0) >= b.items.length - 1 && (T.qa2 || {})[T.qi || 0] != null ? "Submit" : "Next";
  return "Next";
}
function disabled(b, T, ok) {
  if (b.k === "quiz") {
    if (T.qpass || (T.qdone && !T.qpass)) return false;
    return (T.qa2 || {})[T.qi || 0] == null;
  }
  return !ok;
}
function advance(b, T, last, api) {
  if (b.k === "quiz" && !T.qpass) {
    if (T.qdone) { T.qi = 0; T.qa2 = {}; T.qdone = 0; api.render(); return; }
    const i = T.qi || 0;
    if ((T.qa2 || {})[i] == null) return;
    if (i < b.items.length - 1) { T.qi = i + 1; api.render(); return; }
    const n = b.items.filter(function (it, j) { return T.qa2[j] === it.ans; }).length;
    T.qdone = 1; T.qpass = n === b.items.length; T.qscore = n; api.render(); return;
  }
  if (!ready(b, T)) return;
  T.pick = null; T.bad = "";
  if (!last) { T.step = (T.step || 0) + 1; api.render(); } else api.next();
}
function htmlBeat(b, api) {
  const m = V.model(load(api)), T = api.T;
  if (b.k === "story") return b.html;
  if (b.k === "pick") return pickHtml(b, api);
  if (b.k === "quiz") return quizHtml(b, api);
  if (b.k === "fund") return fundHtml(m);
  if (b.k === "ho") return docHtml("Grand River Mutual", "Homeowners declarations GR-HO-0001", V.HO, T, api);
  if (b.k === "claim") return claimHtml(m);
  if (b.k === "replace") return replaceHtml(m);
  if (b.k === "auto") return docHtml("Grand River Auto", "Protection explorer · Michigan practice", V.AUTO, T, api);
  if (b.k === "eob") return docHtml("Grand River Health Plan", "Explanation of Benefits GR-MED-001", V.EOB, T, api);
  if (b.k === "health") return healthHtml(m);
  if (b.k === "income") return incomeHtml(m);
  if (b.k === "dime") return dimeHtml(m);
  if (b.k === "bene") return beneHtml(m);
  if (b.k === "duty") return dutyHtml(b, T, api);
  if (b.k === "estate") return docHtml("Estate planning library", "Awareness only · Not a filed document", V.DOCS, T, api);
  if (b.k === "track") return trackHtml(m, T);
  if (b.k === "storm") return stormHtml(m);
  if (b.k === "digital") return digitalHtml(T);
  if (b.k === "mvp") return mvpHtml(m);
  if (b.k === "prompt") return promptHtml(api);
  if (b.k === "levee") return leveeHtml(T);
  if (b.k === "score") return scoreHtml(T);
  if (b.k === "end") return endHtml(T);
  if (b.k === "lab") return labHtml();
  if (b.k === "mission") return missionHtml(api, m);
  return "";
}
function pickHtml(b, api) {
  const T = api.T;
  let h = api.say("LEXI", "\"" + api.esc(b.q) + "\"") + cards(b.opts, T.pick);
  if (T.pick === b.ans) h += api.say("LEXI", "\"" + api.esc(b.ok) + "\"");
  else if (T.bad) h += api.say("LEXI", "\"" + api.esc(T.bad) + "\"");
  return h;
}
function quizHtml(b, api) {
  const T = api.T;
  if (T.qdone) return '<div class="res"><b>' + T.qscore + " of " + b.items.length + "</b></div>" + (T.qpass ? '<p class="fb-ok">Complete. The answer key stays off this screen.</p>' : '<p class="fb-no">Not all yet. Retake. The right answers stay hidden.</p>');
  const i = Math.min(T.qi || 0, b.items.length - 1), it = b.items[i];
  if (!it || !it.opts) return "<p>This question needs choices.</p>";
  return "<p>" + (i + 1) + " of " + b.items.length + ". No hints.</p><h2>" + api.esc(it.q) + "</h2>" + cards(it.opts, (T.qa2 || {})[i]);
}
function docHtml(title, sub, rows, T, api) {
  const n = rows.filter(function (row) { return T.seen && T.seen[row[0]]; }).length;
  return '<article class="phone-doc" aria-label="' + title + '"><header class="phone-doc-h"><b>' + title + "</b><span>" + sub + "</span></header>" +
    rows.map(function (row) { return '<button type="button" class="phone-line' + (T.seen && T.seen[row[0]] ? " seen" : "") + '" data-line="' + row[0] + '"><span>' + row[1] + "</span><b>" + row[2] + "</b></button>"; }).join("") +
    "</article><p class=\"note\">Tap a line. " + n + " of " + rows.length + " lines opened.</p>";
}
function fundHtml(m) {
  return num("savings", "Savings", m.s.savings) + num("essential", "Essential costs a month", m.s.essential) + num("replace", "Replacement income", m.s.replace) +
    '<div class="opts"><button type="button" class="opt" data-months="1">1 month</button><button type="button" class="opt" data-months="3">3 months</button><button type="button" class="opt" data-months="6">6 months</button></div>' +
    '<div class="res">Monthly gap ' + money(m.monthlyGap) + " · Target " + money(m.target) + " · Runway " + m.runway + " months · Still needed " + money(m.needed) + "</div>" +
    '<button type="button" class="opt" data-reset="1">Reset</button>';
}
function claimHtml(m) {
  return '<div class="opts"><button type="button" class="opt" data-covered="1">Covered</button><button type="button" class="opt" data-covered="0">Excluded</button></div>' +
    num("loss", "Loss", m.s.loss) + num("ded", "Deductible", m.s.ded) + num("limit", "Coverage limit", m.s.limit) +
    '<div class="res">' + (m.s.covered ? "Covered" : "Excluded") + " · Insurer pays " + money(m.claim.paid) + " · You still pay " + money(m.claim.you) + "</div>" +
    '<button type="button" class="opt" data-reset="1">Reset</button>';
}
function replaceHtml(m) {
  return num("item", "Item cost to replace", m.s.item) + num("depPct", "Depreciation percent", m.s.depPct) + num("itemDed", "Deductible", m.s.itemDed) +
    '<div class="res">Replacement-cost settlement ' + money(m.rcPay) + "<br>Actual cash value " + money(m.acv) + " · ACV settlement " + money(m.acvPay) + "</div>";
}
function healthHtml(m) {
  return num("allowed", "Plan-allowed amount", m.s.allowed) + num("hDed", "Deductible", m.s.hDed) + num("coins", "Coinsurance percent", m.s.coins) + num("oop", "Out-of-pocket room left", m.s.oop) +
    '<div class="res">Patient ' + money(m.patient) + " · Plan " + money(m.planPay) + "</div>";
}
function incomeHtml(m) {
  return num("net", "Normal net pay", m.s.net) + num("essential", "Essential costs", m.s.essential) + num("benefit", "Net monthly benefit", m.s.benefit) + num("wait", "Waiting period, months", m.s.wait) + num("offMonths", "Months unable to work", m.s.offMonths) +
    '<div class="res">Normal income ' + money(m.normal) + " · Benefits " + money(m.benefits) + " · Essential funding gap " + money(m.living) + "<br>" +
    m.rows.map(function (r) { return "Month " + r.m + ": benefit " + money(r.got) + ", gap " + money(r.gap); }).join("<br>") + "</div>";
}
function dimeHtml(m) {
  return "<p>Educational inventory only. Not a recommendation to buy a policy.</p>" +
    num("debt", "Debts", m.s.debt) + num("incomeYr", "Yearly income to replace", m.s.incomeYr) + num("yearsInc", "Years of income", m.s.yearsInc) + num("mortgage", "Mortgage to clear", m.s.mortgage) + num("edu", "Education", m.s.edu) + num("finalCost", "Final expenses", m.s.finalCost) + num("resources", "Resources already set aside", m.s.resources) +
    '<div class="res">Needs ' + money(m.needs) + " · Illustrative gap " + money(m.dime) + "</div>";
}
function beneHtml(m) {
  return '<article class="phone-doc"><header class="phone-doc-h"><b>Beneficiary form GR-LIFE-0001</b><span>Practice benefit ' + money(m.s.benefitAmt) + "</span></header>" +
    '<p class="phone-note">Primary A ' + m.s.pctA + "% = " + money(m.aAmt) + "<br>Primary B " + (100 - m.s.pctA) + "% = " + money(m.bAmt) + "<br>Contingent C 100% if neither primary can receive it.</p></article>" +
    '<div class="stepper"><button type="button" data-pct="-10" aria-label="Less for primary A">−</button><b>Primary A ' + m.s.pctA + '%</b><button type="button" data-pct="10" aria-label="More for primary A">+</button></div>';
}
function dutyHtml(b, T, api) {
  const i = Math.min(T.di || 0, b.items.length);
  if (i >= b.items.length) return '<p class="fb-ok">All four roles are sorted. The papers are still different from each other.</p>';
  const it = b.items[i];
  let h = "<p>" + (i + 1) + " of " + b.items.length + ".</p><h2>" + api.esc(it.q) + "</h2>" + cards(it.opts, null);
  if (T.bad) h += api.say("LEXI", "\"" + api.esc(T.bad) + "\"");
  return h;
}
function trackHtml(m, T) {
  const kinds = ["Homeowners", "Auto", "Renters", "Health"];
  return '<div class="opts">' + kinds.map(function (k) { return '<button type="button" class="opt" data-kind="' + k + '" aria-pressed="' + (m.s.kind === k) + '">' + k + "</button>"; }).join("") + "</div>" +
    '<div class="opts">' + V.CHECKS.map(function (c, i) { return '<button type="button" class="opt" data-check="' + i + '" aria-pressed="' + !!(T.seen && T.seen["C" + i]) + '">' + c + "</button>"; }).join("") + "</div>" +
    '<div class="res" id="claimNote">Practice claim · ' + m.s.kind + " · records marked " + V.CHECKS.filter(function (_, i) { return T.seen && T.seen["C" + i]; }).length + " of 6. Fictional only.</div>" +
    '<button type="button" class="opt" id="copyClaim">Copy this practice summary</button>';
}
function stormHtml(m) {
  return "<p><b>Grand River Storm Simulator.</b> Reserves start at " + money(m.s.savings) + ".</p>" +
    '<div class="opts"><button type="button" class="opt" data-flood="0">Flood excluded</button><button type="button" class="opt" data-flood="1">Separate flood coverage</button></div>' +
    num("savings", "Emergency reserves", m.s.savings) + num("roofDed", "Roof deductible", m.s.roofDed) + num("vehDed", "Vehicle deductible", m.s.vehDed) + num("offMonths", "Months of lost work", m.s.offMonths) + num("benefit", "Monthly benefit after the wait", m.s.benefit) +
    '<div class="res">Roof ' + money(m.roof.paid) + " paid / " + money(m.roof.you) + " yours<br>Vehicle " + money(m.veh.paid) + " paid / " + money(m.veh.you) + " yours<br>Flood " + money(m.flood.paid) + " paid / " + money(m.flood.you) + " yours<br>Damage " + money(m.damage) + " · Reimbursed " + money(m.reimbursed) + " · Unreimbursed " + money(m.unreimbursed) + "<br>Cash remaining " + money(m.cashLeft) + " · Essential living gap " + money(m.living) + " · Unfunded shortfall " + money(Math.max(0, m.shortfall)) + "</div>" +
    '<button type="button" class="opt" data-reset="1">Reset</button>';
}
function digitalHtml(T) {
  const items = ["Multifactor authentication", "A different password for important accounts", "A backup you can recover", "Updates turned on", "A recovery email you control", "Never share a one-time code", "A screen lock", "Work files separate from personal files", "A list of important accounts", "A trusted adult who can reach the backup"];
  const n = items.filter(function (_, i) { return T.seen && T.seen["D" + i]; }).length;
  return "<p>" + n + " of 10</p>" + '<div class="opts">' + items.map(function (t, i) { return '<button type="button" class="opt" data-dig="' + i + '" aria-pressed="' + !!(T.seen && T.seen["D" + i]) + '">' + t + "</button>"; }).join("") + "</div>";
}
function mvpHtml(m) {
  return "<p><b>Step 1.</b> Gross and net.</p>" + num("hours", "Hours", m.s.hours) + num("rate", "Hourly rate", m.s.rate) + num("deductions", "Deductions", m.s.deductions) +
    '<div class="res">Gross ' + money(m.gross) + " · Net " + money(m.netPay) + "</div><p><b>Step 2.</b> Give every net dollar a job.</p>" +
    num("needs", "Needs", m.s.needs) + num("personal", "Personal", m.s.personal) + num("saveBox", "Savings", m.s.saveBox) +
    '<div class="res">Unallocated ' + money(m.unallocated) + (m.unallocated === 0 ? " · Every dollar has a job." : " · These boxes do not match net pay yet.") + "</div>" +
    '<button type="button" class="opt" data-reset="1">Reset</button>';
}
function promptHtml(api) {
  const w1 = api.S.notes.journal;
  const extra = (w1 && w1.problem) ? "\nLearner's Week 1 problem: " + w1.problem : "";
  remember(api, "Week 5 MVP prompt", V.PROMPT + extra);
  return '<div class="res"><b>WEEK 5: BUILD MY FIRST MVP</b><p>' + api.esc(V.PROMPT).replace(/\n/g, "<br>") + "</p></div>" +
    '<button type="button" class="opt" id="copyPrompt">Copy the MVP prompt</button>';
}
function leveeHtml(T) {
  const n = V.LEVEE.filter(function (_, i) { return T.seen && T.seen["L" + i]; }).length;
  return "<p>What needs a levee? " + n + " of 7.</p>" + '<div class="opts">' + V.LEVEE.map(function (name, i) {
    return '<button type="button" class="opt" data-levee="' + i + '" aria-pressed="' + !!(T.seen && T.seen["L" + i]) + '">' + name + "</button>";
  }).join("") + "</div>";
}
function scoreHtml(T) {
  const marks = T.marks || {}, words = ["Addressed", "Review", "Gap"];
  const tally = [0, 1, 2].map(function (k) { return Object.keys(marks).filter(function (i) { return marks[i] === k; }).length; });
  const rows = V.AREAS.map(function (name, i) {
    return "<p><b>" + name + "</b></p><div class=\"opts\">" + words.map(function (w, k) {
      return '<button type="button" class="opt" data-area="' + i + '" data-mark="' + k + '" aria-pressed="' + (marks[i] === k) + '">' + w + "</button>";
    }).join("") + "</div>";
  }).join("");
  return "<p>Addressed " + tally[0] + " · Review " + tally[1] + " · Gap " + tally[2] + "</p>" + rows + '<button type="button" class="opt" id="copyScore">Copy my scorecard</button>';
}
function endHtml(T) {
  return "<p>Would you sign?</p>" + cards(["Not yet. I would not sign today.", "Only after I read every line with a trusted adult.", "I need to know what the signature gives away."], T.pick);
}
function labHtml() {
  const tools = [["e03", "Emergency fund"], ["e05", "Declarations"], ["e06", "Claim calculator"], ["e07", "Replacement cost"], ["e08", "Auto"], ["e09", "Health EOB"], ["e10", "Income"], ["e11", "Family inventory"], ["e12", "Beneficiaries"], ["e14", "Estate library"], ["e15", "Storm and claims"], ["e16", "Digital checklist"], ["e17", "MVP 0.1"], ["e18", "Readiness scorecard"], ["mastery", "Mastery exam"]];
  return "<p>One protection ledger feeds the storm, the fund, the claim, and the paycheck tool.</p>" +
    '<div class="opts">' + tools.map(function (t) { return '<button type="button" class="opt" data-gochap="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" +
    '<button type="button" class="opt" data-lib="1">Open the document library</button>';
}
function missionHtml(api, m) {
  const t = api.T.play || (api.T.play = { leak: "A low premium hid a $1,000 deductible and a flood exclusion.", plan: "Three months of essentials. Runway " + m.runway + " months. Target " + money(m.target) + ".", legacy: "Name beneficiaries, a financial helper, and a health advocate before the storm." });
  remember(api, "My Protection and Legacy Playbook", t.leak + " | " + t.plan + " | " + t.legacy + " | runway " + m.runway + " | target " + m.target);
  api.addYb("w5");
  return "<p><b>Find the Leak</b></p>" + box("leak", "The gap", t.leak) + "<p><b>Fix the Plan</b></p>" +
    num("savings", "Savings", m.s.savings) + num("essential", "Essential costs", m.s.essential) +
    '<div class="opts"><button type="button" class="opt" data-months="1">1 month</button><button type="button" class="opt" data-months="3">3 months</button><button type="button" class="opt" data-months="6">6 months</button></div>' +
    '<div class="res">Runway ' + m.runway + " months · Target " + money(m.target) + " · Still needed " + money(m.needed) + "</div>" +
    box("plan", "The plan", t.plan) + "<p><b>Build the Legacy</b></p>" + box("legacy", "What you protect for later", t.legacy) +
    '<button type="button" class="opt" id="copyPlay">Copy my playbook</button>';
}
function remember(api, key, value) {
  if (api.S.notes[key] === value) return;
  api.S.notes[key] = value;
  api.save();
}
function bind(root, b, api) {
  const T = api.T;
  root.querySelectorAll("[data-opt]").forEach(function (btn) {
    btn.onclick = function () {
      const j = +btn.dataset.opt;
      if (b.k === "quiz") { if (!T.qa2) T.qa2 = {}; T.qa2[T.qi || 0] = j; }
      else if (b.k === "duty") {
        const it = b.items[T.di || 0];
        if (it && j === it.ans) { T.di = (T.di || 0) + 1; T.bad = ""; }
        else T.bad = it ? it.hint : "";
      } else if (b.k === "end") {
        T.pick = j;
        api.S.notes["Episode 005 choice"] = btn.textContent;
        api.save();
      } else { T.pick = j; T.bad = j === b.ans ? "" : b.hint; }
      api.render();
    };
  });
  root.querySelectorAll("[data-line]").forEach(function (btn) {
    btn.onclick = function (e) {
      e.stopPropagation();
      const id = btn.getAttribute("data-line");
      T.seen[id] = 1;
      T.hot = id;
      T.mean = btn.getAttribute("data-mean") || "This line is part of the contract. Read it before you rely on it.";
      api.render();
      if (window.RLRA.openPart) window.RLRA.openPart(T.mean, id);
    };
  });
  root.querySelectorAll("[data-months]").forEach(function (btn) {
    btn.onclick = function () { const o = load(api); o.months = +btn.dataset.months; saveP(api, o); api.render(); };
  });
  root.querySelectorAll("[data-covered]").forEach(function (btn) {
    btn.onclick = function () { const o = load(api); o.covered = +btn.dataset.covered; saveP(api, o); api.render(); };
  });
  root.querySelectorAll("[data-flood]").forEach(function (btn) {
    btn.onclick = function () { const o = load(api); o.floodOn = +btn.dataset.flood; saveP(api, o); api.render(); };
  });
  root.querySelectorAll("[data-pct]").forEach(function (btn) {
    btn.onclick = function () { const o = load(api); o.pctA = Math.max(0, Math.min(100, o.pctA + (+btn.dataset.pct))); saveP(api, o); api.render(); };
  });
  root.querySelectorAll("[data-kind]").forEach(function (btn) {
    btn.onclick = function () { const o = load(api); o.kind = btn.dataset.kind; saveP(api, o); api.render(); };
  });
  root.querySelectorAll("[data-check]").forEach(function (btn) {
    btn.onclick = function () { const id = "C" + btn.dataset.check; T.seen[id] = T.seen[id] ? 0 : 1; api.render(); };
  });
  root.querySelectorAll("[data-dig]").forEach(function (btn) {
    btn.onclick = function () { const id = "D" + btn.dataset.dig; T.seen[id] = T.seen[id] ? 0 : 1; api.render(); };
  });
  root.querySelectorAll("[data-levee]").forEach(function (btn) {
    btn.onclick = function () { T.seen["L" + btn.dataset.levee] = 1; api.render(); };
  });
  root.querySelectorAll("[data-area]").forEach(function (btn) {
    btn.onclick = function () { T.marks[btn.dataset.area] = +btn.dataset.mark; api.render(); };
  });
  ["savings", "essential", "replace", "loss", "ded", "limit", "item", "depPct", "itemDed", "allowed", "hDed", "coins", "oop", "net", "benefit", "wait", "offMonths", "debt", "incomeYr", "yearsInc", "mortgage", "edu", "finalCost", "resources", "roofDed", "vehDed", "hours", "rate", "deductions", "needs", "personal", "saveBox"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () {
      const o = load(api), n = R.score.toNum(el.value);
      const key = id === "finalCost" ? "finalCost" : id;
      o[key] = n == null ? 0 : n;
      saveP(api, o);
      if (b.k === "mission" && api.T.play && (id === "leak" || id === "plan" || id === "legacy")) return;
      api.render();
    };
  });
  if (b.k === "mission" && api.T.play) {
    ["leak", "plan", "legacy"].forEach(function (id) {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.oninput = function () { api.T.play[id] = el.value.slice(0, 240); };
    });
  }
  const reset = root.querySelector("[data-reset]");
  if (reset) reset.onclick = function () { saveP(api, Object.assign({}, V.DEFAULTS)); api.render(); };
  root.querySelectorAll("[data-gochap]").forEach(function (btn) { btn.onclick = function () { api.goChapter(btn.dataset.gochap, 5); }; });
  root.querySelectorAll("[data-lib]").forEach(function (btn) { btn.onclick = function () { api.go({ v: "docs" }); }; });
  const copy = root.querySelector("#copyClaim");
  if (copy) copy.onclick = function () { api.copyText(root.querySelector("#claimNote").textContent || ""); };
  const copyS = root.querySelector("#copyScore");
  if (copyS) copyS.onclick = function () {
    const words = ["Addressed", "Review", "Gap"];
    api.copyText(V.AREAS.map(function (name, i) { return name + ": " + (T.marks[i] == null ? "Not marked" : words[T.marks[i]]); }).join("\n"));
  };
  const copyP = root.querySelector("#copyPrompt");
  if (copyP) copyP.onclick = function () { api.copyText(api.S.notes["Week 5 MVP prompt"] || V.PROMPT); };
  const copyY = root.querySelector("#copyPlay");
  if (copyY) copyY.onclick = function () { api.copyText(api.S.notes["My Protection and Legacy Playbook"] || ""); };
}
function mastery(api) {
  const items = V.mastery, T = api.T, esc = api.esc;
  if (!T.qa) T.qa = {};
  if (!T.ord) T.ord = {};
  const k = T.k || 0;
  if (T.done) {
    const g = R.score.grade(items, T.qa), pass = g.pct >= 80;
    api.S.mast[api.key] = { score: g.c, total: g.total, pct: g.pct, pass: pass, date: api.today(), tries: ((api.S.mast[api.key] && api.S.mast[api.key].tries) || 0) + (T.wrote ? 0 : 1) };
    T.wrote = 1; api.save();
    return { kicker: "Week 5 Mastery", html: api.pic("lexi", "sm") + "<h1>Your mastery result</h1><div class=\"res\"><b>" + g.c + " of 20</b> · " + g.pct + "%</div>" + (pass ? '<p class="fb-ok">80% or more. That is a pass.</p>' : '<p class="fb-no">Not yet 80%. Retake. Answers stay hidden.</p>') + "<table class=\"t\">" + items.map(function (it, j) { return "<tr><td>" + (j + 1) + ". " + esc(it.q) + "</td><td>" + (g.oks[j] ? "Shown" : "Not yet") + "</td></tr>"; }).join("") + "</table>",
      main: { label: pass ? "Next" : "Retake", fn: function () { if (!pass) { T.k = 0; T.qa = {}; T.done = 0; T.wrote = 0; T.ord = {}; api.render(); } else api.next(); } } };
  }
  const it = items[Math.min(k, items.length - 1)], a = T.qa[k];
  let input;
  if (it.type === "num") input = '<label class="f" for="gnum">Your answer</label><input class="txt" id="gnum" inputmode="decimal" value="' + esc(a == null ? "" : a) + '">';
  else {
    if (!T.ord[k]) {
      const arr = it.opts.map(function (_, i) { return i; });
      for (let n = arr.length - 1; n > 0; n--) { const j = (k * 5 + n * 3) % (n + 1); const t = arr[n]; arr[n] = arr[j]; arr[j] = t; }
      T.ord[k] = arr;
    }
    input = '<div class="opts">' + T.ord[k].map(function (oi) { return '<button type="button" class="opt" data-opt="' + oi + '" aria-pressed="' + (a === oi) + '">' + esc(it.opts[oi]) + "</button>"; }).join("") + "</div>";
  }
  return { kicker: "Mastery · " + (k + 1) + " of 20", html: '<article class="phone-doc"><header class="phone-doc-h"><b>Legacy\'s financial storm</b><span>Unseen practice · Fictional · Not her real policy</span></header><p class="phone-note">Net $4,000 · Essentials $3,000 · Reserves $9,000 · Life benefit $200,000, 75% to A and 25% to B.<br>Homeowners premium $1,500 · deductible $1,500 · dwelling $250,000. Auto comprehensive deductible $750.<br>Losses: $8,000 roof, covered · $4,000 vehicle, covered · $2,000 flood from outside, excluded.<br>She cannot work for 3 months. The benefit waits 1 month, then pays $2,000 net.</p></article><h2>' + esc(it.q) + "</h2>" + input + '<p class="instr">Answer on your own. No hints on this test.</p>',
    main: { label: k === 19 ? "Submit" : "Next", disabled: a == null || a === "", fn: function () {
      if (it.type === "num") { const el = document.getElementById("gnum"); if (el && String(el.value).trim()) T.qa[k] = el.value; }
      if (T.qa[k] == null || T.qa[k] === "") return;
      if (k < 19) { T.k = k + 1; api.render(); } else { T.done = 1; api.render(); }
    } },
    bind: function (root) {
      if (it.type === "num") { const el = root.querySelector("#gnum"); el.oninput = function () { T.qa[k] = el.value; api.enableMain(!!String(el.value).trim()); }; }
      else root.querySelectorAll("[data-opt]").forEach(function (btn) { btn.onclick = function () { T.qa[k] = +btn.dataset.opt; api.render(); }; });
    } };
}
R.leveeView = view;
})();
